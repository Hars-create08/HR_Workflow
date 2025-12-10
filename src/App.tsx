import React, { useState } from 'react'
import { WorkflowCanvas } from './components/canvas/WorkflowCanvas'
import { Sidebar } from './components/canvas/Sidebar'
import { NodeFormPanel } from './components/forms/NodeFormPanel'
import { SimulationPanel } from './components/sandbox/SimulationPanel'
import { WorkflowNodeData, WorkflowNodeKind } from './types/workflow'
import { Edge, Node } from 'reactflow'
import { useWorkflowGraph } from './hooks/useWorkflowGraph'

const App: React.FC = () => {
  const {
    nodes,
    edges,
    setNodes,
    setEdges,
    onNodesChange,
    onEdgesChange,
    onConnect,
    addNode,
  } = useWorkflowGraph()

  const [selectedNodeId, setSelectedNodeId] = useState<string | null>(null)
  const [activeTab, setActiveTab] = useState<'edit' | 'simulate'>('edit')

  const selectedNode: Node<WorkflowNodeData> | undefined = nodes.find(
    (n) => n.id === selectedNodeId,
  )

  const handleUpdateNodeData = (id: string, patch: Partial<WorkflowNodeData>) => {
    setNodes((nds) =>
      nds.map((node) =>
        node.id === id
          ? {
              ...node,
              data: {
                ...node.data,
                ...patch,
              },
            }
          : node,
      ),
    )
  }

  const handleDeleteSelection = () => {
    if (!selectedNodeId) return
    setNodes((nds) => nds.filter((n) => n.id !== selectedNodeId))
    setEdges((eds) => eds.filter((e) => e.source !== selectedNodeId && e.target !== selectedNodeId))
    setSelectedNodeId(null)
  }

  const handleCanvasSelect = (node?: Node<WorkflowNodeData>) => {
    setSelectedNodeId(node ? node.id : null)
  }

  const handleAddFromSidebar = (kind: WorkflowNodeKind) => {
    addNode(kind)
  }

  return (
    <div className="app-shell">
      <header className="app-header">
        <h1>HR Workflow Designer</h1>
        <span style={{ fontSize: '0.8rem', opacity: 0.8 }}>
          Build Prototype • React + React Flow
        </span>
      </header>

      <main className="app-main">
        <section className="panel">
          <div className="panel-header">Node Library</div>
          <Sidebar onAddNode={handleAddFromSidebar} />
        </section>

        <section className="panel">
          <div className="panel-header">Workflow Canvas</div>
          <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.35rem', fontSize: '0.75rem' }}>
            <span className="badge-small">
              Nodes: {nodes.length} • Edges: {edges.length}
            </span>
            {selectedNode && (
              <button className="button secondary" onClick={handleDeleteSelection}>
                Delete selected
              </button>
            )}
          </div>
          <div className="canvas-wrapper">
            <WorkflowCanvas
              nodes={nodes}
              edges={edges}
              onNodesChange={onNodesChange}
              onEdgesChange={onEdgesChange}
              onConnect={onConnect}
              onSelectNode={handleCanvasSelect}
              onAddNode={addNode}
            />
          </div>
        </section>

        <section className="panel">
          <div className="panel-header">Inspector</div>
          <div className="tabs">
            <button
              className={['tab', activeTab === 'edit' ? 'active' : ''].join(' ')}
              onClick={() => setActiveTab('edit')}
            >
              Node Config
            </button>
            <button
              className={['tab', activeTab === 'simulate' ? 'active' : ''].join(' ')}
              onClick={() => setActiveTab('simulate')}
            >
              Test Workflow
            </button>
          </div>

          {activeTab === 'edit' ? (
            <NodeFormPanel
              node={selectedNode}
              onChange={handleUpdateNodeData}
            />
          ) : (
            <SimulationPanel
              nodes={nodes as Node<WorkflowNodeData>[]}
              edges={edges as Edge[]}
            />
          )}
        </section>
      </main>
    </div>
  )
}

export default App
