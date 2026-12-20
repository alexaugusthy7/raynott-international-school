
function ParentCorner() {
  const sections = [
    {
      icon: '📅',
      title: 'Academic Calendar',
      description: 'Stay informed about important school dates, holidays and academic activities.'
    },
    {
      icon: '📢',
      title: 'School Announcements',
      description: 'Find important announcements, circulars and updates from the school.'
    },
    {
      icon: '📊',
      title: 'Student Progress',
      description: 'Stay connected with your child’s academic progress and learning journey.'
    },
    {
      icon: '💰',
      title: 'Fee Information',
      description: 'Get information about school fees and payment-related enquiries.'
    },
    {
      icon: '🤝',
      title: 'Parent-Teacher Interaction',
      description: 'Connect with teachers to discuss your child’s development and progress.'
    },
    {
      icon: '❓',
      title: 'Frequently Asked Questions',
      description: 'Find answers to common questions about school activities and procedures.'
    }
  ]

  return (
    <main>
      <section className="simple-hero">
        <span>RAYNOTT INTERNATIONAL SCHOOL</span>
        <h1>Parent Corner</h1>
        <p>A strong partnership between parents and school builds brighter futures.</p>
      </section>

      <section className="corner-container">
        <div className="corner-heading">
          <span>PARTNERS IN EDUCATION</span>
          <h2>Welcome to the Parent Corner</h2>
          <p>
            We believe that parents play an important role in every
            child's educational journey. Stay connected with us.
          </p>
        </div>

        <div className="corner-grid">
          {sections.map((item, index) => (
            <div className="corner-card" key={index}>
              <div className="corner-icon">{item.icon}</div>
              <h3>{item.title}</h3>
              <p>{item.description}</p>
            </div>
          ))}
        </div>
      </section>
    </main>
  )
}

export default ParentCorner
