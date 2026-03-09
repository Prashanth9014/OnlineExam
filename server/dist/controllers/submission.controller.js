"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.startExamHandler = startExamHandler;
exports.submitExamHandler = submitExamHandler;
exports.saveCodingAnswerHandler = saveCodingAnswerHandler;
exports.getMySubmissionsHandler = getMySubmissionsHandler;
exports.getSubmissionByIdHandler = getSubmissionByIdHandler;
exports.getAllSubmissionsHandler = getAllSubmissionsHandler;
const mongoose_1 = __importDefault(require("mongoose"));
const submission_service_1 = require("../services/submission.service");
async function startExamHandler(req, res, next) {
    try {
        console.log('=== START EXAM HANDLER ===');
        console.log('Request params:', req.params);
        console.log('examId from params:', req.params.examId);
        console.log('User:', req.user);
        const { examId } = req.params;
        const userId = new mongoose_1.default.Types.ObjectId(req.user.userId);
        console.log('Calling startExam service with examId:', examId);
        const result = await (0, submission_service_1.startExam)(examId, userId);
        console.log('startExam service returned successfully');
        console.log('Submission created/found:', result.submission._id);
        console.log('=== END START EXAM HANDLER ===');
        res.status(200).json({
            message: 'Exam started successfully',
            submission: result.submission,
            exam: result.exam,
        });
    }
    catch (error) {
        console.error('=== START EXAM HANDLER ERROR ===');
        console.error('Error:', error);
        console.error('=== END ERROR ===');
        if (error instanceof Error) {
            const knownErrors = [
                'Invalid exam ID',
                'Exam not found',
                'Exam has not started yet',
                'Exam has already ended',
                'You have already attempted this exam',
                'You have already submitted this exam',
            ];
            if (knownErrors.includes(error.message)) {
                res.status(400).json({ message: error.message });
                return;
            }
        }
        next(error);
    }
}
async function submitExamHandler(req, res, next) {
    try {
        const { submissionId } = req.params;
        const userId = new mongoose_1.default.Types.ObjectId(req.user.userId);
        const { answers } = req.body;
        if (!Array.isArray(answers)) {
            res.status(400).json({ message: 'Answers must be an array' });
            return;
        }
        const input = { answers };
        const submission = await (0, submission_service_1.submitExam)(submissionId, userId, input);
        res.status(200).json({
            message: 'Exam submitted successfully',
            submission,
        });
    }
    catch (error) {
        if (error instanceof Error) {
            const knownErrors = [
                'Invalid submission ID',
                'Submission not found',
                'Submission already completed',
                'Associated exam not found',
            ];
            if (knownErrors.includes(error.message)) {
                res.status(400).json({ message: error.message });
                return;
            }
            if (error.message.includes('Unauthorized')) {
                res.status(403).json({ message: error.message });
                return;
            }
        }
        next(error);
    }
}
async function saveCodingAnswerHandler(req, res, next) {
    try {
        console.log('=== SAVE CODING ANSWER HANDLER ===');
        console.log('Request body:', JSON.stringify(req.body, null, 2));
        console.log('Submission ID:', req.params.submissionId);
        console.log('User ID:', req.user.userId);
        const { submissionId } = req.params;
        const userId = new mongoose_1.default.Types.ObjectId(req.user.userId);
        const { questionId, language, code, executed } = req.body;
        console.log('Parsed data:', {
            questionId,
            language,
            codeLength: code?.length,
            codePreview: code?.substring(0, 50),
            executed
        });
        if (!questionId || !language || !code) {
            console.log('❌ Missing required fields');
            res.status(400).json({ message: 'Missing required fields: questionId, language, code' });
            return;
        }
        const input = {
            questionId,
            language,
            code,
            executed: executed || false,
        };
        console.log('Calling saveCodingAnswer service...');
        const submission = await (0, submission_service_1.saveCodingAnswer)(submissionId, userId, input);
        console.log('✅ Code saved successfully!');
        console.log('Submission answers count:', submission.answers.length);
        console.log('Saved answer:', submission.answers.find(a => a.questionId === questionId));
        console.log('=== END SAVE CODING ANSWER HANDLER ===');
        res.status(200).json({
            message: 'Coding answer saved successfully',
            submission,
        });
    }
    catch (error) {
        console.error('=== SAVE CODING ANSWER ERROR ===');
        console.error('Error:', error);
        console.error('=== END ERROR ===');
        if (error instanceof Error) {
            const knownErrors = [
                'Invalid submission ID',
                'Submission not found',
                'Cannot save code after submission is completed',
            ];
            if (knownErrors.includes(error.message)) {
                res.status(400).json({ message: error.message });
                return;
            }
            if (error.message.includes('Unauthorized')) {
                res.status(403).json({ message: error.message });
                return;
            }
        }
        next(error);
    }
}
async function getMySubmissionsHandler(req, res, next) {
    try {
        const userId = new mongoose_1.default.Types.ObjectId(req.user.userId);
        const submissions = await (0, submission_service_1.getMySubmissions)(userId);
        // Disable caching to ensure fresh data is always fetched
        res.set({
            'Cache-Control': 'no-store, no-cache, must-revalidate, proxy-revalidate',
            'Pragma': 'no-cache',
            'Expires': '0',
            'Surrogate-Control': 'no-store',
            'ETag': '' // Remove ETag to prevent 304 responses
        });
        res.json(submissions);
    }
    catch (error) {
        next(error);
    }
}
async function getSubmissionByIdHandler(req, res, next) {
    try {
        console.log('\n=== GET SUBMISSION BY ID HANDLER ===');
        console.log('Request params:', req.params);
        console.log('User:', req.user);
        const { id } = req.params;
        const userId = new mongoose_1.default.Types.ObjectId(req.user.userId);
        const userRole = req.user.role;
        const submission = await (0, submission_service_1.getSubmissionById)(id, userId, userRole);
        if (!submission) {
            console.log('❌ Submission not found, returning 404');
            res.status(404).json({ message: 'Submission not found' });
            return;
        }
        console.log('✅ Returning submission data');
        console.log('Response data preview:');
        console.log('  - Submission ID:', submission._id);
        console.log('  - Status:', submission.status);
        console.log('  - Answers count:', submission.answers?.length || 0);
        // Disable caching to ensure fresh data is always fetched
        res.set({
            'Cache-Control': 'no-store, no-cache, must-revalidate, proxy-revalidate',
            'Pragma': 'no-cache',
            'Expires': '0',
            'Surrogate-Control': 'no-store',
            'ETag': '' // Remove ETag to prevent 304 responses
        });
        console.log('=== END GET SUBMISSION BY ID HANDLER ===\n');
        res.json(submission);
    }
    catch (error) {
        console.error('=== GET SUBMISSION BY ID ERROR ===');
        console.error('Error:', error);
        console.error('=== END ERROR ===\n');
        if (error instanceof Error && error.message.includes('Unauthorized')) {
            res.status(403).json({ message: error.message });
            return;
        }
        next(error);
    }
}
async function getAllSubmissionsHandler(req, res, next) {
    try {
        console.log('\n=== GET ALL SUBMISSIONS HANDLER ===');
        console.log('User:', req.user);
        const submissions = await (0, submission_service_1.getAllSubmissions)();
        console.log(`✅ Returning ${submissions.length} submissions`);
        // Disable caching to ensure fresh data is always fetched
        res.set({
            'Cache-Control': 'no-store, no-cache, must-revalidate, proxy-revalidate',
            'Pragma': 'no-cache',
            'Expires': '0',
            'Surrogate-Control': 'no-store',
            'ETag': '' // Remove ETag to prevent 304 responses
        });
        console.log('=== END GET ALL SUBMISSIONS HANDLER ===\n');
        res.json(submissions);
    }
    catch (error) {
        console.error('=== GET ALL SUBMISSIONS ERROR ===');
        console.error('Error:', error);
        console.error('=== END ERROR ===\n');
        next(error);
    }
}
