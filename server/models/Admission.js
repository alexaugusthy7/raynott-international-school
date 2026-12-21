import mongoose from 'mongoose'

const admissionSchema = new mongoose.Schema({
  studentName: {
    type: String,
    required: true
  },
  dob: {
    type: Date,
    required: true
  },
  gender: {
    type: String,
    required: true
  },
  classApplying: {
    type: String,
    required: true
  },
  parentName: {
    type: String,
    required: true
  },
  email: {
    type: String,
    required: true
  },
  phone: {
    type: String,
    required: true
  },
  address: {
    type: String,
    required: true
  }
}, {
  timestamps: true
})

const Admission = mongoose.model('Admission', admissionSchema)

export default Admission