import React from 'react'
import { EndNodeConfig } from '../../types/workflow'

interface Props {
  value: EndNodeConfig
  onChange: (patch: Partial<EndNodeConfig>) => void
}

export const EndNodeForm: React.FC<Props> = ({ value, onChange }) => {
  return (
    <div className="node-form">
      <div className="field-group">
        <label>End message</label>
        <input
          value={value.message}
          onChange={(e) => onChange({ message: e.target.value })}
          placeholder="Employee onboarded"
        />
      </div>

      <div className="field-group">
        <label>Summary</label>
        <div className="checkbox-row">
          <input
            type="checkbox"
            checked={value.summaryEnabled}
            onChange={(e) => onChange({ summaryEnabled: e.target.checked })}
          />
          <span style={{ fontSize: '0.78rem' }}>Include summary in simulation output</span>
        </div>
      </div>
    </div>
  )
}
