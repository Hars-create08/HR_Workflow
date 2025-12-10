import { WorkflowGraph } from '../types/workflow'

export const validateWorkflow = (graph: WorkflowGraph): string[] => {
  const errors: string[] = []

  const startNodes = graph.nodes.filter((n) => n.data.type === 'start')
  if (startNodes.length === 0) {
    errors.push('Workflow must contain exactly one Start node, but none were found.')
  } else if (startNodes.length > 1) {
    errors.push('Workflow must contain exactly one Start node.')
  }

  if (startNodes.length === 1) {
    const startId = startNodes[0].id
    const incomingToStart = graph.edges.filter((e) => e.target === startId)
    if (incomingToStart.length > 0) {
      errors.push('Start node cannot have incoming connections.')
    }
  }

  const endNodes = graph.nodes.filter((n) => n.data.type === 'end')
  if (endNodes.length === 0) {
    errors.push('Workflow should contain at least one End node.')
  }

  // basic connectivity: all non-start nodes should be reachable from Start
  if (startNodes.length === 1) {
    const startId = startNodes[0].id
    const adjacency = new Map<string, string[]>()
    graph.edges.forEach((e) => {
      if (!adjacency.has(e.source)) adjacency.set(e.source, [])
      adjacency.get(e.source)!.push(e.target as string)
    })

    const visited = new Set<string>()
    const stack = [startId]
    while (stack.length) {
      const id = stack.pop()!
      if (visited.has(id)) continue
      visited.add(id)
      ;(adjacency.get(id) ?? []).forEach((n) => stack.push(n))
    }

    graph.nodes.forEach((node) => {
      if (!visited.has(node.id)) {
        errors.push(`Node ${node.id} (${node.data.type}) is not reachable from Start.`)
      }
    })
  }

  return errors
}
