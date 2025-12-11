import React from 'react'

export default function StudentRow({ student, dateKey, onSetAttendance, onRemove }) {

  const status = student.records?.[dateKey] || 'none'

  return (
    <div className="student-row">
      <div className="student-info">
        <div className="avatar">
          {student.name.split(' ').map(n => n[0]).slice(0, 2).join('')}
        </div>

        <div>
          <div className="student-name">{student.name}</div>
          <div className="student-id">ID: {student.id}</div>
        </div>
      </div>

      <div className="student-actions">

        <button
          className={`small-btn ${status === 'present' ? 'active-present' : ''}`}
          onClick={() => onSetAttendance(student.id, dateKey, 'present')}
        >Present</button>

        <button
          className={`small-btn ${status === 'absent' ? 'active-absent' : ''}`}
          onClick={() => onSetAttendance(student.id, dateKey, 'absent')}
        >Absent</button>

        <button
          className={`small-btn ${status === 'late' ? 'active-late' : ''}`}
          onClick={() => onSetAttendance(student.id, dateKey, 'late')}
        >Late</button>

        <button className="small-btn remove" onClick={() => onRemove(student.id)}>Remove</button>
      </div>
    </div>
  )
}
