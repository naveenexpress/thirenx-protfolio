import mongoose from 'mongoose';

const experienceSchema = new mongoose.Schema(
  {
    role: {
      type: String,
      required: [true, 'Role / Position is required'],
      trim: true,
      maxlength: 120,
    },
    company: {
      type: String,
      required: [true, 'Company / Organization is required'],
      trim: true,
      maxlength: 120,
    },
    employmentType: {
      type: String,
      enum: ['Full-Time', 'Internship', 'Part-Time', 'Freelance', 'Contract'],
      default: 'Full-Time',
    },
    location: {
      type: String,
      trim: true,
      default: '',
    },
    startDate: {
      type: String,
      required: [true, 'Start date is required'],
      trim: true,
    },
    endDate: {
      type: String,
      trim: true,
      default: 'Present',
    },
    current: {
      type: Boolean,
      default: false,
    },
    description: {
      type: String,
      trim: true,
      maxlength: 1000,
      default: '',
    },
    responsibilities: {
      type: [String],
      default: [],
    },
    technologies: {
      type: [String],
      default: [],
    },
    order: {
      type: Number,
      default: 0,
    },
  },
  { timestamps: true }
);

export default mongoose.model('Experience', experienceSchema);
