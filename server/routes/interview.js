import express from 'express'
import { liveInterview, getInterviewHistory } from '../controllers/auth/interview.js'
import { authMiddleware } from '../middlewares/authMiddleware.js'

const router = express.Router()


router.post('/liveInterview',authMiddleware,liveInterview)
router.get('/history', authMiddleware, getInterviewHistory)

export default router