import { Request, Response, NextFunction } from 'express';
import { prisma } from '../db';

/** Builds a check that the item in the URL belongs to the signed-in user. */
function owns(find: (id: string, userId: string) => Promise<unknown>) {
    return async (req: Request, res: Response, next: NextFunction) => {
        try {
            const item = await find(req.params.id as string, (req as any).user.id);
            // The same answer for "not yours" and "does not exist", so ids cannot be probed.
            if (!item) return res.status(404).json({ error: 'Not found' });
            next();
        } catch (err) {
            console.error(err);
            res.status(500).json({ error: 'Server error' });
        }
    };
}

export const ownsIdea = owns((id, userId) => prisma.idea.findFirst({ where: { id, userId }, select: { id: true } }));
export const ownsSection = owns((id, userId) => prisma.ideaSection.findFirst({ where: { id, idea: { userId } }, select: { id: true } }));
export const ownsBlock = owns((id, userId) => prisma.timeBlock.findFirst({ where: { id, userId }, select: { id: true } }));
