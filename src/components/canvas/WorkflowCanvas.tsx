import React, { useCallback } from 'react'
import ReactFlow, {
  Background,
  Controls,
  Edge,
  Node,
  OnEdgesChange,
  OnNodesChange,
  OnConnect,
  useReactFlow,
  ReactFlowProvider,
} from 'reactflow'
import 'reactflow/dist/style.css'
import { nodeTypes } from './NodeTypes'
import { WorkflowNodeData, WorkflowNodeKind } from '../../types/workflow'

interface InnerCanvasProps {
  nodes: Node<WorkflowNodeData>[]
  edges: Edge[]
  onNodesChange: OnNodesChange
  onEdgesChange: OnEdgesChange
  onConnect: OnConnect
  onSelectNode: (node?: Node<WorkflowNodeData>) => void
  onAddNode: (kind: WorkflowNodeKind, position?: { x: number; y: number }) => void
}

const InnerCanvas: React.FC<InnerCanvasProps> = ({
  nodes,
  edges,
  onNodesChange,
  onEdgesChange,
  onConnect,
  onSelectNode,
  onAddNode,
}) => {
  const { project } = useReactFlow()

  const onDrop = useCallback(
    (event: React.DragEvent) => {
      event.preventDefault()
      const kind = event.dataTransfer.getData('application/reactflow') as WorkflowNodeKind
      if (!kind) return

      const bounds = (event.target as HTMLDivElement).getBoundingClientRect()
      const position = project({
        x: event.clientX - bounds.left,
        y: event.clientY - bounds.top,
      })

      onAddNode(kind, position)
    },
    [onAddNode, project],
  )

  const onDragOver = useCallback((event: React.DragEvent) => {
    event.preventDefault()
    event.dataTransfer.dropEffect = 'move'
  }, [])

  return (
    <ReactFlow
      nodes={nodes}
      edges={edges}
      nodeTypes={nodeTypes}
      onNodesChange={onNodesChange}
      onEdgesChange={onEdgesChange}
      onConnect={onConnect}
      fitView
      onNodeClick={(_, node) => onSelectNode(node as Node<WorkflowNodeData>)}
      onPaneClick={() => onSelectNode(undefined)}
      onDrop={onDrop}
      onDragOver={onDragOver}
      deleteKeyCode={['Backspace', 'Delete']}
    >
      <Background />
      <Controls />
    </ReactFlow>
  )
}

interface WorkflowCanvasProps {
  nodes: Node<WorkflowNodeData>[]
  edges: Edge[]
  onNodesChange: OnNodesChange
  onEdgesChange: OnEdgesChange
  onConnect: OnConnect
  onSelectNode: (node?: Node<WorkflowNodeData>) => void
  onAddNode: (kind: WorkflowNodeKind, position?: { x: number; y: number }) => void
}

export const WorkflowCanvas: React.FC<WorkflowCanvasProps> = (props) => {
  return (
    <ReactFlowProvider>
      <InnerCanvas {...props} />
    </ReactFlowProvider>
  )
}
