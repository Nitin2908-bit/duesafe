# DueSafe

DueSafe is a full-stack MERN application that helps people keep track of bills and payments so they never miss a due date. Each user has a private account, adds dues with an amount, category and due date, and sees at a glance what is paid, due soon or overdue.

Repository: https://github.com/Nitin2908-bit/duesafe

## Features
- Register and login with JWT authentication (passwords hashed with bcrypt)
- Switch between multiple saved accounts on the same device
- Add, edit, delete and mark dues as paid
- Categories, filters and title search for dues
- Each due gets a computed state: `paid`, `overdue`, `due-soon` (within 3 days, today included) or `upcoming`
- Dashboard stats: total dues, pending amount, overdue, due soon and paid counts
- Server-side validation and centralized error handling

## Tech Stack
- **MongoDB** with Mongoose
- **Express.js** and **Node.js** (REST API)
- **React.js** (frontend, runs on port 5173)
- bcrypt, JSON Web Tokens
- Node built-in test runner (`node --test`)
- **Code0 VS Code extension** (AI development tool)

## Application Architecture
```
duesafe/
  backend/
    server.js
    src/ config, controllers, middleware, models, routes, utils
    tests/ status.test.js
  frontend/
    src/ api, components (Login, Register, DueForm, DueList, DueItem, Filters, Stats), utils
```

Auth flow:
```
Login component
  -> POST /api/auth/login
  -> authRoutes.js -> authController.js
  -> User.findOne() + bcrypt.compare
  -> jwt.sign({ id }, JWT_SECRET, { expiresIn: "1d" })
  -> response { token, user, message }
Frontend saves it in localStorage ("duesafe_auth")
Protected requests send: Authorization: Bearer <token>
  -> authMiddleware.js: jwt.verify -> req.userId
```

A due stores `status` (`pending` or `paid`). Its `state` (`paid`, `overdue`, `due-soon`, `upcoming`) is computed from the due date by `getDueState` and added to each due before it is returned.

## Setup and Installation
Requirements: Node.js and a MongoDB instance (local MongoDB on `127.0.0.1:27017` is used by default).

```bash
git clone https://github.com/Nitin2908-bit/duesafe.git
cd duesafe

cd backend
npm install
cp .env.example .env     # then edit the values

cd ../frontend
npm install
```

`backend/.env`:
```
PORT=5000
MONGO_URI=mongodb://127.0.0.1:27017/duesafe
JWT_SECRET=your_secret_key_here
```

## Running the Application
```bash
# terminal 1 - backend (http://localhost:5000)
cd backend
npm run dev

# terminal 2 - frontend (http://localhost:5173)
cd frontend
npm run dev
```


## Running the Tests
```bash
cd backend
npm test
```
4 unit tests cover `getDueState` (paid stays paid, past pending is overdue, due within 3 days is due-soon, later dues are upcoming). Result: 4 passing, 0 failing.

## Screenshots
![Dashboard](screenshots/dashboard-stats.png)
![Tests](screenshots/tests-passing.png)
![Password](screenshots/password-validation.png)
## AI Development Experience (Code0)
I used the Code0 VS 6Code extension to understand my own code, review it for gaps and apply fixes. For every change I asked Code0 to show the diff first, read it, applied it only when I understood it, and then tested it in the running app. One of Code0's suggestions turned out to be wrong, and I did not apply it (Task 3).

### Task 1: Understanding the login flow
- **Prompt:** Explain the login flow from the Login component to `authRoutes.js` to MongoDB, and how the auth token is stored and used.
- **How Code0 helped:** Summarised the whole flow: component, API call, route, controller, bcrypt check, JWT creation, `localStorage` and the Bearer header handled by `authMiddleware`.
- **What I verified:** TODO (write what you actually checked, e.g. opened `authController.js` and `authMiddleware.js`, looked at the `duesafe_auth` key in DevTools).
- **Outcome:** I can explain the full authentication flow end to end.

### Task 2: Validation and error-handling review
- **Prompt:** Review validation and error handling in my controllers and list missing edge cases.
- **How Code0 helped:** Produced a table of gaps: whitespace-only fields, no email format or password strength check, duplicate email returning 500 (Mongo error 11000), empty update body returning 200, no limits on title length, amount or past dates.
- **What I verified:** Decided which gaps were real for this app. For example, I deliberately did not block past due dates, because overdue dues are a core use case.
- **Outcome:** A prioritised list; Tasks 4 to 6 fix the important ones and the rest are in Known Limitations.

### Task 3: A false positive I caught (status vs state)
- **Prompt:** Fix the `status` vs `state` inconsistency in `getStats`.
- **How Code0 helped:** Flagged that `pendingAmount` uses `d.status` while other stats use `d.state`, and proposed changing it to `d.state`.
- **What I verified:** I checked the model, `getDueState` and my tests. `status` is the stored field (`pending` or `paid`) and `state` is a computed value that never equals `pending`, so the existing code was correct. Applying the change would have made `pendingAmount` always 0. I confirmed in the dashboard that `pendingAmount` is correct.
- **Outcome:** Change not applied. Code unchanged and correct.

### Task 4: Duplicate email handling
- **Prompt:** Handle Mongo error code 11000 in `errorHandler` and return 409 "Email already exists". Show the diff first.
- **How Code0 helped:** Added a duplicate-key branch to `errorHandler`.
- **What I verified:** Read the diff, then registered the same email twice in the app. The controller's own check catches the normal case ("Email already registered"). The new 11000 branch is a safety net for the race condition when two requests insert the same email at the same time; I did not reproduce that race in testing.
- **Outcome:** Two layers of protection against duplicate emails.

### Task 5: Input validation
- **Prompt:** Apply trim, email format check, minimum password length 8, max title length and reject empty update body, without any past-date restriction. Show the diff first.
- **How Code0 helped:** Changed `authController.js` (register and login) and `validate.js`.
- **What I verified:** Reviewed the diff (for example, the password is not trimmed on login). In the running app: a 7-character password is rejected with "Password must be at least 8 characters", logging in with an existing account still works, and adding, editing and marking a due as paid still work (the empty-body check did not break them).
- **Outcome:** Stronger validation with no regressions in the main workflows.

### Task 6: Syncing frontend and backend validation
- **Prompt:** The register form has `minLength` 6 but the backend requires 8. Update the frontend to 8.
- **How Code0 helped:** Changed `minLength` in `Register.jsx`.
- **What I verified:** In the browser the form now asks for 8 characters or more.
- **Outcome:** Frontend and backend password rules match.

## Testing
- Unit tests: `cd backend && npm test` (4 passing)
- Manual tests in the app: register, login with an existing account, add / edit / mark paid, dashboard stats (pending amount and counts), password length validation on frontend and backend, duplicate email

## Known Limitations
- The JWT is kept in `localStorage`, which is exposed to XSS; an httpOnly cookie would be safer
- No refresh token: after the 1-day expiry the user logs in again
- Password rule is length only (no complexity rules)
- No upper bound on due amount
- Past due dates are allowed on purpose (overdue dues are supported)
- The 11000 handler maps every duplicate-key error to "Email already exists", which is correct while email is the only unique field
- Automated tests only cover `getDueState`; API behaviour was tested manually
