
function Activities() {
  const activities = [
    {
      icon: '🎉',
      title: 'Annual Day',
      description: 'Celebrating student talents through cultural performances, music and dance.'
    },
    {
      icon: '🏅',
      title: 'Sports Day',
      description: 'Encouraging teamwork, fitness and sportsmanship through exciting competitions.'
    },
    {
      icon: '🎨',
      title: 'Arts & Cultural Events',
      description: 'Providing opportunities for students to express their creativity and imagination.'
    },
    {
      icon: '🔬',
      title: 'Science Exhibition',
      description: 'Showcasing innovation, experiments and creative scientific projects.'
    },
    {
      icon: '🌍',
      title: 'Environmental Activities',
      description: 'Building awareness about nature, sustainability and environmental responsibility.'
    },
    {
      icon: '🎭',
      title: 'Celebrations & Festivals',
      description: 'Bringing students together through cultural celebrations and special occasions.'
    }
  ]

  return (
    <main>
      <section className="simple-hero">
        <span>RAYNOTT INTERNATIONAL SCHOOL</span>
        <h1>Activities & Events</h1>
        <p>Learning, celebrating and growing beyond the classroom.</p>
      </section>

      <section className="activities-container">
        <div className="activities-heading">
          <span>EXPERIENCES THAT INSPIRE</span>
          <h2>Explore Our Activities</h2>
          <p>
            We encourage students to discover their interests,
            develop their talents and create lasting memories.
          </p>
        </div>

        <div className="activities-grid">
          {activities.map((item, index) => (
            <div className="activities-card" key={index}>
              <div className="activities-icon">{item.icon}</div>
              <h3>{item.title}</h3>
              <p>{item.description}</p>
            </div>
          ))}
        </div>
      </section>
    </main>
  )
}

export default Activities
