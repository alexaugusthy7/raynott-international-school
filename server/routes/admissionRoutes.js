import express from 'express'
import Admission from '../models/Admission.js'

const router = express.Router()

router.post('/', async (req, res) => {
  try {
    const admission = await Admission.create(req.body)

    res.status(201).json({
      success: true,
      message: 'Admission enquiry submitted successfully!',
      admission
    })
  } catch (error) {
    res.status(400).json({
      success: false,
      message: error.message
    })
  }
})

export default router