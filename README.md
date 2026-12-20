# DueSafe

DueSafe is a MERN app to track bills, EMIs, fees and subscriptions so you never miss a due date.

## Features
- Add, edit, delete dues (title, amount, category, due date, notes)
- Mark a due as paid
- Auto status: Overdue / Due soon (within 3 days) / Upcoming / Paid
- Dashboard stats (pending amount, overdue count, due soon, paid)
- Search and filter by status and category
- Server-side validation and centralized error handling

## Technologies
MongoDB, Express.js, React.js (Vite), Node.js, Mongoose

## Architecture
```
frontend (React)  --/api-->  backend (Express)  -->  MongoDB
                              routes -> controllers -> models
                              middleware: validation, error handler
                              utils: status logic
```

## Setup
Requirements: Node.js 18+, MongoDB (local or Atlas)

```bash
# backend
cd backend
npm install
cp .env.example .env     # set MONGO_URI
npm run dev              # http://localhost:5000

# frontend (new terminal)
cd frontend
npm install
npm run dev              # http://localhost:5173
```

## Run tests
```bash
cd backend && npm test
```

## API
| Method | Endpoint | Purpose |
|---|---|---|
| GET | /api/dues?status=&category=&search= | List dues |
| GET | /api/dues/stats | Dashboard numbers |
| POST | /api/dues | Create |
| PUT | /api/dues/:id | Update |
| PATCH | /api/dues/:id/pay | Mark paid |
| DELETE | /api/dues/:id | Delete |

## Screenshots
(add screenshots here)

## AI development experience (Code0)
(write your own 3-5 tasks here: what you asked Code0, what it gave, what you verified yourself, final outcome)

## Known limitations
- No user login (all dues are shared)
- No email/SMS reminders yet
