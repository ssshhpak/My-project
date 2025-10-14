import React, { useState, useEffect, useCallback } from 'react'
import StudentCard from '../components/StudentCard'

const StudentsList = () => {
  const [students, setStudents] = useState([])
  const [searchTerm, setSearchTerm] = useState('')
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const savedStudents = localStorage.getItem('students')
    if (savedStudents) {
      setStudents(JSON.parse(savedStudents))
    }
    setLoading(false)
  }, [])

  useEffect(() => {
    if (!loading) {
      localStorage.setItem('students', JSON.stringify(students))
    }
  }, [students, loading])

  const deleteStudent = useCallback((studentId) => {
    setStudents(prevStudents => 
      prevStudents.filter(student => student.id !== studentId)
    )
  }, [])

  const filteredStudents = students.filter(student =>
    student.name.toLowerCase().includes(searchTerm.toLowerCase())
  )

  if (loading) {
    return <div className="loading">Loading...</div>
  }

  return (
    <div className="students-list">
      <div className="page-header">
        <h1>Student List</h1>
        <div className="search-container">
          <input
            type="text"
            placeholder="Search students by name or group..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="search-input"
          />
        </div>
      </div>

      {filteredStudents.length === 0 ? (
        <div className="no-students">
          {students.length === 0 ? 'No students found. Add some students!' : 'No students match your search.'}
        </div>
      ) : (
        <div className="students-grid">
          {filteredStudents.map(student => (
            <StudentCard
              key={student.id}
              student={student}
              onDelete={deleteStudent}
            />
          ))}
        </div>
      )}
    </div>
  )
}

export default StudentsList