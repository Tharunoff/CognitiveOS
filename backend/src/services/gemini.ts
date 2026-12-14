import { GoogleGenAI } from '@google/genai';
import { getGeminiKey } from '../utils/geminiKeyRotator';

// Google retires models over time, so a missing model falls through to the next one.
const MODELS = [process.env.GEMINI_MODEL, 'gemini-3.5-flash', 'gemini-2.5-flash'].filter((m): m is string => !!m);

async function pickKey(): Promise<string> {
    try {
        return await getGeminiKey();
    } catch (err) {
        if (process.env.GEMINI_API_KEY) return process.env.GEMINI_API_KEY;
        throw err;
    }
}

export async function generate(prompt: string, config: { json: boolean }): Promise<string> {
    const ai = new GoogleGenAI({ apiKey: await pickKey() });
    for (const [i, model] of MODELS.entries()) {
        try {
            const response = await ai.models.generateContent({
                model,
                contents: prompt,
                ...(config.json && { config: { responseMimeType: 'application/json' } }),
            });
            return response.text?.trim() ?? '';
        } catch (err: any) {
            if (err?.status !== 404 || i === MODELS.length - 1) throw err;
            console.warn(`[Gemini] ${model} is not available, trying the next model.`);
        }
    }
    return '';
}
