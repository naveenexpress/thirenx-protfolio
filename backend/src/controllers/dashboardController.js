import Project from '../models/Project.js';
import Skill from '../models/Skill.js';
import Education from '../models/Education.js';
import Certification from '../models/Certification.js';
import Experience from '../models/Experience.js';
import ContactMessage from '../models/ContactMessage.js';
import { asyncHandler } from '../utils/asyncHandler.js';

export const getDashboardStats = asyncHandler(async (_req, res) => {
  const [
    projectsCount,
    skillsCount,
    educationCount,
    certificationsCount,
    experienceCount,
    messagesCount,
    unreadMessagesCount,
    recentMessages,
    recentProjects,
  ] = await Promise.all([
    Project.countDocuments(),
    Skill.countDocuments(),
    Education.countDocuments(),
    Certification.countDocuments(),
    Experience.countDocuments(),
    ContactMessage.countDocuments(),
    ContactMessage.countDocuments({ status: 'unread' }),
    ContactMessage.find().sort({ createdAt: -1 }).limit(5),
    Project.find().sort({ createdAt: -1 }).limit(4),
  ]);

  res.status(200).json({
    success: true,
    data: {
      counts: {
        projects: projectsCount,
        skills: skillsCount,
        education: educationCount,
        certifications: certificationsCount,
        experience: experienceCount,
        messages: messagesCount,
        unreadMessages: unreadMessagesCount,
      },
      recentMessages,
      recentProjects,
    },
  });
});
