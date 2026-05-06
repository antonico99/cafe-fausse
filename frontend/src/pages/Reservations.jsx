import { useState } from 'react'
import axios from 'axios'

const timeSlots = [
  '17:00', '17:30', '18:00', '18:30', '19:00',
  '19:30', '20:00', '20:30', '21:00', '21:30'
]

function Reservations() {
  const today = new Date().toISOString().split('T')[0]
  const [form, setForm] = useState({
    name: '', email: '', phone: '', date: '', time: '', guests: '2', newsletter: false
  })
  const [message, setMessage] = useState('')
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)

  const handleChange = e => {
    const { name, value, type, checked } = e.target
    setForm(f => ({ ...f, [name]: type === 'checkbox' ? checked : value }))
  }

  const handleSubmit = async e => {
    e.preventDefault()
    setMessage('')
    setError('')
    if (!form.name || !form.email || !form.date || !form.time || !form.guests) {
      setError('Please fill in all required fields.')
      return
    }
    if (!form.email.match(/^[^\s@]+@[^\s@]+\.[^\s@]+$/)) {
      setError('Please enter a valid email address.')
      return
    }
    setLoading(true)
    try {
      const timeSlot = `${form.date}T${form.time}:00`
      const res = await axios.post('http://127.0.0.1:5000/api/reservations', {
        name: form.name,
        email: form.email,
        phone: form.phone,
        time_slot: timeSlot,
        guests: form.guests,
        newsletter: form.newsletter
      })
      setMessage(`${res.data.message} You've been assigned Table ${res.data.table_number}.`)
      setForm({ name: '', email: '', phone: '', date: '', time: '', guests: '2', newsletter: false })
    } catch (err) {
      setError(err.response?.data?.error || 'Something went wrong. Please try again.')
    } finally {
      setLoading(false)
    }
  }

  return (
    <main className="page-content">
      <div className="page-header">
        <h1>Make a Reservation</h1>
        <p>Book your table at Café Fausse — we look forward to welcoming you</p>
      </div>
      <div className="form-container">
        <form className="reservation-form" onSubmit={handleSubmit}>
          <div className="form-row">
            <div className="form-group">
              <label>Full Name *</label>
              <input name="name" value={form.name} onChange={handleChange} placeholder="Your name" required />
            </div>
            <div className="form-group">
              <label>Email Address *</label>
              <input name="email" type="email" value={form.email} onChange={handleChange} placeholder="your@email.com" required />
            </div>
          </div>
          <div className="form-row">
            <div className="form-group">
              <label>Phone Number (optional)</label>
              <input name="phone" value={form.phone} onChange={handleChange} placeholder="(202) 555-0000" />
            </div>
            <div className="form-group">
              <label>Number of Guests *</label>
              <select name="guests" value={form.guests} onChange={handleChange}>
                {[1,2,3,4,5,6,7,8].map(n => <option key={n} value={n}>{n} {n === 1 ? 'guest' : 'guests'}</option>)}
              </select>
            </div>
          </div>
          <div className="form-row">
            <div className="form-group">
              <label>Date *</label>
              <input name="date" type="date" value={form.date} onChange={handleChange} min={today} required />
            </div>
            <div className="form-group">
              <label>Time *</label>
              <select name="time" value={form.time} onChange={handleChange} required>
                <option value="">Select a time</option>
                {timeSlots.map(t => <option key={t} value={t}>{t}</option>)}
              </select>
            </div>
          </div>
          <div className="form-group checkbox-group">
            <label>
              <input name="newsletter" type="checkbox" checked={form.newsletter} onChange={handleChange} />
              Subscribe to our newsletter for exclusive offers
            </label>
          </div>
          <button type="submit" className="btn-primary" disabled={loading}>
            {loading ? 'Booking...' : 'Confirm Reservation'}
          </button>
        </form>
        {message && <p className="success-msg">{message}</p>}
        {error && <p className="error-msg">{error}</p>}
      </div>
    </main>
  )
}

export default Reservations