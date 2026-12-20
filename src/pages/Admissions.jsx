
import { useState } from 'react'
import {
  ArrowRight,
  CheckCircle,
  FileText,
  GraduationCap,
  CalendarDays,
  Users,
  ClipboardList,
  Send
} from 'lucide-react'
import API from '../services/api'

function Admissions() {
  const [formData, setFormData] = useState({
    studentName: '',
    dob: '',
    gender: '',
    classApplying: '',
    parentName: '',
    email: '',
    phone: '',
    address: ''
  })

  const [submitted, setSubmitted] = useState(false)

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    })
  }

  const handleSubmit = async (e) => {
    e.preventDefault()

    try {
      const response = await API.post('/admissions', formData)

      setSubmitted(true)
      alert(response.data.message)

      setFormData({
        studentName: '',
        dob: '',
        gender: '',
        classApplying: '',
        parentName: '',
        email: '',
        phone: '',
        address: ''
      })
    } catch (error) {
      console.error('Admission submission error:', error)

      alert(
        error.response?.data?.message ||
        'Something went wrong. Please try again.'
      )
    }
  }

  const admissionSteps = [
    {
      number: '01',
      title: 'Submit Enquiry',
      description: 'Fill out the online admission enquiry form with the student and parent details.'
    },
    {
      number: '02',
      title: 'Campus Visit',
      description: 'Visit our campus to explore the facilities and interact with our admission team.'
    },
    {
      number: '03',
      title: 'Document Submission',
      description: 'Submit the necessary documents for the admission process.'
    },
    {
      number: '04',
      title: 'Admission Confirmation',
      description: 'Complete the admission formalities and receive confirmation from the school.'
    }
  ]

  const documents = [
    'Student Birth Certificate',
    'Previous School Transfer Certificate (if applicable)',
    'Previous Academic Records (if applicable)',
    'Passport Size Photographs',
    'Parent / Guardian ID Proof',
    'Address Proof'
  ]

  return (
    <div className="admissions-page">


      <section className="admissions-hero">
        <div className="admissions-hero-overlay">
          <div className="admissions-hero-content">
            <span className="admissions-tag">YOUR CHILD'S FUTURE STARTS HERE</span>
            <h1>Admissions Open</h1>
            <p>
              Begin an inspiring educational journey where curiosity,
              creativity and confidence grow together.
            </p>
            <a href="#admission-form" className="admissions-btn">
              Apply for Admission <ArrowRight size={18} />
            </a>
          </div>
        </div>
      </section>


      <section className="admissions-intro section-padding">
        <div className="admissions-intro-text">
          <span className="section-subtitle">JOIN OUR SCHOOL COMMUNITY</span>
          <h2>A Bright Future Begins With The Right Education</h2>
          <p>
            At Raynott International School, we believe every child
            deserves an environment that encourages learning,
            creativity and personal growth.
          </p>
          <p>
            Our admission process is designed to be simple,
            transparent and welcoming for every family.
          </p>
          <a href="#admission-process" className="text-link">
            Explore Admission Process <ArrowRight size={17} />
          </a>
        </div>

        <div className="admissions-intro-image">
          <img
            src="https://images.unsplash.com/photo-1509062522246-3755977927d7?auto=format&fit=crop&w=900&q=85"
            alt="Students learning in a classroom"
          />
          <div className="admissions-image-badge">
            <GraduationCap size={32} />
            <span>Learn. Grow. Shine.</span>
          </div>
        </div>
      </section>


      <section className="admission-benefits">
        <div className="benefit-card">
          <GraduationCap size={32} />
          <h3>Quality Education</h3>
          <p>Encouraging academic excellence and lifelong learning.</p>
        </div>

        <div className="benefit-card">
          <Users size={32} />
          <h3>Individual Attention</h3>
          <p>Supporting every child's unique strengths and abilities.</p>
        </div>

        <div className="benefit-card">
          <CalendarDays size={32} />
          <h3>Holistic Development</h3>
          <p>Learning beyond classrooms through activities and experiences.</p>
        </div>
      </section>


      <section className="admission-process section-padding" id="admission-process">
        <div className="section-heading">
          <span className="section-subtitle">HOW TO JOIN US</span>
          <h2>Admission Process</h2>
          <p>Four simple steps towards your child's brighter future.</p>
        </div>

        <div className="admission-steps">
          {admissionSteps.map((step) => (
            <div className="admission-step" key={step.number}>
              <span className="step-number">{step.number}</span>
              <h3>{step.title}</h3>
              <p>{step.description}</p>
            </div>
          ))}
        </div>
      </section>


      <section className="eligibility-section">
        <div className="eligibility-content">
          <span className="section-subtitle">ADMISSION INFORMATION</span>
          <h2>Eligibility & Classes</h2>
          <p>
            Admissions are subject to class availability and the
            school's admission requirements. Contact our admission
            team for age criteria and class-specific information.
          </p>

          <div className="class-list">
            {[
              'Pre-Primary',
              'Primary School',
              'Middle School',
              'Secondary School',
              'Senior Secondary'
            ].map((item) => (
              <div className="class-item" key={item}>
                <CheckCircle size={18} />
                {item}
              </div>
            ))}
          </div>
        </div>

        <div className="eligibility-image">
          <img
            src="https://images.unsplash.com/photo-1427504494785-3a9ca7044f45?auto=format&fit=crop&w=900&q=85"
            alt="Students studying together"
          />
        </div>
      </section>


      <section className="documents-section section-padding">
        <div className="section-heading">
          <span className="section-subtitle">BE PREPARED</span>
          <h2>Documents Required</h2>
          <p>Please keep the following documents ready during admission.</p>
        </div>

        <div className="documents-grid">
          {documents.map((document, index) => (
            <div className="document-item" key={index}>
              <FileText size={23} />
              <span>{document}</span>
            </div>
          ))}
        </div>

        <p className="document-note">
          * Additional documents may be requested depending on the
          class and admission requirements.
        </p>
      </section>


      <section className="admission-form-section" id="admission-form">
        <div className="admission-form-wrapper">

          <div className="form-intro">
            <span className="section-subtitle">TAKE THE FIRST STEP</span>
            <h2>Online Admission Enquiry</h2>
            <p>
              Interested in joining Raynott International School?
              Fill in the form and our admission team can get in touch.
            </p>

            <div className="form-info">
              <ClipboardList size={30} />
              <div>
                <h4>Simple Enquiry Process</h4>
                <p>Share your details to begin your admission enquiry.</p>
              </div>
            </div>
          </div>

          <form className="admission-form" onSubmit={handleSubmit}>
            <h3>Student Information</h3>

            {submitted && (
              <div className="success-message">
                Admission enquiry submitted successfully!
              </div>
            )}
            <div className="form-grid">
              <div className="form-group">
                <label>Student Full Name *</label>
                <input
                  type="text"
                  name="studentName"
                  placeholder="Enter student's name"
                  value={formData.studentName}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="form-group">
                <label>Date of Birth *</label>
                <input
                  type="date"
                  name="dob"
                  value={formData.dob}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="form-group">
                <label>Gender *</label>
                <select
                  name="gender"
                  value={formData.gender}
                  onChange={handleChange}
                  required
                >
                  <option value="">Select Gender</option>
                  <option value="Male">Male</option>
                  <option value="Female">Female</option>
                  <option value="Other">Other</option>
                </select>
              </div>

              <div className="form-group">
                <label>Class Applying For *</label>
                <select
                  name="classApplying"
                  value={formData.classApplying}
                  onChange={handleChange}
                  required
                >
                  <option value="">Select Class</option>
                  <option>Pre-Primary</option>
                  <option>Class 1</option>
                  <option>Class 2</option>
                  <option>Class 3</option>
                  <option>Class 4</option>
                  <option>Class 5</option>
                  <option>Class 6</option>
                  <option>Class 7</option>
                  <option>Class 8</option>
                  <option>Class 9</option>
                  <option>Class 10</option>
                  <option>Class 11</option>
                  <option>Class 12</option>
                </select>
              </div>
            </div>

            <h3 className="parent-info-heading">Parent / Guardian Information</h3>

            <div className="form-grid">
              <div className="form-group">
                <label>Parent / Guardian Name *</label>
                <input
                  type="text"
                  name="parentName"
                  placeholder="Enter parent name"
                  value={formData.parentName}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="form-group">
                <label>Email Address *</label>
                <input
                  type="email"
                  name="email"
                  placeholder="Enter email address"
                  value={formData.email}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="form-group">
                <label>Phone Number *</label>
                <input
                  type="tel"
                  name="phone"
                  placeholder="Enter phone number"
                  pattern="[0-9]{10}"
                  maxLength="10"
                  value={formData.phone}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="form-group">
                <label>Residential Address *</label>
                <textarea
                  name="address"
                  placeholder="Enter residential address"
                  rows="3"
                  value={formData.address}
                  onChange={handleChange}
                  required
                />
              </div>
            </div>

            <button type="submit" className="submit-admission-btn">
              Submit Enquiry <Send size={17} />
            </button>

            <p className="form-disclaimer">
              By submitting this form, you are expressing interest
              in admission. This does not confirm enrolment.
            </p>
          </form>

        </div>
      </section>


      <section className="admission-cta">
        <h2>Give Your Child The Opportunity To Shine</h2>
        <p>We look forward to welcoming your family to our school community.</p>
        <a href="#admission-form">
          Start Your Enquiry <ArrowRight size={18} />
        </a>
      </section>

    </div>
  )
}

export default Admissions
