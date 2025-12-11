import React from 'react'
import StudentRow from './StudentRow'

export default function StudentList({ students, dateKey, onSetAttendance, onRemove }) {
  return (
    <div className="card students-card">
      <h2>Students ({students.length})</h2>

      <div className="students-list">
        {students.length === 0 && (
          <div className="empty">No students yet.</div>
        )}

        {students.map(s => (
          <StudentRow
            key={s.id}
            student={s}
            dateKey={dateKey}
            onSetAttendance={onSetAttendance}
            onRemove={onRemove}
          />
        ))}
      </div>
    </div>
  )
}
