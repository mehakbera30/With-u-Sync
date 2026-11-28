# WithUSync

**Your health, connected.**

A full-stack healthcare management and electronic health records prototype connecting patients, doctors and administrators.

[Live application](https://with-u-sync.vercel.app) · [Features](#features) · [Architecture](#architecture) · [Getting started](#getting-started)

## Overview

WithUSync brings appointments, medical reports, prescriptions and health vital records into a single portal with dedicated role-based dashboards. It is an educational prototype intended for synthetic data, not clinical use.

## Application preview

![Landing page](assets/home.jpg)

| Login | Registration |
|---|---|
| ![Login](assets/login.jpg) | ![Registration](assets/register.jpg) |

### Patient dashboard

![Patient dashboard](assets/patient.jpg)

| Doctor dashboard | Admin dashboard |
|---|---|
| ![Doctor dashboard](assets/doctor.jpg) | ![Admin dashboard](assets/admin.jpg) |

<details>
<summary>More application screens</summary>

### Appointments
![Appointments](assets/appointments.jpg)

### Medical reports
![Reports](assets/reports.jpg)

### Prescriptions
![Prescriptions](assets/prescriptions.jpg)

</details>

## Features

| Role | Capabilities |
|---|---|
| Patient | Appointment booking, calendar, medical report uploads, prescriptions and health vital history |
| Doctor | Assigned patients, appointments, report review and clinical workflows |
| Administrator | Doctor and patient management, patient assignment and operational statistics |

## Technology stack

<img src="https://skillicons.dev/icons?i=react,vite,js,nodejs,express,mongodb" alt="React, Vite, JavaScript, Node.js, Express and MongoDB" />

Frontend: React and Vite. Backend: Node.js and Express. Database: MongoDB Atlas. File storage: Cloudinary. Deployment: Vercel and Render.

## Architecture

```mermaid
flowchart TD
    P[Patient] --> F[React frontend / Vercel]
    D[Doctor] --> F
    A[Administrator] --> F
    F -->|REST API| B[Express backend / Render]
    B --> M[Authentication and authorization]
    M --> C[Business logic]
    C --> DB[(MongoDB Atlas)]
    C --> S[Cloudinary]
```

## Getting started

```bash
git clone https://github.com/mehakbera30/With-u-Sync.git
cd With-u-Sync/backend
npm install
```

Configure the backend environment with your own MongoDB connection, JWT secret, client URL and Cloudinary credentials. Never commit credentials. Consult the backend configuration for additional environment variables.

```bash
npm run dev
```

In a separate terminal, from the repository root:

```bash
cd careconnect-frontend
npm install
npm run dev
```

## Deployment

- Frontend: [Vercel](https://with-u-sync.vercel.app)
- Backend: [Health endpoint](https://with-u-sync.onrender.com/api/health)
- Database: MongoDB Atlas
- File storage: Cloudinary

## Security and limitations

The project uses role-based authentication and password validation. Production OTP delivery, private medical document access, booking conflict prevention and automated testing require further hardening. Do not use real patient data.

## Roadmap

- [ ] Authenticated medical document access
- [ ] Conflict-free appointment scheduling
- [ ] Automated tests and CI/CD
- [ ] Patient health timeline and trend analytics
- [ ] Real-time messaging and access audit logs

## Author

[Mehak Bera](https://github.com/mehakbera30) · [LinkedIn](https://www.linkedin.com/in/mehak-bera-203b36304/)
