
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom'

import Navbar from './components/Navbar'
import Footer from './components/Footer'

import Home from './pages/Home'
import About from './pages/About'
import Academics from './pages/Academics'
import Admissions from './pages/Admissions'
import Infrastructure from './pages/Infrastructure'
import StudentLife from './pages/StudentLife'
import Gallery from './pages/Gallery'
import Contact from './pages/Contact'
import News from './pages/News'
import Activities from './pages/Activities'
import Facilities from './pages/Facilities'
import ParentCorner from './pages/ParentCorner'
import StudentCorner from './pages/StudentCorner'
import Careers from './pages/Careers'
import AdminDashboard from './pages/AdminDashboard'
import AdminLogin from './pages/AdminLogin'
import PortalLogin from './pages/PortalLogin'
import WhatsAppButton from './components/WhatsAppButton'

import './App.css'

function AdminRoute({ children }) {
  const token = localStorage.getItem('adminToken')

  return token ? children : <Navigate to="/admin-login" replace />
}

function App() {
  return (
    <BrowserRouter>
      <Navbar />

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/academics" element={<Academics />} />
        <Route path="/admissions" element={<Admissions />} />
        <Route path="/infrastructure" element={<Infrastructure />} />
        <Route path="/student-life" element={<StudentLife />} />
        <Route path="/gallery" element={<Gallery />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/news" element={<News />} />
        <Route path="/activities" element={<Activities />} />
        <Route path="/facilities" element={<Facilities />} />
        <Route path="/parent-corner" element={<ParentCorner />} />
        <Route path="/student-corner" element={<StudentCorner />} />
        <Route path="/careers" element={<Careers />} />
        <Route path="/parent-login" element={<PortalLogin />} />
        <Route path="/student-login" element={<PortalLogin />} />
        <Route path="/staff-login" element={<PortalLogin />} />

        <Route path="/admin-login" element={<AdminLogin />} />

        <Route
          path="/admin"
          element={
            <AdminRoute>
              <AdminDashboard />
            </AdminRoute>
          }
        />
      </Routes>

      <Footer />
      <WhatsAppButton />
    </BrowserRouter>
  )
}

export default App
