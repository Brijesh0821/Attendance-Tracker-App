import React, { useMemo } from 'react'

export default function Stats({ students, dateKey }) {

  const totals = useMemo(() => {
    const t = { present: 0, absent: 0, late: 0 }
    students.forEach(s => {
      const v = s.records?.[dateKey]
      if (v === "present") t.present++
      else if (v === "absent") t.absent++
      else if (v === "late") t.late++
    })
    t.total = students.length
    t.percent = t.total ? Math.round((t.present / t.total) * 100) : 0
    return t
  }, [students, dateKey])

  return (
    <div className="card stats-card">
      <h3>Today's Summary</h3>

      <div className="stat-row"><span>Present</span> <strong className="text-present">{totals.present}</strong></div>
      <div className="stat-row"><span>Absent</span> <strong className="text-absent">{totals.absent}</strong></div>
      <div className="stat-row"><span>Late</span> <strong className="text-late">{totals.late}</strong></div>

      <hr />

      <div className="stat-row"><span>Total Students</span> <strong>{totals.total}</strong></div>
      <div className="stat-row"><span>Attendance %</span> <strong>{totals.percent}%</strong></div>
    </div>
  )
}
