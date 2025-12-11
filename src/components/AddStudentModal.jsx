import React, { useState, useEffect, useRef } from 'react'

export default function AddStudentModal({ show, onClose, onAdd }) {
  const [name, setName] = useState('')
  const ref = useRef()

  useEffect(() => {
    if (show) setTimeout(() => ref.current?.focus(), 150)
  }, [show])

  if (!show) return null

  return (
    <div className="modal-backdrop">
      <div className="modal">
        <h3>Add Student</h3>

        <input
          ref={ref}
          value={name}
          onChange={e => setName(e.target.value)}
          placeholder="Full name"
        />

        <div className="modal-actions">
          <button className="btn" onClick={onClose}>Cancel</button>
          <button className="btn btn-present" onClick={() => {
            if (name.trim()) {
              onAdd(name)
              setName('')
            }
          }}>Add</button>
        </div>

      </div>
    </div>
  )
}
