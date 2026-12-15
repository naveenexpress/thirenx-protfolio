import mongoose from 'mongoose';

const educationSchema = new mongoose.Schema(
  {
    institution: {
      type: String,
      required: [true, 'Institution name is required'],
      trim: true,
      maxlength: 150,
    },
    degree: {
      type: String,
      required: [true, 'Degree is required'],
      trim: true,
      maxlength: 150,
    },
    department: {
      type: String,
      required: [true, 'Department / Field of study is required'],
      trim: true,
      maxlength: 150,
    },
    startYear: {
      type: String,
      required: [true, 'Start year is required'],
      trim: true,
    },
    endYear: {
      type: String,
      required: [true, 'End year is required'],
      trim: true,
    },
    grade: {
      type: String,
      trim: true,
      default: '',
    },
    location: {
      type: String,
      trim: true,
      default: '',
    },
    description: {
      type: String,
      trim: true,
      maxlength: 1000,
      default: '',
    },
    highlights: {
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

export default mongoose.model('Education', educationSchema);
