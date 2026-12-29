# PharmaGuard – Medicine Verification and Expiry Management System

PharmaGuard is a responsive web-based application designed to help users check medicine information, monitor expiry dates, and report suspicious medicine records.

The system uses barcode/QR code scanning and Optical Character Recognition (OCR) to read medicine information and compare it with records stored in its database.

## Project Overview

- **Project Name:** PharmaGuard
- **Project Type:** Full-Stack Web Application
- **Frontend:** React.js
- **Backend:** Node.js and Express.js
- **Database:** MongoDB
- **Authentication:** JWT and bcrypt
- **Barcode/QR Scanning:** ZXing
- **OCR:** Tesseract.js

## Key Features

- User registration and login
- Medicine information catalogue
- Barcode and QR code scanning
- Medicine record lookup
- Expiry-date status checking
- OCR-based text extraction from medicine packaging images
- Scan history
- Suspicious medicine reporting
- Admin and inspector dashboard
- Role-based access

## How It Works

1. The user logs into the PharmaGuard application.
2. The user scans a medicine barcode or QR code.
3. The application searches for a matching record in MongoDB.
4. Available medicine information is displayed.
5. The system checks the recorded expiry date.
6. Users can report suspicious or incorrect information.

## Project Structure

```text
PharmaGuard/
│
├── client/
│   ├── src/
│   ├── package.json
│   └── index.html
│
├── server/
│   ├── src/
│   ├── package.json
│   └── .env.example
│
├── docs/
│   ├── ARCHITECTURE.md
│   ├── API.md
│   └── SAFETY_AND_VERIFICATION.md
│
└── README.md
```

## Installation and Setup

### Prerequisites

- Node.js
- MongoDB
- npm

### 1. Clone the Repository

```bash
git clone [https://github.com/babuking2/PharmaGuard-Medicine-Verification-System.git](https://github.com/babuking2/PharmaGuard-Medicine-Verification-System.git)
cd PharmaGuard
```

### 2. Setup the Backend

```bash
cd server
npm install
```

Create a `.env` file using `.env.example` and configure your MongoDB connection and a strong, private JWT secret.

Run the demo database seed:

```bash
npm run seed
```

Start the backend:

```bash
npm run dev
```

### 3. Setup the Frontend

Open a second terminal:

```bash
cd client
npm install
npm run dev
```

Open the local frontend address shown in your terminal, usually:

```text
http://localhost:5173
```

## Demo Accounts

After running the database seed command, the following demo accounts are available:

| Role | Email | Password |
|---|---|---|
| Admin | admin@pharmaguard.local | Admin123! |
| Pharmacist | pharmacist@pharmaguard.local | Pharma123! |

These are development-only demo credentials. Do not use them for a production deployment.

## Documentation

Additional documentation is available in the `docs/` directory:

- `ARCHITECTURE.md` – System architecture
- `API.md` – API documentation
- `SAFETY_AND_VERIFICATION.md` – Verification limitations and safety information

## Important Disclaimer

PharmaGuard is an academic/software development project and is not certified or officially endorsed by WHO or DRAP.

A barcode or QR code match only confirms that a matching record exists in the local database. It does not prove that a physical medicine is genuine, safe, or of the required quality.

OCR extracts visible text but does not independently authenticate medicine. Laboratory testing and authorized regulatory verification may be required.

The current version is a responsive web application. Native Android and iOS applications and live DRAP/WHO database integration are not included.

## Future Improvements

- Authorized DRAP database integration
- GS1 DataMatrix verification improvements
- Manufacturer and distributor verification
- Improved packaging analysis
- Native Android and iOS applications
- Stronger security and production deployment

## Author

Ameer Hamza

Software Engineering Student

International Islamic University Islamabad (IIUI)

---

PharmaGuard – Improving Medicine Information Awareness Through Technology.
