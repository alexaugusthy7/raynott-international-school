
import express from 'express'
import Admission from '../models/Admission.js'
import Contact from '../models/Contact.js'
import protect from '../middleware/authMiddleware.js'

const router = express.Router()
router.use(protect)

router.get('/admissions', async (req, res) => {
  try {
    const admissions = await Admission.find().sort({ createdAt: -1 })

    res.status(200).json({
      success: true,
      count: admissions.length,
      admissions
    })
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    })
  }
})

// Get all contact enquiries
router.get('/contacts', async (req, res) => {
  try {
    const contacts = await Contact.find().sort({ createdAt: -1 })

    res.status(200).json({
      success: true,
      count: contacts.length,
      contacts
    })
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    })
  }
})

// Delete an admission enquiry
router.delete('/admissions/:id', async (req, res) => {
  try {
    const admission = await Admission.findByIdAndDelete(req.params.id)

    if (!admission) {
      return res.status(404).json({ message: 'Admission not found' })
    }

    res.json({ success: true, message: 'Admission deleted successfully' })
  } catch (error) {
    res.status(500).json({ success: false, message: error.message })
  }
})

// Delete a contact enquiry
router.delete('/contacts/:id', async (req, res) => {
  try {
    const contact = await Contact.findByIdAndDelete(req.params.id)

    if (!contact) {
      return res.status(404).json({ message: 'Contact enquiry not found' })
    }

    res.json({ success: true, message: 'Contact enquiry deleted successfully' })
  } catch (error) {
    res.status(500).json({ success: false, message: error.message })
  }
})

export default router
