# TalentSync – Smart Portfolio & Resume Builder

A complete MERN-stack application to create, customize, and share professional portfolios and resumes online.

## 1) Overview & Purpose
TalentSync enables users to register, build a profile, add experience/education, upload project images (GridFS), and share a public profile via a unique URL. It includes an admin dashboard, dark/light mode, responsive UI, and smooth micro-interactions.

## 2) Features
- Authentication (JWT): register/login
- Profile management: bio, skills, social links, experience, education
- Resume builder with simple templates
- Project gallery with image upload (multer + GridFS)
- Contact form stored in MongoDB
- Admin dashboard for users and profiles
- Public profile sharing at `/u/:username`
- Responsive UI with Tailwind (CDN), Font Awesome icons, animations
- Dark/Light mode via Context API
- Loading spinners, simple toasts, input validation

## 3) Folder Structure
- `client/` React (Vite), React Router, contexts (`AuthContext`, `ThemeContext`)
- `server/` Express, MongoDB (Mongoose), JWT, GridFS uploads
- `dev.js` root runner to start both apps concurrently
- `PROJECT_OVERVIEW.md` this document

## 4) Setup & Run
1. Create env file: copy `server/env.example` to `server/.env` and set values.
2. From project root:
```bash
npm install
npm run dev
```
- Client: http://localhost:5173
- Server: http://localhost:5000

## 5) Technologies
- MongoDB, Express.js, React.js, Node.js
- Tailwind CSS via CDN, Font Awesome via CDN
- Vite, Mongoose, JWT, Multer, GridFS

## 6) Screenshots (placeholders)
- `/screenshots/home.png`
- `/screenshots/dashboard.png`
- `/screenshots/public-profile.png`

## 7) Deployment
- Backend: Render (Node/Express). Set env vars (MONGO_URI, JWT_SECRET, PORT)
- Frontend: Netlify or Vercel; set proxy or use full API URL in `api.js`
- Update `vite.config.js` or `api.js` to point to deployed API (e.g., `https://your-api.onrender.com`).

## 8) Future Enhancements
- Multiple resume templates and PDF export
- Drag-and-drop builder sections
- Analytics for public profile visits
- Custom subdomains for public profiles
- Better moderation tools for admin

