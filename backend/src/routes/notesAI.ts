import express from 'express';
import { authMiddleware } from '../middlewares/auth';
import { generate } from '../services/gemini';

const router = express.Router();

// POST /api/notes/polish — polish note content with AI
router.post('/polish', authMiddleware, async (req, res) => {
    const { content } = req.body;
    if (!content || !content.trim()) {
        return res.status(400).json({ error: 'Content is required' });
    }

    try {
        const prompt = `You are a clean-up assistant for personal notes. The user has written a rough note and wants it polished.

Do the following:
1. Fix all spelling mistakes
2. Fix grammar errors
3. Improve sentence structure where it is unclear
4. Organise the content into short logical paragraphs if it is long
5. Do NOT change the meaning, remove information, or add new ideas
6. Do NOT make it formal or professional — keep the user's personal tone
7. Return only the cleaned note content as plain text, no explanations, no markdown, no extra commentary

Here is the note to polish:
${content}`;

        const polished = await generate(prompt, { json: false });
        if (!polished) return res.status(500).json({ error: 'Failed to polish note' });
        res.json({ polished });
    } catch (err) {
        console.error('Polish error:', err);
        res.status(500).json({ error: 'Failed to polish note' });
    }
});

export default router;
