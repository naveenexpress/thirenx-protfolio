import { ApiError } from '../utils/ApiError.js';
import { asyncHandler } from '../utils/asyncHandler.js';

/**
 * Generates standard REST CRUD handlers for a Mongoose model.
 */
export const createCrudHandlers = (Model, resourceName, defaultSort = { order: 1, createdAt: -1 }) => ({
  getAll: asyncHandler(async (req, res) => {
    const filter = {};
    if (req.query.category && req.query.category !== 'All') {
      filter.category = req.query.category;
    }
    if (req.query.featured === 'true') {
      filter.featured = true;
    }
    if (req.query.search) {
      const regex = new RegExp(req.query.search.trim().replace(/[.*+?^${}()|[\]\\]/g, '\\$&'), 'i');
      filter.$or = [{ title: regex }, { description: regex }, { technologies: regex }];
    }

    const items = await Model.find(filter).sort(defaultSort);
    res.status(200).json({
      success: true,
      count: items.length,
      data: items,
    });
  }),

  getOne: asyncHandler(async (req, res) => {
    const item = await Model.findById(req.params.id);
    if (!item) {
      throw new ApiError(404, `${resourceName} not found`);
    }
    res.status(200).json({
      success: true,
      data: item,
    });
  }),

  create: asyncHandler(async (req, res) => {
    const created = await Model.create(req.body);
    res.status(201).json({
      success: true,
      message: `${resourceName} created successfully`,
      data: created,
    });
  }),

  update: asyncHandler(async (req, res) => {
    const updated = await Model.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
      runValidators: true,
    });
    if (!updated) {
      throw new ApiError(404, `${resourceName} not found`);
    }
    res.status(200).json({
      success: true,
      message: `${resourceName} updated successfully`,
      data: updated,
    });
  }),

  remove: asyncHandler(async (req, res) => {
    const deleted = await Model.findByIdAndDelete(req.params.id);
    if (!deleted) {
      throw new ApiError(404, `${resourceName} not found`);
    }
    res.status(200).json({
      success: true,
      message: `${resourceName} deleted successfully`,
      data: { id: deleted._id },
    });
  }),
});
