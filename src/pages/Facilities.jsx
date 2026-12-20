
function Facilities() {
  const facilities = [
    {
      icon: '📚',
      title: 'Library',
      description: 'A welcoming reading space that encourages knowledge, imagination and independent learning.'
    },
    {
      icon: '🔬',
      title: 'Science Laboratories',
      description: 'Practical learning environments where students can explore scientific concepts.'
    },
    {
      icon: '💻',
      title: 'Computer Lab',
      description: 'Technology-supported learning that develops digital skills and computer knowledge.'
    },
    {
      icon: '⚽',
      title: 'Sports Facilities',
      description: 'Opportunities to develop fitness, teamwork and sportsmanship through physical activities.'
    },
    {
      icon: '🎨',
      title: 'Creative Learning Spaces',
      description: 'Spaces that encourage art, creativity, innovation and self-expression.'
    },
    {
      icon: '🚌',
      title: 'Transportation',
      description: 'School transportation information and support for students and parents.'
    }
  ]

  return (
    <main>
      <section className="simple-hero">
        <span>RAYNOTT INTERNATIONAL SCHOOL</span>
        <h1>Our Facilities</h1>
        <p>Creating an environment where every student can learn and grow.</p>
      </section>

      <section className="facilities-container">
        <div className="facilities-heading">
          <span>LEARNING ENVIRONMENT</span>
          <h2>Facilities That Support Excellence</h2>
          <p>
            Explore the learning spaces and resources designed
            to support students' academic and personal development.
          </p>
        </div>

        <div className="facilities-grid">
          {facilities.map((item, index) => (
            <div className="facilities-card" key={index}>
              <div className="facilities-icon">{item.icon}</div>
              <h3>{item.title}</h3>
              <p>{item.description}</p>
            </div>
          ))}
        </div>
      </section>
    </main>
  )
}

export default Facilities
