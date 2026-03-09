import { Router } from 'express';
import {
  createExamHandler,
  getAllExamsHandler,
  getExamByIdHandler,
  updateExamHandler,
  deleteExamHandler,
  getExamForAttemptHandler,
  createDraftExamHandler,
  updateDraftExamHandler,
  publishDraftExamHandler,
  getDraftExamHandler,
} from '../controllers/exam.controller';
import { authenticate, requireRole } from '../middlewares/auth.middleware';

const router = Router();

// POST /api/exams - Admin only: create exam
router.post(
  '/',
  authenticate,
  requireRole('admin'),
  createExamHandler,
);

// Draft Exam Routes
// POST /api/exams/draft - Admin only: create draft exam
router.post(
  '/draft',
  authenticate,
  requireRole('admin'),
  createDraftExamHandler,
);

// GET /api/exams/draft/:id - Admin only: get draft exam
router.get(
  '/draft/:id',
  authenticate,
  requireRole('admin'),
  getDraftExamHandler,
);

// PUT /api/exams/draft/:id - Admin only: update draft exam
router.put(
  '/draft/:id',
  authenticate,
  requireRole('admin'),
  updateDraftExamHandler,
);

// POST /api/exams/draft/:id/publish - Admin only: publish draft exam
router.post(
  '/draft/:id/publish',
  authenticate,
  requireRole('admin'),
  publishDraftExamHandler,
);

// GET /api/exams - Authenticated users: get all exams
router.get(
  '/',
  authenticate,
  getAllExamsHandler,
);

// GET /api/exams/:id/attempt - Candidate only: get sanitized exam for attempt
router.get(
  '/:id/attempt',
  authenticate,
  requireRole('candidate'),
  getExamForAttemptHandler,
);

// GET /api/exams/:id - Authenticated users: get exam by ID
router.get(
  '/:id',
  authenticate,
  getExamByIdHandler,
);

// PUT /api/exams/:id - Admin only: update exam
router.put(
  '/:id',
  authenticate,
  requireRole('admin'),
  updateExamHandler,
);

// DELETE /api/exams/:id - Admin only: delete exam
router.delete(
  '/:id',
  authenticate,
  requireRole('admin'),
  deleteExamHandler,
);

export default router;
