import express from 'express'
import Contact from '../models/Contact.js'

const router = express.Router()

router.post('/', async (req, res) => {
  try {
    const contact = await Contact.create(req.body)

    res.status(201).json({
      success: true,
      message: 'Your enquiry has been submitted successfully!',
      contact
    })
  } catch (error) {
    res.status(400).json({
      success: false,
      message: error.message
    })
  }
})

export default router