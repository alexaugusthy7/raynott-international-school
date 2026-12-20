
import { Link } from 'react-router-dom'

function About() {
  return (
    <div className="simple-page">
      <section className="simple-hero">
        <span>GET TO KNOW US</span>
        <h1>About Our School</h1>
        <p>Inspiring Young Minds. Building Global Leaders.</p>
      </section>

      <section className="simple-content">
        <div>
          <h2>Welcome to Raynott International School</h2>
          <p>
            Raynott International School is committed to providing
            meaningful education in a supportive and inspiring
            learning environment. We encourage students to develop
            knowledge, confidence, creativity and leadership skills.
          </p>
          <p>
            Our goal is to prepare every child for a successful
            future through academic excellence and holistic development.
          </p>
        </div>

        <div className="about-boxes">
          <div>
            <h3>Our Vision</h3>
            <p>
              To create an inspiring educational environment that
              develops confident, responsible and lifelong learners.
            </p>
          </div>

          <div>
            <h3>Our Mission</h3>
            <p>
              To provide quality education through innovation,
              academic excellence, character building and activities.
            </p>
          </div>
        </div>
      </section>

      <section className="about-values">
        <h2>Our Core Values</h2>
        <p>Excellence · Integrity · Creativity · Respect · Leadership</p>
        <Link to="/admissions">Explore Admissions →</Link>
      </section>
    </div>
  )
}

export default About
