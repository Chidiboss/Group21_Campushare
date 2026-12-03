import { useState } from 'react'
import { Link, useNavigate, useLocation } from 'react-router-dom'
import AuthImagePanel from '../components/AuthImagePanel'

const API_URL = 'http://localhost:8080/api/auth'

function Login() {
  const navigate = useNavigate()
  const location = useLocation()
  const registered = location.state?.registered

  const [form, setForm] = useState({ email: '', password: '' })
  const [errors, setErrors] = useState({})
  const [serverError, setServerError] = useState('')
  const [loading, setLoading] = useState(false)

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value })
  }

  const validate = () => {
    const newErrors = {}

    if (!form.email.trim()) {
      newErrors.email = 'Email is required'
    } else if (!/^[a-z-]+\.\d{7}@stu\.cu\.edu\.ng$/i.test(form.email.trim())) {
      newErrors.email = 'Use your campus email, e.g. jdoe.2512345@stu.cu.edu.ng'
    }

    if (!form.password) {
      newErrors.password = 'Password is required'
    }

    return newErrors
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    const newErrors = validate()
    setErrors(newErrors)
    setServerError('')
    if (Object.keys(newErrors).length > 0) return

    setLoading(true)
    try {
      const res = await fetch(`${API_URL}/login`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          email: form.email.trim(),
          password: form.password,
        }),
      })
      const data = await res.json().catch(() => ({}))

      if (res.ok) {
        localStorage.setItem('user', JSON.stringify(data))
        navigate('/')
      } else if (res.status === 401) {
        setServerError(data.message || 'Invalid email or password')
      } else if (res.status === 400) {
        setErrors(data)
      } else {
        setServerError('Something went wrong. Please try again.')
      }
    } catch {
      setServerError('Cannot reach the server. Is the backend running?')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="row g-4">
      <div className="col-md-5 d-none d-md-flex">
        <AuthImagePanel />
      </div>

      <div className="col-md-7 col-lg-6">
        <h2 className="mb-4">Welcome back</h2>

        {registered && (
          <div className="alert alert-success">
            Account created. Please log in.
          </div>
        )}
        {serverError && <div className="alert alert-danger">{serverError}</div>}

        <form onSubmit={handleSubmit} noValidate>
          <div className="mb-3">
            <label className="form-label">Campus email</label>
            <input
              type="email"
              name="email"
              className={`form-control ${errors.email ? 'is-invalid' : ''}`}
              value={form.email}
              onChange={handleChange}
              placeholder="jdoe.2512345@stu.cu.edu.ng"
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

          <button type="submit" className="btn btn-primary w-100" disabled={loading}>
            {loading ? 'Logging in...' : 'Log in'}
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