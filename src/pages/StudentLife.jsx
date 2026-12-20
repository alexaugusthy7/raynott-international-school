
import {
  Music,
  Trophy,
  Palette,
  Users,
  CalendarDays,
  Lightbulb
} from 'lucide-react'

function StudentLife() {
  const activities = [
    {
      icon: Trophy,
      title: 'Sports & Games',
      desc: 'Encouraging fitness, teamwork and sportsmanship through various games.'
    },
    {
      icon: Music,
      title: 'Music & Dance',
      desc: 'Discovering creativity through music, dance and performing arts.'
    },
    {
      icon: Palette,
      title: 'Arts & Creativity',
      desc: 'Providing opportunities for imagination and artistic expression.'
    },
    {
      icon: Users,
      title: 'Clubs & Communities',
      desc: 'Building friendships, communication and leadership skills.'
    },
    {
      icon: CalendarDays,
      title: 'Events & Celebrations',
      desc: 'Creating memorable experiences through school celebrations and events.'
    },
    {
      icon: Lightbulb,
      title: 'Innovation & Projects',
      desc: 'Encouraging curiosity, teamwork and creative problem-solving.'
    }
  ]

  return (
    <div className="simple-page">
      <section className="simple-hero">
        <span>BEYOND THE CLASSROOM</span>
        <h1>Student Life & Activities</h1>
        <p>Explore. Participate. Discover Your Potential.</p>
      </section>

      <section className="simple-content">
        <h2>A Vibrant School Experience</h2>
        <p>
          At Raynott International School, learning goes beyond
          textbooks. Students are encouraged to participate in
          activities that develop confidence, creativity,
          teamwork and leadership.
        </p>

        <div className="facility-grid">
          {activities.map((activity, index) => {
            const Icon = activity.icon

            return (
              <div className="facility-card" key={index}>
                <Icon size={32} />
                <h3>{activity.title}</h3>
                <p>{activity.desc}</p>
              </div>
            )
          })}
        </div>
      </section>

      <section className="about-values">
        <h2>Every Student Has the Opportunity to Shine</h2>
        <p>
          Building memories, discovering talents and creating
          lifelong friendships.
        </p>
      </section>
    </div>
  )
}

export default StudentLife
