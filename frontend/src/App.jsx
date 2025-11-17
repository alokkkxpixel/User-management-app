import { useState } from 'react'
import axios from 'axios'
import './App.css'
import { useEffect } from 'react'
import { useEffectEvent } from 'react'

function App() {
  const [mode, setMode] = useState('login') // 'login' or 'register'
  const [form, setForm] = useState({
    email: '',
    password: '',
    role: '',
    fullname: ''
  })
  const [loading, setLoading] = useState(false)
  const [message, setMessage] = useState(null)

  function handleChange(e) {
    const { name, value } = e.target
    setForm(prev => ({ ...prev, [name]: value }))
  }

  async function handleSubmit(e) {
    e.preventDefault()
    setLoading(true)
    setMessage(null)

    try {
      const base = 'http://localhost:3000/api/auth'
      const payload = {
        email: form.email,
        password: form.password,
        role: form.role,
        fullName: form.fullname
      }

      const url = mode === 'register' ? `${base}/register` : `http://localhost:3000/api/auth/login`
      const res = await axios.post(url, payload)
      setMessage({ type: 'success', text: res.data?.message || 'Success', data:res.data })
      console.log("login / register data ",res.data)

      localStorage.setItem('token', res.data.token)

    } catch (err) {
      const text = err?.response?.data?.message || err.message || 'Request failed'
      setMessage({ type: 'error', text })
    } finally {
      setLoading(false)
    }
  }

  // useEffect(() => {
  
  //   try {
  //      const token = localStorage.getItem('token')
  //     const fetchUserData = async () => {
  //       const res = await axios.get('http://localhost:3000/api/auth/user`
  //         {
  //           headers
          
  //       })
  //   } catch (err) {
  //     console.log(err.message)
      
  //   }

  // } []})
  


  return (
    <div className="app-container">
      <div className="card auth-card">
        <h1>{mode === 'register' ? 'Register' : 'Login'}</h1>

        <div className="mode-toggle">
          <button
            className={mode === 'login' ? 'active' : ''}
            onClick={() => setMode('login')}
            type="button"
          >
            Login
          </button>
          <button
            className={mode === 'register' ? 'active' : ''}
            onClick={() => setMode('register')}
            type="button"
          >
            Register
          </button>
        </div>

        <form onSubmit={handleSubmit} className="auth-form">
          {mode === 'register' && (
            <label className="field">
              Full name
              <input
                name="fullname"
                value={form.fullname}
                onChange={handleChange}
                placeholder="Full name"
                required
              />
            </label>
          )}

          <label className="field">
            Email
            <input
              type="email"
              name="email"
              value={form.email}
              onChange={handleChange}
              placeholder="you@example.com"
              required
            />
          </label>

          <label className="field">
            Password
            <input
              type="password"
              name="password"
              value={form.password}
              onChange={handleChange}
              placeholder="Password"
              required
            />
          </label>

          <label className="field">
            Role
            <select name="role" value={form.role} onChange={handleChange} required>
              <option value="">Select role</option>
              <option value="admin">Admin</option>
              <option value="hr">Hr</option>
              <option value="manager">manager</option>

            </select>
          </label>

          <div className="actions">
            <button type="submit" disabled={loading}>
              {loading ? 'Please wait...' : mode === 'register' ? 'Register' : 'Login'}
            </button>
          </div>
        </form>

        {message && (
          <div className={`message ${message.type}`}>{message.text}</div>
        )}
      </div>
    </div>
  )
}

export default App
