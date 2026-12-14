# CognitiveOS

A personal planner that uses AI to turn rough thoughts into something you can act on. Write down an idea, and it sorts it, structures it and links it to your other ideas.

**Live:** https://cognitive-os-jet.vercel.app (the server sleeps when unused, so the first load can take up to a minute)

## What it does

- **Brain dump:** type anything. It is filed as work or personal and broken into sections.
- **Idea vault:** edit ideas by hand or with AI, see how they connect, and spot ones you have neglected. You can also ask what could make an idea fail.
- **Learn:** get any topic explained four ways: simply, as an exam answer, as notes and step by step.
- **Schedule and focus:** plan blocks on a calendar, work through them with a timer, and get push reminders.
- **Notes and questions:** keep notes by subject, with optional AI clean-up.
- **Daily brief:** today's focus, weekly mission, streak and patterns in what you write.

## Built with

Next.js 14, TypeScript, Tailwind CSS and Zustand on the front. Node.js, Express, Prisma and PostgreSQL on the back. Google Gemini for the AI. It installs as an app on phones and can send reminders.

## Run it

You need Node.js 20 or newer, a PostgreSQL database and a Gemini API key.

```bash
# Backend, on http://localhost:5000
cd backend
npm install
cp .env.example .env      # then fill it in
npm run db:push           # creates the tables
npm run dev

# Frontend, on http://localhost:3000, in a second terminal
cd frontend
npm install
cp .env.example .env.local
npm run dev
```

## Put it online

- **Backend (Render or similar):** set the values from `backend/.env.example`, build with `npm install && npm run build` and start with `npm start`. Run `npm run db:push` against the live database before deploying a version that changes `schema.prisma`.
- **Frontend (Vercel):** use the `frontend` folder and set the values from `frontend/.env.example`.

## Security

- Every idea, block, note and study topic is checked against the signed-in user.
- Passwords are hashed with bcrypt, and sign-in attempts are limited.
- The server will not start with a missing or sample `JWT_SECRET`.
