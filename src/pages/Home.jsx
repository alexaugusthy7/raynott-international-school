import { Link } from 'react-router-dom'
import {
  ArrowRight, BookOpen, GraduationCap,
  Trophy, Users, Microscope, Globe,
  Star, CheckCircle, CalendarDays
} from 'lucide-react'

function Home() {
  const programmes = [
    {
      icon: <GraduationCap />,
      title: 'Pre-Primary',
      desc: 'Building strong foundations through joyful and interactive learning.'
    },
    {
      icon: <BookOpen />,
      title: 'Primary School',
      desc: 'Encouraging curiosity, creativity and essential learning skills.'
    },
    {
      icon: <Globe />,
      title: 'Middle School',
      desc: 'Developing independent thinkers with a global perspective.'
    },
    {
      icon: <Microscope />,
      title: 'Secondary School',
      desc: 'Preparing students for academic excellence and future success.'
    }
  ]

  const features = [
    'Experienced and dedicated educators',
    'Modern learning environments',
    'Individual attention to students',
    'Sports and extracurricular activities',
    'Technology-enabled education',
    'Focus on values and leadership'
  ]

  return (
    <main>
      <section className="hero">
        <div className="hero-overlay"></div>

        <div className="hero-content">
          <span className="hero-tag">
            <span></span> ADMISSIONS OPEN
          </span>

          <h1>
            Inspiring Young Minds.
            <br />
            <span>Building Global Leaders.</span>
          </h1>

          <p>
            Where knowledge meets innovation and every child
            gets an opportunity to shine.
          </p>

          <div className="hero-buttons">
            <Link to="/admissions" className="primary-btn">
              Apply for Admission <ArrowRight size={18} />
            </Link>

            <Link to="/about" className="outline-btn">
              Explore Our School
            </Link>
          </div>

          <div className="hero-bottom">
            <div>
              <strong>Excellence</strong>
              <small>In Education</small>
            </div>
            <div>
              <strong>Innovation</strong>
              <small>In Learning</small>
            </div>
            <div>
              <strong>Leadership</strong>
              <small>For Tomorrow</small>
            </div>
          </div>
        </div>
      </section>

      <section className="welcome section-padding">
        <div className="welcome-image">
          <img
            src="https://images.unsplash.com/photo-1509062522246-3755977927d7?w=900"
            alt="Students learning in a classroom"
          />
          <div className="image-note">
            <GraduationCap size={30} />
            <div>
              <strong>Learning Beyond Limits</strong>
              <small>Growing Together Every Day</small>
            </div>
          </div>
        </div>

        <div className="welcome-content">
          <span className="section-label">WELCOME TO RAYNOTT</span>
          <h2>
            Shaping Bright Futures Through
            <span> Quality Education</span>
          </h2>

          <p>
            Raynott International School is committed to providing
            quality education through innovative teaching
            methodologies, modern infrastructure and holistic
            development programmes.
          </p>

          <p>
            We nurture confident, responsible, creative and
            independent learners who are prepared to meet
            the challenges of tomorrow.
          </p>

          <Link to="/about" className="text-link">
            Discover Our School <ArrowRight size={17} />
          </Link>

          <div className="welcome-stats">
            <div>
              <strong>01</strong>
              <small>Academic Excellence</small>
            </div>
            <div>
              <strong>02</strong>
              <small>Holistic Development</small>
            </div>
            <div>
              <strong>03</strong>
              <small>Global Perspective</small>
            </div>
          </div>
        </div>
      </section>

      <section className="programmes section-padding">
        <div className="section-heading">
          <span className="section-label">LEARNING JOURNEY</span>
          <h2>Our Academic Programmes</h2>
          <p>Every stage of learning is an opportunity to discover, grow and achieve.</p>
        </div>

        <div className="programme-grid">
          {programmes.map((item, index) => (
            <div className="programme-card" key={item.title}>
              <div className="programme-icon">{item.icon}</div>
              <span className="programme-number">0{index + 1}</span>
              <h3>{item.title}</h3>
              <p>{item.desc}</p>
              <Link to="/academics">
                Explore Programme <ArrowRight size={16} />
              </Link>
            </div>
          ))}
        </div>
      </section>

      <section className="why-us section-padding">
        <div className="why-content">
          <span className="section-label">WHY CHOOSE RAYNOTT?</span>
          <h2>More Than Education.<br />A Foundation for Life.</h2>
          <p>
            We believe every child has unique potential.
            Our approach combines academic learning,
            creativity, character and practical experiences.
          </p>

          <div className="feature-list">
            {features.map(feature => (
              <div key={feature}>
                <CheckCircle size={19} />
                <span>{feature}</span>
              </div>
            ))}
          </div>

          <Link to="/about" className="primary-btn">
            Know More About Us <ArrowRight size={17} />
          </Link>
        </div>

        <div className="why-image">
          <img
            src="https://images.unsplash.com/photo-1529390079861-591de354faf5?w=900"
            alt="Students enjoying school activities"
          />
          <div className="floating-card">
            <Trophy size={27} />
            <div>
              <strong>Learn. Grow. Lead.</strong>
              <small>Discover your potential</small>
            </div>
          </div>
        </div>
      </section>

      <section className="facilities section-padding">
        <div className="section-heading">
          <span className="section-label">EXPLORE OUR CAMPUS</span>
          <h2>Spaces That Inspire Learning</h2>
          <p>A supportive environment designed for discovery and development.</p>
        </div>

        <div className="facility-grid">
          <div className="facility-card large">
            <img
              src="https://images.unsplash.com/photo-1562774053-701939374585?w=1000"
              alt="School campus"
            />
            <div><h3>Modern Campus</h3><p>Spaces designed for learning and growth</p></div>
          </div>

          <div className="facility-card">
            <img
              src="https://images.unsplash.com/photo-1507842217343-583bb7270b66?w=700"
              alt="Library"
            />
            <div><h3>Library</h3><p>Discover the joy of reading</p></div>
          </div>

          <div className="facility-card">
            <img
              src="https://images.unsplash.com/photo-1588072432836-e10032774350?w=700"
              alt="Classroom"
            />
            <div><h3>Smart Classrooms</h3><p>Interactive learning experiences</p></div>
          </div>
        </div>
      </section>

      <section className="admission-banner">
        <div>
          <span>YOUR CHILD'S FUTURE STARTS HERE</span>
          <h2>Give Your Child the Opportunity to Shine.</h2>
          <p>Take the first step towards an inspiring learning journey.</p>
        </div>
        <Link to="/admissions" className="gold-btn">
          Begin Admission <ArrowRight size={18} />
        </Link>
      </section>

      <section className="school-values section-padding">
        <div className="section-heading">
          <span className="section-label">BEYOND THE CLASSROOM</span>
          <h2>Growing Together</h2>
        </div>

        <div className="value-grid">
          <div><Users /><h3>Community</h3><p>Building meaningful connections and teamwork.</p></div>
          <div><Trophy /><h3>Achievement</h3><p>Encouraging every learner to reach their potential.</p></div>
          <div><Star /><h3>Excellence</h3><p>Inspiring confidence, creativity and lifelong learning.</p></div>
          <div><CalendarDays /><h3>Activities</h3><p>Making every school experience memorable.</p></div>
        </div>
      </section>
    </main>
  )
}

export default Home