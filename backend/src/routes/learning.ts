import express from 'express';
import { prisma } from '../db';
import { authMiddleware } from '../middlewares/auth';
import { compressLearning } from '../services/ai';

const router = express.Router();

router.post('/compress', authMiddleware, async (req, res) => {
    const userId = (req as any).user.id;
    const { topic } = req.body;
    if (typeof topic !== 'string' || !topic.trim()) return res.status(400).json({ error: 'Enter a topic first.' });
    try {
        const compressed = await compressLearning(topic);
        if (!compressed) return res.status(500).json({ error: 'AI structuring failed' });

        const newTopic = await prisma.learningTopic.create({
            data: {
                userId,
                topic,
                kidExplanation: compressed.kid_explanation,
                examAnswer: compressed.exam_answer,
                bulletNotes: compressed.bullet_notes,
                stepExplanation: compressed.step_explanation
            }
        });
        res.json(newTopic);
    } catch (error) {
        console.error(error);
        res.status(500).json({ error: 'Server error' });
    }
});

router.get('/', authMiddleware, async (req, res) => {
    try {
        const topics = await prisma.learningTopic.findMany({
            where: { userId: (req as any).user.id },
            orderBy: { createdAt: 'desc' }
        });
        res.json(topics);
    } catch (error) {
        res.status(500).json({ error: 'Server error' });
    }
});

export default router;
