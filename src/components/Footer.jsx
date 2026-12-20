
import { Link } from 'react-router-dom'
import { MapPin, Phone, Mail, ArrowRight } from 'lucide-react'

function Footer() {
  return (
    <footer className="footer">
      <div className="footer-container">

        <div className="footer-about">
          <h2>RAYNOTT <span>INTERNATIONAL SCHOOL</span></h2>
          <p>
            Inspiring Young Minds. Building Global Leaders.
            Providing quality education and opportunities
            for every child to shine.
          </p>

          <div className="footer-socials">
            <a href="#" aria-label="Facebook">Facebook</a>
            <a href="#" aria-label="Instagram">Instagram</a>
            <a href="#" aria-label="YouTube">YouTube</a>
          </div>
        </div>

        <div className="footer-links">
          <h3>Quick Links</h3>
          <Link to="/">Home</Link>
          <Link to="/about">About Us</Link>
          <Link to="/academics">Academics</Link>
          <Link to="/admissions">Admissions</Link>
          <Link to="/infrastructure">Infrastructure</Link>
          <Link to="/gallery">Gallery</Link>
        </div>

        <div className="footer-links">
          <h3>Useful Links</h3>
          <Link to="/student-life">Student Life</Link>
          <Link to="/careers">Careers</Link>
          <Link to="/contact">Contact Us</Link>
          <Link to="/admissions">Apply Now</Link>
        </div>

        <div className="footer-contact">
          <h3>Contact Us</h3>
          <p><MapPin size={17} /> Raynott International School</p>
          <p><Phone size={17} /> Contact details to be updated</p>
          <p><Mail size={17} /> Email details to be updated</p>
          <Link to="/contact" className="footer-contact-link">
            Get in Touch <ArrowRight size={16} />
          </Link>
        </div>

      </div>

      <div className="footer-bottom">
        <p>© {new Date().getFullYear()} Raynott International School. All Rights Reserved.</p>
      </div>
    </footer>
  )
}

export default Footer
