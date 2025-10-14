import React from 'react'

const StudentCard = React.memo(({ student, onDelete }) => {
  console.log(`Rendering StudentCard for ${student.name}`)

  return (
    <div className="student-card">
      <div className="student-info">
        <h3 className="student-name">{student.name}</h3>
        <p className="student-group">Group: {student.group}</p>
        <p className="student-grade">Grade: {student.grade}</p>
      </div>
      <button 
        className="delete-btn"
        onClick={() => onDelete(student.id)}
        aria-label={`Delete ${student.name}`}
      >
        Delete
      </button>
    </div>
  )
})

export default StudentCard