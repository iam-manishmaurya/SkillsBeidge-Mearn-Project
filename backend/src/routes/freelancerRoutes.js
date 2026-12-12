import express from 'express';
import authMiddleware from '../middleware/authMiddleware.js';
import asyncHandler from '../utils/asyncHandler.js';
import { activeFreelancer, getFreelancerById } from '../controllers/freelancerControllers.js';

const router = express.Router();
router.post('/active', asyncHandler(authMiddleware), asyncHandler(activeFreelancer));
router.get("/:id",asyncHandler(getFreelancerById));

export default router;