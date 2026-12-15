import mongoose from 'mongoose';

const portfolioSchema = new mongoose.Schema(
  {
    fullName: {
      type: String,
      required: [true, 'Full name is required'],
      trim: true,
      maxlength: 100,
    },
    title: {
      type: String,
      required: [true, 'Professional title is required'],
      trim: true,
      maxlength: 120,
    },
    typingTitles: {
      type: [String],
      default: ['Full-Stack Developer', 'UI/UX Designer', 'Cloud Architect'],
    },
    tagline: {
      type: String,
      trim: true,
      maxlength: 300,
    },
    shortBio: {
      type: String,
      required: [true, 'Short bio is required'],
      trim: true,
      maxlength: 600,
    },
    aboutBio: {
      type: String,
      required: [true, 'About bio is required'],
      trim: true,
      maxlength: 3000,
    },
    careerObjective: {
      type: String,
      trim: true,
      maxlength: 1000,
    },
    interests: {
      type: [String],
      default: [],
    },
    email: {
      type: String,
      required: [true, 'Contact email is required'],
      trim: true,
    },
    phone: {
      type: String,
      trim: true,
      default: '',
    },
    location: {
      type: String,
      trim: true,
      default: '',
    },
    availabilityText: {
      type: String,
      trim: true,
      default: 'Available for Full-Time & Freelance Opportunities',
    },
    profileImage: {
      type: String,
      trim: true,
      default: '',
    },
    resumeUrl: {
      type: String,
      trim: true,
      default: '',
    },
    stats: {
      yearsExperience: { type: Number, default: 3 },
      projectsCompleted: { type: Number, default: 24 },
      certificationsCount: { type: Number, default: 6 },
      technologiesMastered: { type: Number, default: 18 },
    },
    socials: {
      github: { type: String, trim: true, default: '' },
      linkedin: { type: String, trim: true, default: '' },
      twitter: { type: String, trim: true, default: '' },
      website: { type: String, trim: true, default: '' },
      youtube: { type: String, trim: true, default: '' },
      instagram: { type: String, trim: true, default: '' },
    },
    seo: {
      metaTitle: { type: String, trim: true, default: '' },
      metaDescription: { type: String, trim: true, default: '' },
    },
  },
  { timestamps: true }
);

export default mongoose.model('Portfolio', portfolioSchema);
