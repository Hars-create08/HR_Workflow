import { Node, Edge } from 'reactflow'

export type WorkflowNodeKind =
  | 'start'
  | 'task'
  | 'approval'
  | 'automated'
  | 'end'

export interface StartNodeConfig {
  type: 'start'
  title: string
  metadata: Record<string, string>
}

export interface TaskNodeConfig {
  type: 'task'
  title: string
  description?: string
  assignee?: string
  dueDate?: string
  customFields: Record<string, string>
}

export interface ApprovalNodeConfig {
  type: 'approval'
  title: string
  approverRole: string
  autoApproveThreshold?: number
}

export interface AutomatedNodeConfig {
  type: 'automated'
  title: string
  actionId?: string
  actionParams: Record<string, string>
}

export interface EndNodeConfig {
  type: 'end'
  message: string
  summaryEnabled: boolean
}

export type WorkflowNodeData =
  | StartNodeConfig
  | TaskNodeConfig
  | ApprovalNodeConfig
  | AutomatedNodeConfig
  | EndNodeConfig

export interface WorkflowGraph {
  nodes: Node<WorkflowNodeData>[]
  edges: Edge[]
}

export interface AutomationAction {
  id: string
  label: string
  params: string[]
}

export interface SimulationStep {
  id: string
  nodeId: string
  nodeLabel: string
  nodeType: WorkflowNodeKind
  status: 'ok' | 'warning' | 'error'
  message: string
}

export interface SimulationResult {
  ok: boolean
  steps: SimulationStep[]
  errors: string[]
}
