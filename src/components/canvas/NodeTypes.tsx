import React from 'react'
import { Handle, NodeProps, Position } from 'reactflow'
import { WorkflowNodeData } from '../../types/workflow'

const CardShell: React.FC<{ label: string; accent: string; children?: React.ReactNode }> = ({
  label,
  accent,
  children,
}) => {
  return (
    <div
      style={{
        borderRadius: 12,
        border: '1px solid #e5e7eb',
        padding: 8,
        minWidth: 160,
        background: '#ffffff',
        boxShadow: '0 6px 10px rgba(15,23,42,0.08)',
      }}
    >
      <div
        style={{
          display: 'flex',
          justifyContent: 'space-between',
          fontSize: 11,
          marginBottom: 4,
          alignItems: 'center',
        }}
      >
        <span style={{ fontWeight: 600 }}>{label}</span>
        <span
          style={{
            width: 8,
            height: 8,
            borderRadius: 999,
            background: accent,
          }}
        />
      </div>
      <div style={{ fontSize: 10, color: '#6b7280' }}>{children}</div>
    </div>
  )
}

export const StartNode: React.FC<NodeProps<WorkflowNodeData>> = ({ data }) => {
  return (
    <>
      <Handle type="source" position={Position.Right} />
      <CardShell label={data.title || 'Start'} accent="#22c55e">
        Entry point
      </CardShell>
    </>
  )
}

export const TaskNode: React.FC<NodeProps<WorkflowNodeData>> = ({ data }) => {
  return (
    <>
      <Handle type="target" position={Position.Left} />
      <Handle type="source" position={Position.Right} />
      <CardShell label={data.title || 'Task'} accent="#0ea5e9">
        {data.description || 'Human task'}
      </CardShell>
    </>
  )
}

export const ApprovalNode: React.FC<NodeProps<WorkflowNodeData>> = ({ data }) => {
  return (
    <>
      <Handle type="target" position={Position.Left} />
      <Handle type="source" position={Position.Right} />
      <CardShell label={data.title || 'Approval'} accent="#a855f7">
        Role: {(data as any).approverRole || 'Manager'}
      </CardShell>
    </>
  )
}

export const AutomatedNode: React.FC<NodeProps<WorkflowNodeData>> = ({ data }) => {
  return (
    <>
      <Handle type="target" position={Position.Left} />
      <Handle type="source" position={Position.Right} />
      <CardShell label={data.title || 'Automation'} accent="#f97316">
        Action: {(data as any).actionId || 'pick action'}
      </CardShell>
    </>
  )
}

export const EndNode: React.FC<NodeProps<WorkflowNodeData>> = ({ data }) => {
  return (
    <>
      <Handle type="target" position={Position.Left} />
      <CardShell label={data.message || 'End'} accent="#ef4444">
        Workflow end
      </CardShell>
    </>
  )
}

export const nodeTypes = {
  startNode: StartNode,
  taskNode: TaskNode,
  approvalNode: ApprovalNode,
  automatedNode: AutomatedNode,
  endNode: EndNode,
}
