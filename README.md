# SkillTrack AI

## 🚀 Live Demo

[**Visit SkillTrack AI Website**](https://skilltrack-ai-three.vercel.app/)

## Architecture
React (Vite, Tailwind, Recharts) -> REST /api with JWT -> Express -> Mongoose -> MongoDB
Express -> scoring engine (always) -> AI API (optional written feedback)

Scores always come from the engine, so they are repeatable and explainable.

## Folder structure (client/ arrives in step 2)
    client/src/{components,pages,layouts,services,hooks,context}
    server/src/{config,middleware,models,routes,services}
    server/scripts

## Design plan
- Colors: navy #0B1020, surface #131A2E, white #F8FAFC, blue #3B82F6, violet #8B5CF6
- Gap states: green #22C55E, yellow #EAB308, red #EF4444 (always with a text label)
- Inter, 8px spacing grid, 12-16px corners, glass effect only on the nav and hero
- Desktop sidebar becomes a drawer on mobile

## Build steps
1. Backend, database, auth, scoring (this delivery)
2. React setup, landing page, login/register/forgot password
3. Dashboard, profile, skill assessment
4. Analysis, careers, gap, roadmap, progress, settings
5. End-to-end testing and polish

## Run
Needs Node 20+ and MongoDB (local or Atlas).

    cd server
    npm install
    cp .env.example .env    # set MONGO_URI and JWT_SECRET
    npm run seed            # demo user
    npm run dev             # http://localhost:5000

Demonstration login: alex@demo.com / Demo@1234

## API (send "Authorization: Bearer <token>" except for register/login)
- POST /api/auth/register, /api/auth/login; PUT /api/auth/password
- GET, PUT /api/profile
- GET, POST /api/skills; PUT, DELETE /api/skills/:id
- POST /api/analysis
- GET /api/careers, /api/careers/:id (includes skill gap)
- POST /api/roadmap/:careerId; PATCH /api/roadmap/:careerId/:index
- GET /api/progress

Salary and demand values are rough illustrative estimates. Verify them before presenting.
