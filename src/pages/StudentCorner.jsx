
function StudentCorner() {
  const sections = [
    {
      icon: '📚',
      title: 'Learning Resources',
      description: 'Access useful learning materials and resources to support your studies.'
    },
    {
      icon: '📝',
      title: 'Homework & Assignments',
      description: 'Stay organised with homework, classroom tasks and academic activities.'
    },
    {
      icon: '📅',
      title: 'Exam Schedule',
      description: 'Keep track of examination dates and important academic schedules.'
    },
    {
      icon: '🏆',
      title: 'Achievements',
      description: 'Celebrate student accomplishments, talents and milestones.'
    },
    {
      icon: '🎨',
      title: 'Clubs & Activities',
      description: 'Explore opportunities to participate in creative and extracurricular activities.'
    },
    {
      icon: '💡',
      title: 'Student Opportunities',
      description: 'Discover opportunities to develop leadership, teamwork and new skills.'
    }
  ]

  return (
    <main>
      <section className="simple-hero">
        <span>RAYNOTT INTERNATIONAL SCHOOL</span>
        <h1>Student Corner</h1>
        <p>Your space to learn, explore, create and achieve.</p>
      </section>

      <section className="corner-container">
        <div className="corner-heading">
          <span>YOUR LEARNING SPACE</span>
          <h2>Welcome, Students!</h2>
          <p>
            Explore learning resources, academic information and
            opportunities to make your school journey meaningful.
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

export default StudentCorner
