import React from 'react'

export default function Header({ onAdd, onExport, onMarkAll, onClearToday, dateKey, setDateKey }) {

  return (
    <header className="header">
      <div className="brand">
        <div className="brand-logo">AT</div>
        <div>
          <h1 className="brand-title">Attendance Tracker</h1>
          <div className="brand-sub">Simple • Fast • Responsive</div>
        </div>
      </div>

      <div className="controls">
        <input className="date-input" type="date" value={dateKey} onChange={(e) => setDateKey(e.target.value)} />

        <button className="btn btn-present" onClick={() => onMarkAll('present')}>Mark All Present</button>
        <button className="btn btn-absent" onClick={() => onMarkAll('absent')}>Mark All Absent</button>

        <button className="btn btn-clear" onClick={onClearToday}>Clear</button>

        <button className="btn btn-add" onClick={onAdd}>Add Student</button>

        <button className="btn" onClick={onExport}>Export CSV</button>
      </div>
    </header>
  )
}
