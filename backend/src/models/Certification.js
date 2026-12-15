import mongoose from 'mongoose';

const certificationSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: [true, 'Certification title is required'],
      trim: true,
      maxlength: 150,
    },
    organization: {
      type: String,
      required: [true, 'Issuing organization is required'],
      trim: true,
      maxlength: 150,
    },
    issueDate: {
      type: String,
      required: [true, 'Completion date is required'],
      trim: true,
    },
    credentialId: {
      type: String,
      trim: true,
      default: '',
    },
    credentialUrl: {
      type: String,
      trim: true,
      default: '',
    },
    certificateImage: {
      type: String,
      trim: true,
      default: '',
    },
    description: {
      type: String,
      required: [true, 'Achievement description is required'],
      trim: true,
      maxlength: 1000,
    },
    skills: {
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

export default mongoose.model('Certification', certificationSchema);
