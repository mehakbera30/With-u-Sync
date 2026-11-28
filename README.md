<div align="center">

# WithUSync

**A full-stack healthcare portal that connects patients and doctors.**
Book appointments, share medical reports, and keep prescriptions and vitals in one secure place.

[![Live demo](https://img.shields.io/badge/Live%20demo-with--u--sync.vercel.app-0d9488?style=for-the-badge)](https://with-u-sync.vercel.app)

![React](https://img.shields.io/badge/React-19-61DAFB?logo=react&logoColor=white)
![Vite](https://img.shields.io/badge/Vite-8-646CFF?logo=vite&logoColor=white)
![Tailwind CSS](https://img.shields.io/badge/Tailwind-4-06B6D4?logo=tailwindcss&logoColor=white)
![Node.js](https://img.shields.io/badge/Node.js-20%2B-339933?logo=nodedotjs&logoColor=white)
![Express](https://img.shields.io/badge/Express-5-000000?logo=express&logoColor=white)
![MongoDB](https://img.shields.io/badge/MongoDB-Atlas-47A248?logo=mongodb&logoColor=white)

</div>

---

## Table of contents

- [Overview](#overview)
- [Live demo](#live-demo)
- [Features](#features)
- [Tech stack](#tech-stack)
- [Architecture](#architecture)
- [Project structure](#project-structure)
- [Getting started](#getting-started)
- [Environment variables](#environment-variables)
- [Phone OTP and SMS](#phone-otp-and-sms)
- [API overview](#api-overview)
- [Security](#security)
- [Deployment](#deployment)
- [Known limitations and roadmap](#known-limitations-and-roadmap)
- [Author](#author)

---

## Overview

WithUSync replaces paper files and phone calls with one connected platform. It has three roles, and each one sees only what it needs:

| Role | What they do |
| --- | --- |
| **Patient** | Books and cancels appointments, uploads reports, reads prescriptions and vitals |
| **Doctor** | Manages appointments, reviews patient records, writes prescriptions, records vitals |
| **Admin** | Approves doctors, manages accounts, and oversees appointments and reports |

The public site is a single, responsive page with Home, About and FAQ sections. Login and registration are separate pages.

> **Disclaimer:** WithUSync is a portfolio project. It is not a medical device, does not give medical advice, and is not meant for emergencies. Do not store real patient data in it.

## Live demo

| | Link |
| --- | --- |
| Web app | https://with-u-sync.vercel.app |
| API health check | https://with-u-sync.onrender.com/api/health |

The backend runs on a free Render instance, which sleeps after a period of inactivity. **The first request can take 30 to 60 seconds** while it wakes up.

Demo accounts are not published here. Create your own through the registration page.

<!--
SCREENSHOTS: add your images to docs/screenshots/, then delete the comment markers around this block.

## Screenshots

| Home | Patient dashboard |
| --- | --- |
| ![Home](docs/screenshots/home.png) | ![Patient dashboard](docs/screenshots/patient-dashboard.png) |

| Doctor: patient details | Admin dashboard |
| --- | --- |
| ![Doctor](docs/screenshots/doctor-patient.png) | ![Admin](docs/screenshots/admin-dashboard.png) |

| Mobile |
| --- |
| ![Mobile](docs/screenshots/mobile.png) |
-->

## Features

### Patients

- Register with phone OTP verification, and log in with email and password or with a phone OTP
- Book appointments with a doctor, view upcoming and past visits, and cancel
- Calendar view of all appointments
- Upload medical reports (PDF, JPG, PNG up to 5 MB) and view or remove them
- View prescriptions with each medicine, dosage, frequency and instructions, and hide ones you no longer need
- See vitals recorded by your doctor
- In-app notifications, profile photo and password change

### Doctors

- Dashboard with the day's appointments
- Confirm, complete or cancel appointments
- Open the records of **assigned patients only**
- Write prescriptions with **multiple medicines**, then edit or delete a prescription or a single medicine
- Record and update patient vitals (blood pressure, heart rate, blood sugar, oxygen saturation)
- Review patient reports

### Admins

- Dashboard with platform statistics
- Add doctors, or **approve** doctors who registered themselves
- Add, assign and remove patients
- Overview of all appointments and reports

### Platform

- **Role-based access control** on every protected route, plus ownership checks inside the controllers
- **Phone OTP** for registration and an alternative login (SMS through Twilio, or a demo mode)
- **Strong password rule** with a live checklist: at least 8 characters, upper and lower case, a number and a special character
- **Password reset by email** with single-use tokens that expire after 15 minutes
- Responsive layout for phones, tablets and desktops, with dark mode
- Pop-up confirmations for login, logout and other actions
- Code-split routes, so the public page loads quickly

## Tech stack

| Layer | Technology |
| --- | --- |
| Frontend | React 19, Vite, React Router 7, Tailwind CSS 4, lucide-react |
| Backend | Node.js, Express 5, Mongoose 9 |
| Database | MongoDB Atlas |
| Authentication | JSON Web Tokens, bcrypt, phone OTP |
| File storage | Cloudinary |
| Email and SMS | Nodemailer (SMTP), Twilio (optional) |
| Security middleware | Helmet, CORS, express-rate-limit |
| Hosting | Vercel (frontend), Render (backend) |

## Architecture

```mermaid
flowchart LR
  U["User browser"] --> V["Vercel<br/>React + Vite SPA"]
  V -->|"REST API + JWT"| R["Render<br/>Node.js + Express"]
  R --> M[("MongoDB Atlas")]
  R --> C["Cloudinary<br/>report and avatar files"]
  R -.->|"optional"| T["Twilio<br/>SMS OTP"]
  R -.->|"optional"| S["SMTP<br/>password reset email"]
```

The frontend is a single-page app that talks to the API over HTTPS. The API signs a JWT at login, and every protected route verifies it, loads the user and checks the role. Uploaded files go straight from the server to Cloudinary, and only the file URL is stored in MongoDB.

## Project structure

This repository holds two projects.

```text
With-u-Sync/
├── backend/
│   ├── app.js                  # Express app: security middleware, rate limits, routes
│   ├── server.js               # Entry point: env checks, database connection
│   ├── config/db.js
│   ├── controllers/            # auth, users, appointments, prescriptions, reports,
│   │                           # vitals, notifications, dashboard, admin, messages
│   ├── middleware/             # auth (protect, authorize), upload, error handling
│   ├── models/                 # User, Appointment, Prescription, Report, Vital,
│   │                           # Notification, Message, Otp
│   ├── routes/
│   ├── seeders/                # createAdmin.js, seed.js (development only)
│   └── utils/                  # otpService, sendSms, passwordPolicy, escapeRegex, ...
└── careconnect-frontend/
    ├── public/
    ├── vercel.json             # SPA rewrite for client-side routing
    └── src/
        ├── Pages/              # Home (with About and FAQ sections), Auth pages
        ├── Patient/  Doctor/  Admin/
        ├── components/         # sidebars, navbar, footer, notification bell, ...
        ├── context/            # theme and toast providers
        ├── routes/AppRoutes.jsx
        ├── services/api.js     # one place for all API calls
        └── utils/
```

## Getting started

### Prerequisites

- Node.js 20 or newer (22 LTS recommended)
- A MongoDB database: a free [MongoDB Atlas](https://www.mongodb.com/atlas) cluster, or a local MongoDB
- A free [Cloudinary](https://cloudinary.com) account for file uploads (optional for local work, but uploads fail without it)

### 1. Clone

```bash
git clone https://github.com/mehakbera30/With-u-Sync.git
cd With-u-Sync
```

### 2. Backend

```bash
cd backend
npm install
cp .env.example .env        # on Windows: copy .env.example .env
```

Open `.env` and fill it in. The server refuses to start without `JWT_SECRET`, `MONGO_URI` and `CLIENT_URL`. Generate a secret with:

```bash
node -e "console.log(require('crypto').randomBytes(48).toString('hex'))"
```

Create the admin account, then start the server:

```bash
npm run create-admin
npm run dev                 # http://localhost:5000
```

Check it at `http://localhost:5000/api/health`.

### 3. Frontend

```bash
cd careconnect-frontend
npm install
npm run dev                 # http://localhost:5173
```

For local development leave `VITE_API_URL` unset. Vite forwards `/api` requests to `http://localhost:5000`.

### Useful scripts

| Where | Command | What it does |
| --- | --- | --- |
| backend | `npm run dev` | Start with automatic restart |
| backend | `npm start` | Start for production |
| backend | `npm run create-admin` | Create or update the admin account from `ADMIN_EMAIL` and `ADMIN_PASSWORD` |
| backend | `npm run seed` | Load demo data. **It deletes all existing data. Development only.** |
| frontend | `npm run dev` | Start the dev server |
| frontend | `npm run build` | Production build |
| frontend | `npm run lint` | Lint the code |

## Environment variables

### Backend (`backend/.env`)

| Variable | Required | Description |
| --- | :---: | --- |
| `MONGO_URI` | yes | MongoDB connection string, with the database name before the `?` |
| `JWT_SECRET` | yes | Secret used to sign tokens. Use a long random value |
| `CLIENT_URL` | yes | Exact frontend address allowed by CORS, for example `http://localhost:5173` |
| `JWT_EXPIRES_IN` | | Token lifetime, for example `30d` |
| `PORT` | | Server port. Defaults to `5000` |
| `NODE_ENV` | | `development` or `production` |
| `ADMIN_EMAIL`, `ADMIN_PASSWORD` | for admin | Used by `create-admin` |
| `CLOUDINARY_CLOUD_NAME`, `CLOUDINARY_API_KEY`, `CLOUDINARY_API_SECRET` | for uploads | File storage |
| `SMTP_HOST`, `SMTP_PORT`, `SMTP_USER`, `SMTP_PASS`, `SMTP_FROM` | for reset email | Without them, reset links are printed in the server log |
| `SMS_PROVIDER` | | `console` (default) or `twilio` |
| `OTP_DEMO_MODE` | | `true` returns the OTP to the browser. See [Phone OTP and SMS](#phone-otp-and-sms) |
| `DEFAULT_COUNTRY_CODE` | | Added to 10-digit numbers, default `+91` |
| `TWILIO_ACCOUNT_SID`, `TWILIO_AUTH_TOKEN`, `TWILIO_FROM` | for Twilio | Or `TWILIO_MESSAGING_SERVICE_SID` instead of `TWILIO_FROM` |

### Frontend (`careconnect-frontend/.env`, production only)

| Variable | Description |
| --- | --- |
| `VITE_API_URL` | Full API address, for example `https://your-api.onrender.com/api` |
| `VITE_FILE_URL` | API host, used to build links to uploaded files |

## Phone OTP and SMS

Registration needs a 6-digit OTP sent to the phone number. Users can also log in with a phone OTP. A number must be verified at registration before it can be used to log in.

- `SMS_PROVIDER=console` sends nothing. The code is printed in the server log. This is for development and demos.
- `OTP_DEMO_MODE=true` (with `console`) also returns the code to the browser, so the whole flow can be shown without an SMS service. **This is not real verification. Never enable it for real users.**
- `SMS_PROVIDER=twilio` sends a real text message through Twilio. A trial Twilio account can only message numbers you have verified yourself.

The live demo runs in demo mode.

## API overview

All routes are under `/api`. "Private" routes need an `Authorization: Bearer <token>` header.

| Area | Endpoints | Access |
| --- | --- | --- |
| **Auth** | `POST /auth/send-otp`, `POST /auth/register` | Public |
| | `POST /auth/login`, `POST /auth/login/send-otp`, `POST /auth/login/verify-otp` | Public |
| | `POST /auth/forgot-password`, `POST /auth/reset-password/:token` | Public |
| | `GET /auth/me`, `PUT /auth/update-password` | Private |
| **Users** | `GET /users/doctors`, `GET /users/doctors/:id` | Public (approved doctors only) |
| | `GET /users/patients`, `PUT /users/patients/:id` | Doctor (assigned patients), admin |
| | `GET /users/patients/:id` | Patient (own record), doctor (assigned patients), admin |
| | `PUT /users/profile`, `POST /users/profile/avatar` | Private |
| **Appointments** | `POST /appointments`, `GET /appointments`, `GET`/`DELETE /appointments/:id` | Private |
| | `PATCH /appointments/:id/status` | Doctor, admin |
| **Prescriptions** | `GET /prescriptions`, `GET /prescriptions/:id` | Private |
| | `POST /prescriptions`, `PUT /prescriptions/:id`, `PATCH /prescriptions/:id/status` | Doctor, admin |
| | `POST /prescriptions/:id/medicines`, `PUT`/`DELETE /prescriptions/:id/medicines/:medicineId` | Doctor, admin |
| | `DELETE /prescriptions/:id` | Doctor and admin delete it; a patient only hides it from their own list |
| **Reports** | `POST /reports`, `GET /reports`, `GET`/`DELETE /reports/:id` | Private |
| | `PUT /reports/:id/review` | Doctor, admin |
| **Vitals** | `GET /vitals/patient/:patientId` | Private (own or assigned) |
| | `POST /vitals`, `PUT /vitals/:id` | Doctor, admin |
| **Dashboards** | `GET /dashboard/patient`, `GET /dashboard/doctor` | Patient, doctor |
| **Notifications** | `GET /notifications`, `PATCH /notifications/read-all`, `PATCH /notifications/:id/read` | Private |
| **Admin** | `GET /admin/stats`, `/admin/appointments` | Admin |
| | `GET`/`POST /admin/doctors`, `PUT /admin/doctors/:id/approve`, `DELETE /admin/doctors/:id` | Admin |
| | `GET`/`POST /admin/patients`, `PUT /admin/patients/:id/assign`, `DELETE /admin/patients/:id` | Admin |
| **Messages** | `POST /messages`, `GET /messages/conversations`, `GET /messages/:userId` | Private (no frontend yet) |

## Security

| Area | What is in place |
| --- | --- |
| Passwords | Hashed with bcrypt. A strong password rule is enforced by the server for registration, reset, password change and admin-created accounts |
| Sessions | Signed JWTs. The server will not start without `JWT_SECRET` |
| Access control | Role checks on every route, plus ownership checks: a doctor can open only assigned patients, and a patient only their own records |
| Doctor accounts | Self-registered doctors cannot log in or appear in the doctor list until approved |
| Password reset | Random single-use token, stored only as a SHA-256 hash, valid for 15 minutes, and the same reply is given whether or not the email exists |
| OTP | Stored only as an HMAC hash, valid for 5 minutes, 5 wrong attempts then locked, 30-second resend cooldown |
| Rate limiting | Limits on login and registration, password reset, and OTP requests (which cost money) |
| HTTP hardening | Helmet headers, CORS restricted to `CLIENT_URL`, stack traces hidden outside development |
| Input handling | Search text is escaped before it reaches a regular expression; uploads are limited by type and 5 MB size |
| Privacy | A patient can hide a prescription from their list, but cannot alter or delete the doctor's record |

## Deployment

The live site uses Vercel for the frontend, Render for the backend, MongoDB Atlas for the database and Cloudinary for files.

1. **MongoDB Atlas.** Create a free cluster and a database user. Under Network Access allow `0.0.0.0/0` (Render has no fixed IP), and make sure the entry is **not** marked temporary. Build the connection string with the database name before the `?`.
2. **Cloudinary.** Copy the cloud name, API key and secret. In Settings, Security, enable delivery of PDF and ZIP files, or report PDFs will not open.
3. **Render (backend).** Create a Web Service from this repository.
   - Root directory: `backend`
   - Build command: `npm install`
   - Start command: `npm start`
   - Health check path: `/api/health`
   - Add the backend environment variables, and `NODE_VERSION=22`
4. **Create the admin.** From your own machine, with the Atlas address in `backend/.env`, run `npm run create-admin`.
5. **Vercel (frontend).** Import the repository with root directory `careconnect-frontend`, and set `VITE_API_URL` and `VITE_FILE_URL` to your Render address. `vercel.json` already rewrites all paths to `index.html`.
6. **Connect them.** Set `CLIENT_URL` on Render to the exact Vercel address (no trailing slash and no path), and let Render redeploy.

Every push to the main branch redeploys both services.

## Known limitations and roadmap

These are known trade-offs, listed so they are easy to improve.

- **OTP is in demo mode on the live site.** Connecting a paid SMS provider makes it real verification.
- **Login token is stored in `localStorage`.** Moving it to an `httpOnly` cookie with refresh tokens would reduce the damage of a cross-site scripting bug.
- **Uploaded files use public, unguessable Cloudinary links.** Signed, expiring URLs would make them private.
- **No automated tests yet.** The next step is API tests with Jest and Supertest for authentication, role access and appointment booking.
- **No audit log** of who viewed which record, which a real healthcare system would need.
- **The messaging API has no screen yet.** The backend exists, and a doctor and patient chat page is planned.
- **Reset emails need SMTP.** Without it, the link only appears in the server log.
- Possible additions: reminders by email or SMS, video consultations, payments, and an admin audit view.

## Author

Built by **Mehak** ([@mehakbera30](https://github.com/mehakbera30)).

<!-- Add your LinkedIn and email here, for example:
Connect on [LinkedIn](https://www.linkedin.com/in/your-profile) -->

If you find a bug or have an idea, please open an issue.
