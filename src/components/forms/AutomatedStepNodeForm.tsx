import React, { useEffect, useState } from 'react'
import { AutomatedNodeConfig, AutomationAction } from '../../types/workflow'
import { getAutomations } from '../../api/mockApi'

interface Props {
  value: AutomatedNodeConfig
  onChange: (patch: Partial<AutomatedNodeConfig>) => void
}

export const AutomatedNodeForm: React.FC<Props> = ({ value, onChange }) => {
  const [actions, setActions] = useState<AutomationAction[]>([])
  const [loading, setLoading] = useState(false)

  useEffect(() => {
    setLoading(true)
    getAutomations()
      .then((list) => setActions(list))
      .finally(() => setLoading(false))
  }, [])

  const selectedAction = actions.find((a) => a.id === value.actionId)

  const handleParamChange = (param: string, val: string) => {
    onChange({
      actionParams: {
        ...value.actionParams,
        [param]: val,
      },
    })
  }

  return (
    <div className="node-form">
      <div className="field-group">
        <label>Title</label>
        <input
          value={value.title}
          onChange={(e) => onChange({ title: e.target.value })}
          placeholder="Send welcome email"
        />
      </div>

      <div className="field-group">
        <label>Action</label>
        <select
          value={value.actionId ?? ''}
          onChange={(e) => onChange({ actionId: e.target.value || undefined, actionParams: {} })}
          disabled={loading}
        >
          <option value="">Select action…</option>
          {actions.map((a) => (
            <option key={a.id} value={a.id}>
              {a.label}
            </option>
          ))}
        </select>
      </div>

      {selectedAction && (
        <div className="field-group">
          <label>Action parameters</label>
          {selectedAction.params.map((p) => (
            <div key={p} style={{ marginBottom: '0.25rem' }}>
              <input
                placeholder={p}
                value={value.actionParams[p] ?? ''}
                onChange={(e) => handleParamChange(p, e.target.value)}
              />
            </div>
          ))}
        </div>
      )}
    </div>
  )
}
