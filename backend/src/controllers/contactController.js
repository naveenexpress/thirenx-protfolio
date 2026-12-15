import ContactMessage from '../models/ContactMessage.js';
import { ApiError } from '../utils/ApiError.js';
import { asyncHandler } from '../utils/asyncHandler.js';

export const submitContactMessage = asyncHandler(async (req, res) => {
  const { name, email, subject, message } = req.body;

  const created = await ContactMessage.create({
    name,
    email,
    subject,
    message,
  });

  res.status(201).json({
    success: true,
    message: 'Thank you for reaching out! Your message has been received.',
    data: {
      id: created._id,
      createdAt: created.createdAt,
    },
  });
});

export const getContactMessages = asyncHandler(async (req, res) => {
  const filter = {};
  if (req.query.status && ['unread', 'read', 'replied'].includes(req.query.status)) {
    filter.status = req.query.status;
  }

  const messages = await ContactMessage.find(filter).sort({ createdAt: -1 });
  res.status(200).json({
    success: true,
    count: messages.length,
    data: messages,
  });
});

export const updateContactMessageStatus = asyncHandler(async (req, res) => {
  const { status } = req.body;
  const updated = await ContactMessage.findByIdAndUpdate(
    req.params.id,
    { status },
    { new: true, runValidators: true }
  );
  if (!updated) {
    throw new ApiError(404, 'Contact message not found');
  }

  res.status(200).json({
    success: true,
    message: 'Message status updated',
    data: updated,
  });
});

export const deleteContactMessage = asyncHandler(async (req, res) => {
  const deleted = await ContactMessage.findByIdAndDelete(req.params.id);
  if (!deleted) {
    throw new ApiError(404, 'Contact message not found');
  }

  res.status(200).json({
    success: true,
    message: 'Message deleted successfully',
    data: { id: deleted._id },
  });
});
