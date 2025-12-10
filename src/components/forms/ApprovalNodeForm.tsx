import React from 'react'
import { ApprovalNodeConfig } from '../../types/workflow'

interface Props {
  value: ApprovalNodeConfig
  onChange: (patch: Partial<ApprovalNodeConfig>) => void
}

export const ApprovalNodeForm: React.FC<Props> = ({ value, onChange }) => {
  return (
    <div className="node-form">
      <div className="field-group">
        <label>Title</label>
        <input
          value={value.title}
          onChange={(e) => onChange({ title: e.target.value })}
          placeholder="Manager approval"
        />
      </div>

      <div className="field-group">
        <label>Approver role</label>
        <select
          value={value.approverRole}
          onChange={(e) => onChange({ approverRole: e.target.value })}
        >
          <option value="Manager">Manager</option>
          <option value="HRBP">HRBP</option>
          <option value="Director">Director</option>
        </select>
      </div>

      <div className="field-group">
        <label>Auto-approve threshold</label>
        <input
          type="number"
          value={value.autoApproveThreshold ?? ''}
          onChange={(e) =>
            onChange({ autoApproveThreshold: e.target.value ? Number(e.target.value) : undefined })
          }
          placeholder="Amount, score, etc."
        />
      </div>
    </div>
  )
}
