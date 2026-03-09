import { Router } from 'express';
import {
  startExamHandler,
  submitExamHandler,
  saveCodingAnswerHandler,
  getMySubmissionsHandler,
  getSubmissionByIdHandler,
  getAllSubmissionsHandler,
} from '../controllers/submission.controller';
import { authenticate, requireRole } from '../middlewares/auth.middleware';

const router = Router();

// POST /api/submissions/start/:examId - Candidate only: start exam attempt
router.post(
  '/start/:examId',
  authenticate,
  requireRole('candidate'),
  startExamHandler,
);

// POST /api/submissions/submit/:submissionId - Candidate only: submit exam
router.post(
  '/submit/:submissionId',
  authenticate,
  requireRole('candidate'),
  submitExamHandler,
);

// POST /api/submissions/:submissionId/save-code - Candidate only: save coding answer
router.post(
  '/:submissionId/save-code',
  authenticate,
  requireRole('candidate'),
  saveCodingAnswerHandler,
);

// GET /api/submissions/my - Candidate only: get my submissions
router.get(
  '/my',
  authenticate,
  requireRole('candidate'),
  getMySubmissionsHandler,
);

// GET /api/submissions/all - Admin only: get all submissions
router.get(
  '/all',
  authenticate,
  requireRole('admin'),
  getAllSubmissionsHandler,
);

// GET /api/submissions/:id - Admin or owner: get submission by ID
router.get(
  '/:id',
  authenticate,
  getSubmissionByIdHandler,
);

export default router;
