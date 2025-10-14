import React from 'react'
import { Link, useLocation } from 'react-router-dom'

const Navigation = () => {
  const location = useLocation()

  return (
    <nav className="navigation">
      <div className="nav-container">
        <h1 className="nav-title">Student Manager</h1>
        <div className="nav-links">
          <Link 
            to="/students" 
            className={`nav-link ${location.pathname === '/students' ? 'active' : ''}`}
          >
            Student List
          </Link>
          <Link 
            to="/add-student" 
            className={`nav-link ${location.pathname === '/add-student' ? 'active' : ''}`}
          >
            Add Student
          </Link>
        </div>
      </div>
    </nav>
  )
}

export default Navigation