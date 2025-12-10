import React, { useState } from 'react'
import { Edge, Node } from 'reactflow'
import { WorkflowGraph, WorkflowNodeData, SimulationResult } from '../../types/workflow'
import { simulateWorkflow } from '../../api/mockApi'

interface Props {
  nodes: Node<WorkflowNodeData>[]
  edges: Edge[]
}

export const SimulationPanel: React.FC<Props> = ({ nodes, edges }) => {
  const [result, setResult] = useState<SimulationResult | null>(null)
  const [running, setRunning] = useState(false)

  const handleRun = async () => {
    const graph: WorkflowGraph = { nodes, edges }
    setRunning(true)
    try {
      const res = await simulateWorkflow(graph)
      setResult(res)
    } finally {
      setRunning(false)
    }
  }

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '0.4rem', height: '100%' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <span style={{ fontSize: '0.8rem', color: '#4b5563' }}>
          Serialize & simulate the current workflow.
        </span>
        <button className="button" type="button" onClick={handleRun} disabled={running}>
          {running ? 'Running…' : 'Run simulation'}
        </button>
      </div>

      {result && (
        <>
          <div style={{ fontSize: '0.75rem' }}>
            <span className="badge-small">
              Status: {result.ok ? 'OK' : 'Invalid'}
            </span>
            {result.errors.length > 0 && (
              <ul className="validation-list">
                {result.errors.map((err, idx) => (
                  <li key={idx}>{err}</li>
                ))}
              </ul>
            )}
          </div>

          <div className="log-output">
            {result.steps.length === 0 ? (
              <div>No steps executed.</div>
            ) : (
              result.steps.map((s) => (
                <div key={s.id} style={{ marginBottom: 4 }}>
                  <div>
                    <strong>{s.nodeLabel}</strong> ({s.nodeType}) — {s.status}
                  </div>
                  <div>{s.message}</div>
                </div>
              ))
            )}
          </div>
        </>
      )}

      {!result && (
        <p style={{ fontSize: '0.78rem', color: '#6b7280', marginTop: '0.5rem' }}>
          The simulation engine validates the graph (Start/End nodes, reachability) and then walks
          the workflow from Start, emitting a simple execution log for each node type.
        </p>
      )}
    </div>
  )
}
