import React, { useState } from 'react'
import { TaskNodeConfig } from '../../types/workflow'

interface Props {
  value: TaskNodeConfig
  onChange: (patch: Partial<TaskNodeConfig>) => void
}

export const TaskNodeForm: React.FC<Props> = ({ value, onChange }) => {
  const [fieldKey, setFieldKey] = useState('')
  const [fieldValue, setFieldValue] = useState('')

  const handleAddField = () => {
    if (!fieldKey) return
    onChange({
      customFields: {
        ...value.customFields,
        [fieldKey]: fieldValue,
      },
    })
    setFieldKey('')
    setFieldValue('')
  }

  const handleRemoveField = (key: string) => {
    const clone = { ...value.customFields }
    delete clone[key]
    onChange({ customFields: clone })
  }

  return (
    <div className="node-form">
      <div className="field-group">
        <label>Title *</label>
        <input
          required
          value={value.title}
          onChange={(e) => onChange({ title: e.target.value })}
          placeholder="Collect documents"
        />
      </div>

      <div className="field-group">
        <label>Description</label>
        <textarea
          value={value.description ?? ''}
          onChange={(e) => onChange({ description: e.target.value })}
        />
      </div>

      <div className="field-group">
        <label>Assignee</label>
        <input
          value={value.assignee ?? ''}
          onChange={(e) => onChange({ assignee: e.target.value })}
          placeholder="HR coordinator"
        />
      </div>

      <div className="field-group">
        <label>Due date</label>
        <input
          type="date"
          value={value.dueDate ?? ''}
          onChange={(e) => onChange({ dueDate: e.target.value })}
        />
      </div>

      <div className="field-group">
        <label>Custom fields</label>
        <div style={{ display: 'flex', gap: '0.25rem', marginBottom: '0.25rem' }}>
          <input
            style={{ flex: 1 }}
            placeholder="key"
            value={fieldKey}
            onChange={(e) => setFieldKey(e.target.value)}
          />
          <input
            style={{ flex: 1 }}
            placeholder="value"
            value={fieldValue}
            onChange={(e) => setFieldValue(e.target.value)}
          />
          <button type="button" className="button secondary" onClick={handleAddField}>
            +
          </button>
        </div>
        {Object.keys(value.customFields).length > 0 && (
          <ul style={{ listStyle: 'none', padding: 0, margin: 0 }}>
            {Object.entries(value.customFields).map(([key, val]) => (
              <li
                key={key}
                style={{
                  fontSize: '0.75rem',
                  display: 'flex',
                  justifyContent: 'space-between',
                  marginBottom: 2,
                }}
              >
                <span>
                  <strong>{key}</strong>: {val}
                </span>
                <button
                  type="button"
                  className="button secondary"
                  style={{ paddingInline: 6 }}
                  onClick={() => handleRemoveField(key)}
                >
                  ×
                </button>
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  )
}
