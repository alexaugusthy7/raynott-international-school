
function Academics() {
  const programmes = [
    {
      title: 'Pre-Primary',
      desc: 'Learning through play, creativity and discovery.'
    },
    {
      title: 'Primary School',
      desc: 'Building strong foundations in essential subjects.'
    },
    {
      title: 'Middle School',
      desc: 'Developing knowledge, confidence and critical thinking.'
    },
    {
      title: 'Secondary School',
      desc: 'Preparing students for academic success and future challenges.'
    },
    {
      title: 'Senior Secondary',
      desc: 'Advanced learning and preparation for higher education.'
    }
  ]

  return (
    <div className="simple-page">
      <section className="simple-hero">
        <span>LEARNING FOR THE FUTURE</span>
        <h1>Academics</h1>
        <p>Building Knowledge. Inspiring Excellence.</p>
      </section>

      <section className="simple-content">
        <h2>Our Academic Programmes</h2>
        <p>
          We provide a supportive learning environment that encourages
          academic excellence, creativity and individual development
          at every stage of education.
        </p>

        <div className="academic-grid">
          {programmes.map((programme, index) => (
            <div className="academic-card" key={index}>
              <span>0{index + 1}</span>
              <h3>{programme.title}</h3>
              <p>{programme.desc}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="about-values">
        <h2>Learning Beyond Classrooms</h2>
        <p>
          We encourage practical learning, projects, technology,
          sports and extracurricular activities for holistic development.
        </p>
      </section>
    </div>
  )
}

export default Academics
