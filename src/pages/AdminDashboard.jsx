
import { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import {
  Trash2,
  Users,
  MessageSquare,
  GraduationCap,
  RefreshCw,
  LogOut
} from 'lucide-react'
import API from '../services/api'

function AdminDashboard() {
  const navigate = useNavigate()

  const [admissions, setAdmissions] = useState([])
  const [contacts, setContacts] = useState([])
  const [activeTab, setActiveTab] = useState('admissions')
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  const fetchData = async () => {
    try {
      setLoading(true)
      setError('')

      const [admissionRes, contactRes] = await Promise.all([
        API.get('/admin/admissions'),
        API.get('/admin/contacts')
      ])

      setAdmissions(admissionRes.data.admissions)
      setContacts(contactRes.data.contacts)
    } catch (err) {
      console.error(err)

      if (err.response?.status === 401 || err.response?.status === 403) {
        localStorage.removeItem('adminToken')
        navigate('/admin-login', { replace: true })
        return
      }

      setError('Unable to load enquiries. Please try again.')
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    fetchData()
  }, [])

  const handleLogout = () => {
    localStorage.removeItem('adminToken')
    navigate('/admin-login', { replace: true })
  }

  const deleteEnquiry = async (type, id) => {
    const confirmed = window.confirm(
      'Are you sure you want to delete this enquiry?'
    )

    if (!confirmed) return

    try {
      await API.delete(`/admin/${type}/${id}`)
      fetchData()
    } catch (err) {
      alert('Unable to delete enquiry.')
    }
  }

  return (
    <main className="admin-page">
      <div className="admin-header">
        <div>
          <span>RAYNOTT INTERNATIONAL SCHOOL</span>
          <h1>Admin Dashboard</h1>
          <p>Manage admission and contact enquiries.</p>
        </div>

        <div style={{ display: 'flex', gap: '12px' }}>
          <button className="admin-refresh" onClick={fetchData}>
            <RefreshCw size={17} /> Refresh
          </button>

          <button className="admin-refresh" onClick={handleLogout}>
            <LogOut size={17} /> Logout
          </button>
        </div>
      </div>

      <section className="admin-stats">
        <div className="admin-stat-card">
          <GraduationCap size={30} />
          <div>
            <p>Total Admissions</p>
            <h2>{admissions.length}</h2>
          </div>
        </div>

        <div className="admin-stat-card">
          <MessageSquare size={30} />
          <div>
            <p>Contact Enquiries</p>
            <h2>{contacts.length}</h2>
          </div>
        </div>

        <div className="admin-stat-card">
          <Users size={30} />
          <div>
            <p>Total Enquiries</p>
            <h2>{admissions.length + contacts.length}</h2>
          </div>
        </div>
      </section>

      <section className="admin-content">
        <div className="admin-tabs">
          <button
            className={activeTab === 'admissions' ? 'active' : ''}
            onClick={() => setActiveTab('admissions')}
          >
            Admissions ({admissions.length})
          </button>

          <button
            className={activeTab === 'contacts' ? 'active' : ''}
            onClick={() => setActiveTab('contacts')}
          >
            Contacts ({contacts.length})
          </button>
        </div>

        {loading ? (
          <p className="admin-message">Loading enquiries...</p>
        ) : error ? (
          <p className="admin-message">{error}</p>
        ) : activeTab === 'admissions' ? (
          <div className="admin-table-wrapper">
            <h2>Admission Enquiries</h2>

            {admissions.length === 0 ? (
              <p className="admin-message">No admission enquiries found.</p>
            ) : (
              <table className="admin-table">
                <thead>
                  <tr>
                    <th>Student</th>
                    <th>Parent</th>
                    <th>Class</th>
                    <th>Email</th>
                    <th>Phone</th>
                    <th>Action</th>
                  </tr>
                </thead>

                <tbody>
                  {admissions.map((item) => (
                    <tr key={item._id}>
                      <td>{item.studentName}</td>
                      <td>{item.parentName}</td>
                      <td>{item.classApplying}</td>
                      <td>{item.email}</td>
                      <td>{item.phone}</td>
                      <td>
                        <button
                          className="admin-delete"
                          onClick={() => deleteEnquiry('admissions', item._id)}
                          title="Delete enquiry"
                        >
                          <Trash2 size={17} />
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            )}
          </div>
        ) : (
          <div className="admin-table-wrapper">
            <h2>Contact Enquiries</h2>

            {contacts.length === 0 ? (
              <p className="admin-message">No contact enquiries found.</p>
            ) : (
              <table className="admin-table">
                <thead>
                  <tr>
                    <th>Name</th>
                    <th>Email</th>
                    <th>Phone</th>
                    <th>Message</th>
                    <th>Action</th>
                  </tr>
                </thead>

                <tbody>
                  {contacts.map((item) => (
                    <tr key={item._id}>
                      <td>{item.name}</td>
                      <td>{item.email}</td>
                      <td>{item.phone}</td>
                      <td>{item.message}</td>
                      <td>
                        <button
                          className="admin-delete"
                          onClick={() => deleteEnquiry('contacts', item._id)}
                          title="Delete enquiry"
                        >
                          <Trash2 size={17} />
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            )}
          </div>
        )}
      </section>
    </main>
  )
}

export default AdminDashboard
