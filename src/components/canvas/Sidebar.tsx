import React from 'react'
import { WorkflowNodeKind } from '../../types/workflow'

interface SidebarProps {
  onAddNode: (kind: WorkflowNodeKind) => void
}

const items: { kind: WorkflowNodeKind; label: string; badge: string }[] = [
  { kind: 'start', label: 'Start', badge: 'entry' },
  { kind: 'task', label: 'Task', badge: 'human' },
  { kind: 'approval', label: 'Approval', badge: 'gate' },
  { kind: 'automated', label: 'Automation', badge: 'system' },
  { kind: 'end', label: 'End', badge: 'exit' },
]

export const Sidebar: React.FC<SidebarProps> = ({ onAddNode }) => {
  const handleDragStart = (event: React.DragEvent, kind: WorkflowNodeKind) => {
    event.dataTransfer.setData('application/reactflow', kind)
    event.dataTransfer.effectAllowed = 'move'
  }

  return (
    <div className="sidebar-list">
      {items.map((item) => (
        <button
          key={item.kind}
          className="sidebar-item"
          draggable
          onDragStart={(evt) => handleDragStart(evt, item.kind)}
          onClick={() => onAddNode(item.kind)}
          type="button"
        >
          <span>{item.label}</span>
          <span className="badge">{item.badge}</span>
        </button>
      ))}
      <p style={{ fontSize: '0.7rem', marginTop: '0.5rem', color: '#6b7280' }}>
        Tip: drag a chip onto the canvas or click to add it near the center.
      </p>
    </div>
  )
}
