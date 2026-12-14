import dotenv from 'dotenv';
dotenv.config();

const SAMPLE_SECRET = /your|secret|change|example/i;

/** Stops the server from starting with settings that would make it unsafe. */
export function checkConfig(): void {
    const problems: string[] = [];
    if (!process.env.DATABASE_URL) problems.push('DATABASE_URL is not set.');
    const secret = process.env.JWT_SECRET || '';
    if (secret.length < 16 || SAMPLE_SECRET.test(secret)) {
        problems.push('JWT_SECRET must be a private random value, not the sample one. See backend/.env.example.');
    }
    if (problems.length > 0) {
        console.error(`Cannot start:\n- ${problems.join('\n- ')}`);
        process.exit(1);
    }
}
