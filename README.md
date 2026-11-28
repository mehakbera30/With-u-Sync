<div align="center">

<h1 align="center">
  <img src="assets/logo.png" width="55" valign="middle" alt="WithUSync logo" />
  &nbsp;WithUSync
</h1>

**A full-stack healthcare portal that connects patients and doctors.**
Book appointments, share medical reports, and keep prescriptions and vitals in one place.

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
- [Screenshots](#screenshots)
- [Features](#features)
- [Tech stack](#tech-stack)
- [Architecture](#architecture)
- [Project structure](#project-structure)
- [Getting started](#getting-started)
- [Environment variables](#environment-variables)
- [API overview](#api-overview)
- [Deployment](#deployment)
- [Author](#author)

---

## Overview

WithUSync replaces paper files and phone calls with one connected platform. It has three user roles:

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

Use synthetic information when exploring the demo.

## Screenshots

### Landing page

![Home](assets/home.jpg)

| Login | Registration |
| --- | --- |
| ![Login](assets/login.jpg) | ![Registration](assets/register.jpg) |

### Patient dashboard

![Patient dashboard](assets/patient.jpg)

| Doctor dashboard | Admin dashboard |
| --- | --- |
| ![Doctor dashboard](assets/doctor.jpg) | ![Admin dashboard](assets/admin.jpg) |

<details>
<summary>More application screens</summary>

### Appointments

![Appointments](assets/appointments.jpg)

### Medical reports

![Medical reports](assets/reports.jpg)

### Prescriptions

![Prescriptions](assets/prescriptions.jpg)

</details>

## Features

### Patients

- Register and access a dedicated patient account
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

The frontend is a single-page app that talks to the API over HTTPS. The backend handles authentication, application logic, database operations and file storage through Cloudinary.

## Project structure

This repository holds two projects.

```text
With-u-Sync/
├── assets/                     # Application screenshots
├── README.md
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

- Node.js 22.12 or newer (compatible LTS recommended)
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
| `JWT_EXPIRES_IN` | | Token lifetime |
| `PORT` | | Server port. Defaults to `5000` |
| `NODE_ENV` | | `development` or `production` |
| `ADMIN_EMAIL`, `ADMIN_PASSWORD` | for admin | Used by `create-admin` |
| `CLOUDINARY_CLOUD_NAME`, `CLOUDINARY_API_KEY`, `CLOUDINARY_API_SECRET` | for uploads | File storage |
| `SMTP_HOST`, `SMTP_PORT`, `SMTP_USER`, `SMTP_PASS`, `SMTP_FROM` | for reset email | SMTP configuration |
| `DEFAULT_COUNTRY_CODE` | | Added to 10-digit numbers, default `+91` |
| `TWILIO_ACCOUNT_SID`, `TWILIO_AUTH_TOKEN`, `TWILIO_FROM` | for Twilio | Or `TWILIO_MESSAGING_SERVICE_SID` instead of `TWILIO_FROM` |

### Frontend (`careconnect-frontend/.env`, production only)

| Variable | Description |
| --- | --- |
| `VITE_API_URL` | Full API address, for example `https://your-api.onrender.com/api` |
| `VITE_FILE_URL` | API host, used to build links to uploaded files |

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
| **Messages** | `POST /messages`, `GET /messages/conversations`, `GET /messages/:userId` | Private |

## Deployment

The live site uses Vercel for the frontend, Render for the backend, MongoDB Atlas for the database and Cloudinary for files.

1. **MongoDB Atlas.** Configure a database user and network access appropriate for your deployment. Set the connection string in the backend environment.
2. **Cloudinary.** Configure the file storage credentials in the backend environment.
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

## Author

Built by **Mehak** ([@mehakbera30](https://github.com/mehakbera30)).

[LinkedIn](https://www.linkedin.com/in/mehak-bera-203b36304/) · [Email](mailto:beramehak0@gmail.com)

If you find a bug or have an idea, please open an issue.
