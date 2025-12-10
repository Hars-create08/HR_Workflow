import { AutomationAction, SimulationResult, WorkflowGraph, SimulationStep } from '../types/workflow'
import { validateWorkflow } from '../utils/validation'

const automations: AutomationAction[] = [
  { id: 'send_email', label: 'Send Email', params: ['to', 'subject'] },
  { id: 'generate_doc', label: 'Generate Document', params: ['template', 'recipient'] },
  { id: 'create_ticket', label: 'Create Helpdesk Ticket', params: ['queue', 'priority'] },
]

export const getAutomations = async (): Promise<AutomationAction[]> => {
  await new Promise((res) => setTimeout(res, 150))
  return automations
}

// this acts as POST /simulate
export const simulateWorkflow = async (graph: WorkflowGraph): Promise<SimulationResult> => {
  await new Promise((res) => setTimeout(res, 250))

  const validationErrors = validateWorkflow(graph)
  const steps: SimulationStep[] = []

  if (validationErrors.length > 0) {
    return {
      ok: false,
      steps,
      errors: validationErrors,
    }
  }

  const startNode = graph.nodes.find((n) => n.data.type === 'start')!
  const visited = new Set<string>()
  const queue: string[] = [startNode.id]

  let stepCount = 1

  const pushStep = (nodeId: string, status: SimulationStep['status'], message: string) => {
    const node = graph.nodes.find((n) => n.id === nodeId)!
    steps.push({
      id: `step_${stepCount++}`,
      nodeId,
      nodeLabel: (node.data as any).title ?? (node.data as any).message ?? node.id,
      nodeType: node.data.type,
      status,
      message,
    })
  }

  while (queue.length) {
    const current = queue.shift()!
    if (visited.has(current)) {
      pushStep(current, 'warning', 'Node visited twice (cycle)')
      continue
    }
    visited.add(current)
    const node = graph.nodes.find((n) => n.id === current)!
    const outgoing = graph.edges.filter((e) => e.source === current)

    // basic fake execution messages per node type
    switch (node.data.type) {
      case 'start':
        pushStep(current, 'ok', 'Starting workflow')
        break
      case 'task':
        pushStep(
          current,
          'ok',
          `Task assigned to ${(node.data as any).assignee || 'unassigned'} and awaiting completion`,
        )
        break
      case 'approval':
        pushStep(
          current,
          'ok',
          `Approval requested from ${(node.data as any).approverRole} with threshold ${
            (node.data as any).autoApproveThreshold ?? 'n/a'
          }`,
        )
        break
      case 'automated': {
        const config = node.data as any
        const action = automations.find((a) => a.id === config.actionId)
        if (action) {
          pushStep(
            current,
            'ok',
            `Executing automation "${action.label}" with params ${JSON.stringify(
              config.actionParams,
            )}`,
          )
        } else {
          pushStep(current, 'warning', 'No automation selected')
        }
        break
      }
      case 'end':
        pushStep(current, 'ok', 'Workflow finished')
        break
      default:
        pushStep(current, 'warning', 'Unknown node type')
    }

    outgoing.forEach((edge) => {
      queue.push(edge.target as string)
    })
  }

  return {
    ok: true,
    steps,
    errors: [],
  }
}
