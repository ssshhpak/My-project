import React from 'react'
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import StudentsList from './pages/StudentList'
import AddStudent from './pages/StudentAdd'
import Navigation from './components/Navigation'
import './index.css'

function App() {
  return (
    <Router>
      <div className="app">
        <Navigation />
        <main className="main-content">
          <Routes>
            <Route path="/students" element={<StudentsList />} />
            <Route path="/add-student" element={<AddStudent />} />
            <Route path="/" element={<StudentsList />} />
          </Routes>
        </main>
      </div>
    </Router>
  )
}

export default App