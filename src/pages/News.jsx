function News() {
  const newsItems = [
    {
      category: 'Admissions',
      title: 'Admissions Open',
      description: 'Discover admission opportunities and begin your child’s learning journey with us.',
      icon: '📢'
    },
    {
      category: 'Events',
      title: 'Annual Day Celebrations',
      description: 'A celebration of student talent, creativity and achievements.',
      icon: '🎭'
    },
    {
      category: 'Academics',
      title: 'Learning Beyond Classrooms',
      description: 'Explore engaging learning experiences through projects and activities.',
      icon: '📚'
    },
    {
      category: 'Achievements',
      title: 'Celebrating Student Success',
      description: 'Recognising the efforts and accomplishments of our young learners.',
      icon: '🏆'
    },
    {
      category: 'Activities',
      title: 'Sports and Cultural Activities',
      description: 'Encouraging students to discover their interests and develop new skills.',
      icon: '⚽'
    },
    {
      category: 'Announcements',
      title: 'School Community Updates',
      description: 'Stay connected with important announcements and school activities.',
      icon: '🏫'
    }
  ]

  return (
    <main>
      <section className="simple-hero">
        <span>RAYNOTT INTERNATIONAL SCHOOL</span>
        <h1>News & Updates</h1>
        <p>Stay connected with everything happening at Raynott.</p>
      </section>

      <section className="news-container">
        <div className="news-heading">
          <span>STAY INFORMED</span>
          <h2>Latest News & Announcements</h2>
          <p>Discover updates, celebrations and achievements from our school community.</p>
        </div>

        <div className="news-grid">
          {newsItems.map((item, index) => (
            <article className="news-card" key={index}>
              <div className="news-icon">{item.icon}</div>
              <span className="news-category">{item.category}</span>
              <h3>{item.title}</h3>
              <p>{item.description}</p>
              <a href="/contact">Enquire Now →</a>
            </article>
          ))}
        </div>
      </section>
    </main>
  )
}

export default News