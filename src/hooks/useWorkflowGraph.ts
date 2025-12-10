import { useCallback, useState } from 'react'
import {
  addEdge,
  Connection,
  Edge,
  Node,
  OnConnect,
  OnEdgesChange,
  OnNodesChange,
  applyEdgeChanges,
  applyNodeChanges,
} from 'reactflow'
import { WorkflowNodeData, WorkflowNodeKind } from '../types/workflow'

let idCounter = 1
const nextId = () => `node_${idCounter++}`

const defaultStartNode = (): Node<WorkflowNodeData> => ({
  id: nextId(),
  type: 'startNode',
  position: { x: 100, y: 100 },
  data: {
    type: 'start',
    title: 'Start',
    metadata: {},
  },
})

export const useWorkflowGraph = () => {
  const [nodes, setNodes] = useState<Node<WorkflowNodeData>[]>([defaultStartNode()])
  const [edges, setEdges] = useState<Edge[]>([])

  const onNodesChange: OnNodesChange = useCallback(
    (changes) => setNodes((nds) => applyNodeChanges(changes, nds)),
    [],
  )

  const onEdgesChange: OnEdgesChange = useCallback(
    (changes) => setEdges((eds) => applyEdgeChanges(changes, eds)),
    [],
  )

  const onConnect: OnConnect = useCallback(
    (connection: Connection) => {
      // prevent edges into Start node
      const targetNode = nodes.find((n) => n.id === connection.target)
      if (targetNode?.data.type === 'start') {
        return
      }
      setEdges((eds) => addEdge({ ...connection, animated: false }, eds))
    },
    [nodes],
  )

  const addNode = useCallback(
    (kind: WorkflowNodeKind, position?: { x: number; y: number }) => {
      const id = nextId()
      let node: Node<WorkflowNodeData>

      const base = {
        id,
        position: position ?? { x: 250, y: 50 },
      }

      switch (kind) {
        case 'start':
          node = {
            ...base,
            type: 'startNode',
            data: { type: 'start', title: 'Start', metadata: {} },
          }
          break
        case 'task':
          node = {
            ...base,
            type: 'taskNode',
            data: {
              type: 'task',
              title: 'Task',
              description: '',
              assignee: '',
              dueDate: '',
              customFields: {},
            },
          }
          break
        case 'approval':
          node = {
            ...base,
            type: 'approvalNode',
            data: {
              type: 'approval',
              title: 'Approval',
              approverRole: 'Manager',
              autoApproveThreshold: undefined,
            },
          }
          break
        case 'automated':
          node = {
            ...base,
            type: 'automatedNode',
            data: {
              type: 'automated',
              title: 'Automation',
              actionId: undefined,
              actionParams: {},
            },
          }
          break
        case 'end':
        default:
          node = {
            ...base,
            type: 'endNode',
            data: {
              type: 'end',
              message: 'Workflow Complete',
              summaryEnabled: true,
            },
          }
          break
      }

      setNodes((nds) => nds.concat(node))
      return node
    },
    [],
  )

  return {
    nodes,
    edges,
    setNodes,
    setEdges,
    onNodesChange,
    onEdgesChange,
    onConnect,
    addNode,
  }
}
