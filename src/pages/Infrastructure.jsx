
import {
  BookOpen,
  FlaskConical,
  Monitor,
  Trophy,
  Bus,
  Utensils
} from 'lucide-react'

function Infrastructure() {
  const facilities = [
    {
      icon: BookOpen,
      title: 'Modern Classrooms',
      desc: 'Comfortable and well-equipped classrooms that support effective learning.'
    },
    {
      icon: FlaskConical,
      title: 'Science Laboratories',
      desc: 'Practical learning spaces that encourage exploration and discovery.'
    },
    {
      icon: Monitor,
      title: 'Smart Learning',
      desc: 'Technology-enabled education for an interactive learning experience.'
    },
    {
      icon: Trophy,
      title: 'Sports Facilities',
      desc: 'Opportunities for physical fitness, teamwork and sportsmanship.'
    },
    {
      icon: Bus,
      title: 'Transport',
      desc: 'Convenient transportation facilities for students.'
    },
    {
      icon: Utensils,
      title: 'Dining Facilities',
      desc: 'A welcoming space for students during their school day.'
    }
  ]

  return (
    <div className="simple-page">
      <section className="simple-hero">
        <span>OUR CAMPUS</span>
        <h1>Infrastructure & Facilities</h1>
        <p>Creating Spaces That Inspire Learning.</p>
      </section>

      <section className="simple-content">
        <h2>A Campus Designed for Excellence</h2>
        <p>
          Our school environment aims to provide students with
          comfortable learning spaces, modern educational resources
          and opportunities for overall development.
        </p>

        <div className="facility-grid">
          {facilities.map((facility, index) => {
            const Icon = facility.icon

            return (
              <div className="facility-card" key={index}>
                <Icon size={32} />
                <h3>{facility.title}</h3>
                <p>{facility.desc}</p>
              </div>
            )
          })}
        </div>
      </section>

      <section className="about-values">
        <h2>Learning in an Inspiring Environment</h2>
        <p>
          Supporting academic growth, creativity, confidence
          and student well-being.
        </p>
      </section>
    </div>
  )
}

export default Infrastructure
