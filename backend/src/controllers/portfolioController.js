import Portfolio from '../models/Portfolio.js';
import { samplePortfolio } from '../seed/ensureSeeded.js';
import { asyncHandler } from '../utils/asyncHandler.js';

export const getPortfolio = asyncHandler(async (_req, res) => {
  let portfolio = await Portfolio.findOne();
  if (!portfolio) {
    portfolio = await Portfolio.create(samplePortfolio);
  }
  res.status(200).json({
    success: true,
    data: portfolio,
  });
});

export const updatePortfolio = asyncHandler(async (req, res) => {
  let portfolio = await Portfolio.findOne();
  if (!portfolio) {
    portfolio = await Portfolio.create({ ...samplePortfolio, ...req.body });
  } else {
    Object.assign(portfolio, req.body);
    await portfolio.save();
  }

  res.status(200).json({
    success: true,
    message: 'Portfolio information updated successfully',
    data: portfolio,
  });
});
