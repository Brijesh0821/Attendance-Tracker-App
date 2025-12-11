import React, { useEffect, useState } from 'react'
import Header from './components/Header'
import StudentList from './components/StudentList'
import AddStudentModal from './components/AddStudentModal'
import Stats from './components/Stats'

const STORAGE_KEY = 'attendance-v1'

export default function App() {
  const [students, setStudents] = useState([])
  const [dateKey, setDateKey] = useState(getTodayKey())
  const [showModal, setShowModal] = useState(false)

  useEffect(() => {
    const raw = localStorage.getItem(STORAGE_KEY)
    if (raw) {
      try { setStudents(JSON.parse(raw)) } catch (e) { setStudents([]) }
    }
  }, [])

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(students))
  }, [students])

  function addStudent(name) {
    const s = { id: cryptoId(), name: name.trim(), records: {} }
    setStudents(prev => [s, ...prev])
  }

  function removeStudent(id) { setStudents(prev => prev.filter(s => s.id !== id)) }

  function setAttendance(id, dayKey, status) {
    setStudents(prev => prev.map(s => {
      if (s.id !== id) return s
      const next = { ...s, records: { ...s.records, [dayKey]: status } }
      return next
    }))
  }

  function markAll(status) {
    setStudents(prev => prev.map(s => ({ ...s, records: { ...s.records, [dateKey]: status } })))
  }

  function clearToday() {
    setStudents(prev => prev.map(s => {
      const r = { ...s.records };
      delete r[dateKey];
      return { ...s, records: r }
    }))
  }

  function exportCSV() {
    const dates = gatherDates(students)
    const header = ['Name', ...dates]
    const rows = students.map(s => [s.name, ...dates.map(d => s.records[d] || '')])
    const csv = [header, ...rows].map(r => r.join(',')).join('\n')
    const blob = new Blob([csv], { type: 'text/csv' })
    const link = URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = link
    a.download = 'attendance.csv'
    a.click()
    URL.revokeObjectURL(link)
  }

  return (
    <div className="app-root">
      <div className="container">
        <Header
          onAdd={() => setShowModal(true)}
          onExport={exportCSV}
          onMarkAll={markAll}
          onClearToday={clearToday}
          dateKey={dateKey}
          setDateKey={setDateKey}
        />

        <main className="main-grid">
          <section className="students-area">
            <StudentList
              students={students}
              dateKey={dateKey}
              onSetAttendance={setAttendance}
              onRemove={removeStudent}
            />
          </section>

          <aside className="stats-area">
            <Stats students={students} dateKey={dateKey} />
          </aside>
        </main>
      </div>

      <AddStudentModal
        show={showModal}
        onClose={() => setShowModal(false)}
        onAdd={(name) => { addStudent(name); setShowModal(false) }}
      />
    </div>
  )
}

// Helpers
function gatherDates(students) {
  const set = new Set()
  students.forEach(s => Object.keys(s.records || {}).forEach(d => set.add(d)))
  return Array.from(set).sort()
}

function getTodayKey() {
  const d = new Date()
  return d.toISOString().slice(0, 10)
}

function cryptoId() { return Math.random().toString(36).slice(2, 9) }
