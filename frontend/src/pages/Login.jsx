import { useState } from 'react'
import { Link } from 'react-router-dom'
import AuthImagePanel from '../components/AuthImagePanel'

function Login() {
  const [form, setForm] = useState({ email: '', password: '' })
  const [errors, setErrors] = useState({})
  const [success, setSuccess] = useState(false)

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value })
  }

  const validate = () => {
    const newErrors = {}

    if (!form.email.trim()) {
      newErrors.email = 'Email is required'
    } else if (!/^[a-z0-9]+@stu\.cu\.edu\.ng$/i.test(form.email.trim())) {
      newErrors.email = 'Use your campus email, e.g. jdoe@stu.cu.edu.ng'
    }

    if (!form.password) {
      newErrors.password = 'Password is required'
    }

    return newErrors
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    const newErrors = validate()
    setErrors(newErrors)

    if (Object.keys(newErrors).length === 0) {
      // Backend call will go here later
      console.log('Logging in:', form.email)
      setSuccess(true)
    } else {
      setSuccess(false)
    }
  }

  return (
    <div className="row g-4">
      <div className="col-md-5 d-none d-md-flex">
        <AuthImagePanel />
      </div>

      <div className="col-md-7 col-lg-6">
        <h2 className="mb-4">Welcome back</h2>

        {success && (
          <div className="alert alert-success">
            Form is valid. Backend coming next.
          </div>
        )}

        <form onSubmit={handleSubmit} noValidate>
          <div className="mb-3">
            <label className="form-label">Campus email</label>
            <input
              type="email"
              name="email"
              className={`form-control ${errors.email ? 'is-invalid' : ''}`}
              value={form.email}
              onChange={handleChange}
              placeholder="jdoe@stu.cu.edu.ng"
            />
            <div className="invalid-feedback">{errors.email}</div>
          </div>

          <div className="mb-3">
            <label className="form-label">Password</label>
            <input
              type="password"
              name="password"
              className={`form-control ${errors.password ? 'is-invalid' : ''}`}
              value={form.password}
              onChange={handleChange}
            />
            <div className="invalid-feedback">{errors.password}</div>
          </div>

          <button type="submit" className="btn btn-primary w-100">
            Log in
          </button>
        </form>

        <p className="mt-3 text-center">
          New to Campushare? <Link to="/register">Create an account</Link>
        </p>
      </div>
    </div>
  )
}

export default Login