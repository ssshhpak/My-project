import React from 'react'
import { useNavigate } from 'react-router-dom'
import { useFormik } from 'formik'
import * as Yup from 'yup'

const AddStudent = () => {
  const navigate = useNavigate()

  const validationSchema = Yup.object({
    name: Yup.string()
      .min(2, 'Name must be at least 2 characters')
      .required('Name is required'),
    group: Yup.string()
      .required('Group is required'),
    grade: Yup.number()
      .min(0, 'Grade must be at least 0')
      .max(100, 'Grade cannot exceed 100')
      .required('Grade is required')
      .typeError('Grade must be a number')
  })

  const formik = useFormik({
    initialValues: {
      name: '',
      group: '',
      grade: ''
    },
    validationSchema,
    onSubmit: (values, { resetForm }) => {
      const existingStudents = JSON.parse(localStorage.getItem('students') || '[]')
      
      const newStudent = {
        id: Date.now().toString(),
        name: values.name,
        group: values.group,
        grade: parseInt(values.grade)
      }

      const updatedStudents = [...existingStudents, newStudent]
      localStorage.setItem('students', JSON.stringify(updatedStudents))

      resetForm()
      navigate('/students')
    }
  })

  return (
    <div className="add-student">
      <div className="page-header">
        <h1>Add New Student</h1>
      </div>

      <form onSubmit={formik.handleSubmit} className="student-form">
        <div className="form-group">
          <label htmlFor="name">Name *</label>
          <input
            id="name"
            name="name"
            type="text"
            placeholder="Enter student name"
            onChange={formik.handleChange}
            onBlur={formik.handleBlur}
            value={formik.values.name}
            className={formik.touched.name && formik.errors.name ? 'error' : ''}
          />
          {formik.touched.name && formik.errors.name && (
            <div className="error-message">{formik.errors.name}</div>
          )}
        </div>

        <div className="form-group">
          <label htmlFor="group">Group *</label>
          <input
            id="group"
            name="group"
            type="text"
            placeholder="Enter group name"
            onChange={formik.handleChange}
            onBlur={formik.handleBlur}
            value={formik.values.group}
            className={formik.touched.group && formik.errors.group ? 'error' : ''}
          />
          {formik.touched.group && formik.errors.group && (
            <div className="error-message">{formik.errors.group}</div>
          )}
        </div>

        <div className="form-group">
          <label htmlFor="grade">Grade (0-100) *</label>
          <input
            id="grade"
            name="grade"
            type="number"
            placeholder="Enter grade (0-100)"
            min="0"
            max="100"
            onChange={formik.handleChange}
            onBlur={formik.handleBlur}
            value={formik.values.grade}
            className={formik.touched.grade && formik.errors.grade ? 'error' : ''}
          />
          {formik.touched.grade && formik.errors.grade && (
            <div className="error-message">{formik.errors.grade}</div>
          )}
        </div>

        <div className="form-actions">
          <button 
            type="button" 
            onClick={() => navigate('/students')}
            className="cancel-btn"
          >
            Cancel
          </button>
          <button 
            type="submit" 
            disabled={!formik.isValid || formik.isSubmitting}
            className="submit-btn"
          >
            Add Student
          </button>
        </div>
      </form>
    </div>
  )
}

export default AddStudent