# AI-Powered Social Media Marketing Manager (MERN + AWS Bedrock)

This repository scaffolds a full-stack MERN starter for the social media marketing manager described in the user stories. It includes a Node/Express API wired for MongoDB and AWS Bedrock content generation plus a React frontend that exercises the key flows (auth, onboarding, AI generation, scheduling, analytics, and fake billing).

## Quickstart
1. **Backend**
   ```bash
   cd backend
   cp .env.example .env
   # fill in BEDROCK_ACCESS_KEY and BEDROCK_SECRET_KEY
   npm install
   npm run dev
   ```
   The API runs at `http://localhost:5000` and proxies to MongoDB at `MONGODB_URI`.

2. **Frontend**
   ```bash
   cd frontend
   npm install
   npm run dev
   ```
   The React app runs at `http://localhost:5173` and proxies `/api` calls to the backend.

## AWS Bedrock wiring
- The backend uses `@aws-sdk/client-bedrock-runtime` with model `anthropic.claude-3-sonnet-20240229-v1:0`.
- Add your keys to `.env` (`BEDROCK_ACCESS_KEY`, `BEDROCK_SECRET_KEY`, optional `BEDROCK_REGION`).
- Routes:
  - `POST /api/content/generate` → single post generation
  - `POST /api/content/adapt` → multi-platform adaptation
  - `POST /api/content/hashtags` → hashtag recommendations

## Frontend feature map
- Auth: Login/Register pages with remember-me and password reset mock.
- Onboarding: Brand profile capture (business, description, industry, audience, tone, logo URL field).
- Social Connect: Placeholder OAuth connect/disconnect UI for Instagram/Facebook/LinkedIn/Twitter.
- AI Generation: Idea → Bedrock text generation, regenerate, hashtags, multi-platform adaptation.
- Scheduling: Schedule or publish now, plus calendar listing (mocked from backend schedule endpoints).
- Analytics: Mock dashboard cards per platform.
- Billing: Fake pay buttons that call `/api/billing/checkout` without charging.

## User stories
Full stories and acceptance criteria live in [`docs/user_stories.md`](docs/user_stories.md) to align the Kanban board and future implementation.

## Notes
- Password handling is placeholder (plain text). Replace with hashed auth and JWT before production.
- OAuth and payment flows are mocked to satisfy UI/UX without hitting real providers.
- MongoDB connection string defaults to `mongodb://127.0.0.1:27017/marketing_manager`.
