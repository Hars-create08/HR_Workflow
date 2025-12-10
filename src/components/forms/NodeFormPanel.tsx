import React from 'react'
import { Node } from 'reactflow'
import {
  WorkflowNodeData,
  StartNodeConfig,
  TaskNodeConfig,
  ApprovalNodeConfig,
  AutomatedNodeConfig,
  EndNodeConfig,
} from '../../types/workflow'
import { StartNodeForm } from './StartNodeForm'
import { TaskNodeForm } from './TaskNodeForm'
import { ApprovalNodeForm } from './ApprovalNodeForm'
import { AutomatedNodeForm } from './AutomatedStepNodeForm'
import { EndNodeForm } from './EndNodeForm'

interface Props {
  node?: Node<WorkflowNodeData>
  onChange: (id: string, patch: Partial<WorkflowNodeData>) => void
}

export const NodeFormPanel: React.FC<Props> = ({ node, onChange }) => {
  if (!node) {
    return (
      <p style={{ fontSize: '0.8rem', color: '#6b7280' }}>
        Select a node on the canvas to configure it. Start with the Start node and then build out
        tasks, approvals, automations and an End node.
      </p>
    )
  }

  const data = node.data
  const commonProps = {
    value: data as any,
    onChange: (patch: Partial<WorkflowNodeData>) => onChange(node.id, patch),
  }

  let form: React.ReactNode = null
  switch (data.type) {
    case 'start':
      form = <StartNodeForm {...(commonProps as { value: StartNodeConfig; onChange: any })} />
      break
    case 'task':
      form = <TaskNodeForm {...(commonProps as { value: TaskNodeConfig; onChange: any })} />
      break
    case 'approval':
      form = <ApprovalNodeForm {...(commonProps as { value: ApprovalNodeConfig; onChange: any })} />
      break
    case 'automated':
      form = <AutomatedNodeForm {...(commonProps as { value: AutomatedNodeConfig; onChange: any })} />
      break
    case 'end':
      form = <EndNodeForm {...(commonProps as { value: EndNodeConfig; onChange: any })} />
      break
    default:
      form = null
  }

  return (
    <div>
      <div
        style={{
          fontSize: '0.75rem',
          marginBottom: '0.4rem',
          color: '#4b5563',
          display: 'flex',
          justifyContent: 'space-between',
        }}
      >
        <span>
          Editing node <strong>{node.id}</strong>
        </span>
        <span className="badge-small">{data.type}</span>
      </div>
      {form}
    </div>
  )
}
