
import { Link } from 'react-router-dom'

function Careers() {
  const opportunities = [
    {
      icon: '👩‍🏫',
      title: 'Teaching Opportunities',
      description: 'Join our academic team and inspire students through meaningful learning experiences.'
    },
    {
      icon: '💻',
      title: 'Administrative Roles',
      description: 'Contribute to the smooth functioning and development of our school.'
    },
    {
      icon: '🌟',
      title: 'Support Staff',
      description: 'Become part of a team dedicated to creating a positive learning environment.'
    }
  ]

  return (
    <main>
      <section className="simple-hero">
        <span>RAYNOTT INTERNATIONAL SCHOOL</span>
        <h1>Careers</h1>
        <p>Be part of a team that inspires the next generation.</p>
      </section>

      <section className="careers-container">
        <div className="careers-intro">
          <span>GROW WITH US</span>
          <h2>Build Your Career at Raynott</h2>
          <p>
            We welcome passionate and dedicated individuals who
            believe in the power of education and want to make a
            positive difference in students' lives.
          </p>
        </div>

        <div className="careers-grid">
          {opportunities.map((item, index) => (
            <div className="careers-card" key={index}>
              <div>{item.icon}</div>
              <h3>{item.title}</h3>
              <p>{item.description}</p>
            </div>
          ))}
        </div>

        <div className="careers-cta">
          <h2>Interested in Joining Our Team?</h2>
          <p>Contact us to enquire about career opportunities.</p>
          <Link to="/contact">Contact Us</Link>
        </div>
      </section>
    </main>
  )
}

export default Careers
