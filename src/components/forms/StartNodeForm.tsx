import React, { useState } from 'react'
import { StartNodeConfig } from '../../types/workflow'

interface Props {
  value: StartNodeConfig
  onChange: (patch: Partial<StartNodeConfig>) => void
}

export const StartNodeForm: React.FC<Props> = ({ value, onChange }) => {
  const [metaKey, setMetaKey] = useState('')
  const [metaValue, setMetaValue] = useState('')

  const handleAddMeta = () => {
    if (!metaKey) return
    onChange({
      metadata: {
        ...value.metadata,
        [metaKey]: metaValue,
      },
    })
    setMetaKey('')
    setMetaValue('')
  }

  const handleRemoveMeta = (key: string) => {
    const clone = { ...value.metadata }
    delete clone[key]
    onChange({ metadata: clone })
  }

  return (
    <div className="node-form">
      <div className="field-group">
        <label>Start title</label>
        <input
          value={value.title}
          onChange={(e) => onChange({ title: e.target.value })}
          placeholder="Onboarding flow start"
        />
      </div>

      <div className="field-group">
        <label>Metadata (optional)</label>
        <div style={{ display: 'flex', gap: '0.25rem', marginBottom: '0.25rem' }}>
          <input
            style={{ flex: 1 }}
            placeholder="key"
            value={metaKey}
            onChange={(e) => setMetaKey(e.target.value)}
          />
          <input
            style={{ flex: 1 }}
            placeholder="value"
            value={metaValue}
            onChange={(e) => setMetaValue(e.target.value)}
          />
          <button type="button" className="button secondary" onClick={handleAddMeta}>
            +
          </button>
        </div>
        {Object.keys(value.metadata).length > 0 && (
          <ul style={{ listStyle: 'none', padding: 0, margin: 0 }}>
            {Object.entries(value.metadata).map(([key, val]) => (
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
                  onClick={() => handleRemoveMeta(key)}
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
