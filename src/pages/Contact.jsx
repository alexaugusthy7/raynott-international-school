
import { useState } from 'react'
import { MapPin, Phone, Mail, Clock } from 'lucide-react'
import API from '../services/api'

function Contact() {
  const [form, setForm] = useState({
    name: '',
    email: '',
    phone: '',
    message: ''
  })

  const [submitted, setSubmitted] = useState(false)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value })
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setLoading(true)
    setError('')
    setSubmitted(false)

    try {
      const response = await API.post('/contact', form)

      setSubmitted(true)
      alert(response.data.message)

      setForm({
        name: '',
        email: '',
        phone: '',
        message: ''
      })
    } catch (error) {
      console.error('Contact form error:', error)
      setError(
        error.response?.data?.message ||
        'Unable to submit your enquiry. Please try again.'
      )
    } finally {
      setLoading(false)
    }
  }

  return (
    <main className="contact-page">
      <section className="simple-hero">
        <span>RAYNOTT INTERNATIONAL SCHOOL</span>
        <h1>Contact Us</h1>
        <p>We would love to hear from you. Get in touch with us.</p>
      </section>

      <section className="contact-container">
        <div className="contact-info">
          <h2>Get in Touch</h2>
          <p>Have questions about admissions or school activities? Send us an enquiry.</p>

          <div className="contact-item">
            <MapPin />
            <div>
              <h3>Our Address</h3>
              <p>School address to be updated</p>
            </div>
          </div>

          <div className="contact-item">
            <Phone />
            <div>
              <h3>Phone</h3>
              <p>Contact number to be updated</p>
            </div>
          </div>

          <div className="contact-item">
            <Mail />
            <div>
              <h3>Email</h3>
              <p>Email address to be updated</p>
            </div>
          </div>

          <div className="contact-item">
            <Clock />
            <div>
              <h3>Office Hours</h3>
              <p>Monday – Saturday</p>
            </div>
          </div>
        </div>

        <div className="contact-form-box">
          <h2>Send an Enquiry</h2>

          {submitted && (
            <p className="contact-success">
              Thank you! Your enquiry has been submitted.
            </p>
          )}

          {error && <p className="contact-success">{error}</p>}

          <form onSubmit={handleSubmit}>
            <input
              name="name"
              placeholder="Your Name"
              value={form.name}
              onChange={handleChange}
              required
            />

            <input
              name="email"
              type="email"
              placeholder="Email Address"
              value={form.email}
              onChange={handleChange}
              required
            />

            <input
              name="phone"
              type="tel"
              placeholder="Phone Number"
              value={form.phone}
              onChange={handleChange}
              required
            />

            <textarea
              name="message"
              placeholder="Your Message"
              value={form.message}
              onChange={handleChange}
              required
            />

            <button type="submit" disabled={loading}>
              {loading ? 'Sending...' : 'Send Message'}
            </button>
          </form>
        </div>
      </section>
    </main>
  )
}

export default Contact
