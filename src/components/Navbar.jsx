
import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import {
  Menu,
  X,
  Search,
  ChevronDown,
  GraduationCap,
  Phone
} from 'lucide-react'

function Navbar() {
  const navigate = useNavigate()

  const [menuOpen, setMenuOpen] = useState(false)
  const [moreOpen, setMoreOpen] = useState(false)
  const [searchOpen, setSearchOpen] = useState(false)
  const [searchTerm, setSearchTerm] = useState('')

  const links = [
    { name: 'Home', path: '/' },
    { name: 'About Us', path: '/about' },
    { name: 'Academics', path: '/academics' },
    { name: 'Admissions', path: '/admissions' },
    { name: 'Infrastructure', path: '/infrastructure' },
    { name: 'Student Life', path: '/student-life' },
    { name: 'Gallery', path: '/gallery' },
    { name: 'Contact', path: '/contact' }
  ]

  const moreLinks = [
    { name: 'News & Updates', path: '/news' },
    { name: 'Activities & Events', path: '/activities' },
    { name: 'Facilities', path: '/facilities' },
    { name: 'Parent Corner', path: '/parent-corner' },
    { name: 'Student Corner', path: '/student-corner' },
    { name: 'Careers', path: '/careers' }
  ]

  const searchPages = [...links, ...moreLinks]

  const filteredPages = searchPages.filter(page =>
    page.name.toLowerCase().includes(searchTerm.trim().toLowerCase())
  )

  const closeMenus = () => {
    setMenuOpen(false)
    setMoreOpen(false)
  }

  const handleSearch = (e) => {
    e.preventDefault()

    if (!searchTerm.trim()) return

    if (filteredPages.length > 0) {
      navigate(filteredPages[0].path)
      setSearchTerm('')
      setSearchOpen(false)
      closeMenus()
    }
  }

  const goToPage = (path) => {
    navigate(path)
    setSearchTerm('')
    setSearchOpen(false)
    closeMenus()
  }

  return (
    <>
      <div className="topbar">
        <div className="topbar-inner">
          <span>Welcome to Raynott International School</span>

          <div className="topbar-links">
            <Link to="/contact" onClick={closeMenus}>
              <Phone size={13} /> Enquire Now
            </Link>

            <Link to="/parent-login" onClick={closeMenus}>
              Parent Login
            </Link>

            <Link to="/student-login" onClick={closeMenus}>
              Student Login
            </Link>

            <Link to="/staff-login" onClick={closeMenus}>
              Staff Login
            </Link>
          </div>
        </div>
      </div>

      <header className="navbar">
        <Link to="/" className="brand" onClick={closeMenus}>
          <div className="brand-icon">
            <GraduationCap size={30} />
          </div>

          <div>
            <h2>RAYNOTT</h2>
            <small>INTERNATIONAL SCHOOL</small>
          </div>
        </Link>

        <nav className={menuOpen ? 'nav-links active' : 'nav-links'}>
          {links.map(link => (
            <Link
              key={link.name}
              to={link.path}
              onClick={closeMenus}
            >
              {link.name}
            </Link>
          ))}

          <div className="more-dropdown">
            <button
              className="more-btn"
              onClick={() => setMoreOpen(!moreOpen)}
            >
              More <ChevronDown size={15} />
            </button>

            <div className={moreOpen ? 'more-menu show' : 'more-menu'}>
              {moreLinks.map(link => (
                <Link
                  key={link.name}
                  to={link.path}
                  onClick={closeMenus}
                >
                  {link.name}
                </Link>
              ))}
            </div>
          </div>
        </nav>

        <div className="nav-actions">
          <button
            className="search-icon"
            aria-label="Toggle search"
            onClick={() => setSearchOpen(!searchOpen)}
          >
            {searchOpen ? <X size={19} /> : <Search size={19} />}
          </button>

          <Link to="/admissions" className="admission-btn">
            Apply Now <ChevronDown size={15} />
          </Link>
        </div>

        {searchOpen && (
          <div className="navbar-search">
            <form onSubmit={handleSearch}>
              <input
                type="text"
                placeholder="Search school pages..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                autoFocus
              />

              <button type="submit">Search</button>
            </form>

            {searchTerm.trim() && (
              <div className="search-results">
                {filteredPages.length > 0 ? (
                  filteredPages.map(page => (
                    <button
                      type="button"
                      key={page.path}
                      onClick={() => goToPage(page.path)}
                    >
                      {page.name}
                    </button>
                  ))
                ) : (
                  <p>No pages found.</p>
                )}
              </div>
            )}
          </div>
        )}

        <button
          className="mobile-menu"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle navigation"
        >
          {menuOpen ? <X /> : <Menu />}
        </button>
      </header>
    </>
  )
}

export default Navbar
