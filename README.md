# Resource Management System (RMS)

[![Node.js](https://img.shields.io/badge/Node.js-v18%2B-green.svg)](https://nodejs.org/)
[![Express.js](https://img.shields.io/badge/Express-v5.x-lightgrey.svg)](https://expressjs.com/)
[![React](https://img.shields.io/badge/React-v19.x-blue.svg)](https://react.dev/)
[![Vite](https://img.shields.io/badge/Vite-v7.x-646CFF.svg)](https://vitejs.dev/)
[![MongoDB](https://img.shields.io/badge/MongoDB-Mongoose%20v9-brightgreen.svg)](https://www.mongodb.com/)
[![License](https://img.shields.io/badge/License-ISC-yellow.svg)](LICENSE)

An enterprise-ready, full-stack **Resource Management System (RMS)** designed to streamline and automate the allocation, reservation, physical inventory tracking, and maintenance of shared organizational assets—such as classrooms, computer laboratories, conference halls, auditoriums, and office equipment.

---

## 📌 Table of Contents

- [Overview](#overview)
- [Problem Statement](#problem-statement)
- [Key Features](#key-features)
- [Technology Stack](#technology-stack)
- [System Architecture](#system-architecture)
- [Project Directory Structure](#project-directory-structure)
- [Prerequisites](#prerequisites)
- [Installation Guide](#installation-guide)
- [Environment Variables](#environment-variables)
- [Database Setup](#database-setup)
- [Running the Application](#running-the-application)
- [API Reference](#api-reference)
- [Future Roadmap](#future-roadmap)
- [Contributing & License](#contributing--license)

---

## 📖 Overview

In modern academic institutions, corporations, and enterprise facilities, shared physical spaces and assets are in high demand. The **Resource Management System (RMS)** provides a centralized web portal that eliminates paper-based forms and fragmented spreadsheets. It gives administrators full visibility and control over organizational assets while allowing users to discover, check availability, and request bookings seamlessly.

---

## ❗ Problem Statement

Traditional resource management often suffers from:
1. **Double Bookings & Scheduling Conflicts**: Lack of real-time availability leads to overlapping room and equipment reservations.
2. **Maintenance Blindspots**: Equipment faults or facility damages go unreported or unresolved, leading to disrupted classes or meetings.
3. **Disorganized Physical Inventory**: Missing or unindexed physical equipment across buildings, rooms, cupboards, and shelves.
4. **Lack of Audit Trails**: Absence of structured historical records regarding resource utilization, booking approvals, and user accountability.
5. **Manual Administrative Overhead**: Time-consuming manual approval steps and paper logs create bottlenecks.

**RMS solves these problems** by digitizing the end-to-end lifecycle of resources—from spatial mapping (Building $\rightarrow$ Floor $\rightarrow$ Resource $\rightarrow$ Cupboard $\rightarrow$ Shelf) to real-time booking approvals, automated maintenance workflows, and data-driven reporting dashboards.

---

## ✨ Key Features

### 🔐 1. Authentication & Role-Based Access Control (RBAC)
- Secure JWT-based authentication with bcrypt password hashing.
- Role segregation: **Admin** (complete infrastructure control, user management, and approval rights) vs. **User** (resource booking, facility discovery, and maintenance reporting).
- Protected client-side routing via `AdminRoute` and server-side authorization middleware (`verifyToken`, `isAdmin`).

### 🏢 2. Spatial Infrastructure & Resource Catalog
- **Building & Floor Management**: Group resources by building name, number of floors, and operational status.
- **Categorized Resource Types**: Classify spaces and assets (e.g., Classrooms, Computer Labs, Seminar Halls, Auditoriums).
- **Facilities Mapping**: Tag amenities and specialized equipment (e.g., Projectors, Air Conditioners, Sound Systems, Smart Boards) to specific resources.

### 📦 3. Physical Storage & Granular Inventory Tracking
- Multi-tier storage tracking: **Resource / Room $\rightarrow$ Cupboards $\rightarrow$ Shelves**.
- Track shelf capacities, current usage levels, and storage unit statuses (`Available`, `Full`, `Maintenance`).

### 📅 4. Booking & Reservation Engine
- Real-time booking submissions with specified dates, start times, and end times.
- Lifecycle management: `Pending` $\rightarrow$ `Approved` or `Rejected`.
- Admin review workflows to prevent conflicting schedules.

### 🛠️ 5. Maintenance & Issue Tracking
- Self-service issue reporting for broken facilities or equipment downtime.
- Maintenance lifecycle stages: `Pending` $\rightarrow$ `In Progress` $\rightarrow$ `Completed`.
- Real-time logging of reporting user, timestamp, and issue description.

### 📊 6. Analytics & Reporting Dashboard
- Interactive visual metrics powered by **Recharts**.
- Summary counts for total resources, active bookings, pending approvals, and maintenance tickets.
- Data export capabilities for administrative audits.

---

## 🛠️ Technology Stack

### Frontend
- **Framework**: [React 19](https://react.dev/)
- **Bundler & Dev Server**: [Vite 7](https://vitejs.dev/)
- **Client Routing**: [React Router v7](https://reactrouter.com/)
- **Data Visualization**: [Recharts](https://recharts.org/)
- **Styling**: Component-scoped CSS with modern typography and clean UI design
- **State & Context**: Native React Context API (`AuthProvider`)

### Backend
- **Runtime Environment**: [Node.js](https://nodejs.org/) (v18.x or v20.x recommended)
- **Web Framework**: [Express 5](https://expressjs.com/)
- **Database Driver / ODM**: [Mongoose 9](https://mongoosejs.com/)
- **Security & Auth**: [jsonwebtoken (JWT)](https://github.com/auth0/node-jsonwebtoken) & [bcryptjs](https://github.com/dcodeIO/bcrypt.js)
- **Cross-Origin Handling**: [cors](https://github.com/expressjs/cors)
- **Environment Management**: [dotenv](https://github.com/motdotla/dotenv)

### Database
- **Database**: [MongoDB](https://www.mongodb.com/) (Community Server or MongoDB Atlas Cloud)

---

## 🏛️ System Architecture

```
┌─────────────────────────────────────────────────────────────┐
│                       Client Tier                           │
│     React 19 (Vite) + React Router v7 + Recharts            │
│  [AuthContext] ─── [Components & Views] ─── [apiFetch]      │
└──────────────────────────────┬──────────────────────────────┘
                               │ HTTPS / REST (JSON)
                               ▼
┌─────────────────────────────────────────────────────────────┐
│                      Server Tier                            │
│                 Express 5 + Node.js                         │
│  ┌───────────────────────────────────────────────────────┐  │
│  │ Middlewares: cors, express.json, authMiddleware (JWT) │  │
│  └───────────────────────────┬───────────────────────────┘  │
│                              ▼                              │
│  ┌───────────────────────────────────────────────────────┐  │
│  │ REST Routes: /api/auth, /api/resources, /api/bookings...│
│  └───────────────────────────┬───────────────────────────┘  │
│                              ▼                              │
│  ┌───────────────────────────────────────────────────────┐  │
│  │ Controller / Logic Layer: Business logic & validation │  │
│  └───────────────────────────┬───────────────────────────┘  │
│                              ▼                              │
│  ┌───────────────────────────────────────────────────────┐  │
│  │ Mongoose ODM Data Models (Schemas & Relationships)    │  │
│  └───────────────────────────┬───────────────────────────┘  │
└──────────────────────────────┼──────────────────────────────┘
                               ▼
┌─────────────────────────────────────────────────────────────┐
│                      Data Tier                              │
│                   MongoDB Database                          │
│  Collections: users, resources, buildings, bookings,        │
│               maintenance, storage, cupboards, shelves...   │
└─────────────────────────────────────────────────────────────┘
```

---

## 📁 Project Directory Structure

```text
Backend Web Technology/
├── .gitignore                     # Git ignore rules for node_modules, build, .env, etc.
├── README.md                      # Comprehensive project documentation
├── 7_Resource_Management_System.docx # Project specification document
├── Backend_Web_Technology_Project_Plan.pdf # Project planning document
├── Colour pallete.txt             # Project UI design palette guidelines
│
├── Backend/                       # Express & Node.js REST API
│   ├── .env.example               # Template for backend environment variables
│   ├── package.json               # Backend dependencies and scripts
│   ├── package-lock.json
│   ├── server.js                  # Application entry point & route definitions
│   ├── config/
│   │   └── db.js                  # MongoDB Mongoose connection configuration
│   ├── logic/                     # Controller / business logic layer
│   │   ├── authLogic.js           # Registration and JWT login logic
│   │   ├── bookingLogic.js        # Reservation handling and approvals
│   │   ├── buildingLogic.js       # Building management logic
│   │   ├── cupboardLogic.js       # Cupboard storage management
│   │   ├── facilitiesLogic.js     # Facilities & amenities logic
│   │   ├── maintenanceLogic.js    # Issue tracking and status updates
│   │   ├── resourceLogic.js       # Resource CRUD and availability
│   │   ├── resourceTypeLogic.js   # Resource categorization logic
│   │   ├── shelfLogic.js          # Shelf inventory allocation logic
│   │   ├── storageLogic.js        # High-level storage management
│   │   └── userLogic.js           # User administration logic
│   ├── middleware/
│   │   └── authMiddleware.js      # JWT verification and admin role check
│   ├── models/                    # Mongoose database schemas
│   │   ├── Booking.js
│   │   ├── Building.js
│   │   ├── Cupboard.js
│   │   ├── facilities.js
│   │   ├── Maintenance.js
│   │   ├── Resource.js
│   │   ├── ResourceType.js
│   │   ├── shelf.js
│   │   ├── Storage.js
│   │   └── User.js
│   └── routes/                    # API route declarations
│       ├── authRoutes.js
│       ├── bookingRoutes.js
│       ├── buildingRoutes.js
│       ├── cupboardRoutes.js
│       ├── facilitiesRoutes.js
│       ├── maintenanceRoutes.js
│       ├── resourceRoutes.js
│       ├── resourceTypeRoutes.js
│       ├── shelfRoutes.js
│       ├── storageRoutes.js
│       └── userRoutes.js
│
└── Frontend/                      # React 19 + Vite Single Page Application
    ├── index.html                 # HTML template root
    ├── package.json               # Frontend dependencies and scripts
    ├── package-lock.json
    ├── vite.config.js             # Vite configuration
    ├── eslint.config.js           # ESLint configuration
    ├── public/                    # Static public assets
    └── src/
        ├── App.jsx                # Main route configuration and navigation tree
        ├── App.css
        ├── index.css              # Global styles
        ├── main.jsx               # React entry point with AuthProvider wrapper
        ├── assets/                # Images and vector graphics
        ├── components/            # UI components and views
        │   ├── adminroute.jsx     # Route protection wrapper for admin roles
        │   ├── authorization.jsx  # AuthContext, login/logout, state handling
        │   ├── Booking.jsx        # Booking calendar and reservation UI
        │   ├── Building.jsx       # Building and floor management UI
        │   ├── Dashboard.jsx      # Summary metrics and visual charts
        │   ├── Facilities.jsx     # Amenities and facility management view
        │   ├── Layout.jsx         # App shell (Navbar + Content layout)
        │   ├── Maintenance.jsx    # Issue reporting and ticket tracking UI
        │   ├── Navbar.jsx         # Top navigation bar
        │   ├── Onboarding.jsx     # Welcome & login/registration modal
        │   ├── Reports.jsx        # Historical audit and usage reports
        │   ├── Resource.jsx       # Resource catalog & inventory UI
        │   ├── ResourceType.jsx   # Resource categories view
        │   ├── Storage.jsx        # Cupboard and shelf management UI
        │   ├── Users.jsx          # Admin user management view
        │   └── *.css              # Component-specific styles
        └── services/
            └── api.js             # Centralized API service methods using fetch
```

---

## ⚙️ Prerequisites

Before getting started, make sure you have the following installed on your machine:
- **Node.js**: v18.0.0 or higher ([Download Node.js](https://nodejs.org/))
- **npm**: v9.0.0 or higher (comes bundled with Node.js)
- **MongoDB**: MongoDB Community Server running locally ([Download MongoDB](https://www.mongodb.com/try/download/community)) OR a free [MongoDB Atlas](https://www.mongodb.com/atlas) cloud database.
- **Git**: Installed and configured on your system ([Download Git](https://git-scm.com/)).

---

## 🚀 Installation Guide

### 1. Clone the Repository
```bash
git clone https://github.com/<your-username>/<your-repo-name>.git
cd "Backend Web Technology"
```

### 2. Install Backend Dependencies
```bash
cd Backend
npm install
```

### 3. Install Frontend Dependencies
```bash
cd ../Frontend
npm install
```

---

## 🔐 Environment Variables

The backend application requires specific environment variables for database connectivity and JWT signing.

### Backend Setup:
Navigate to the `Backend` directory and copy the example environment file:
```bash
cd Backend
cp .env.example .env
```
*(On Windows Command Prompt or PowerShell, use: `copy .env.example .env`)*

Configure your values in `Backend/.env`:

| Variable | Description | Example / Default |
| :--- | :--- | :--- |
| `PORT` | Port number on which Express server listens | `5000` |
| `MONGO_URI` | MongoDB connection string (local or Atlas) | `mongodb://localhost:27017/Resource-management` |
| `JWT_SECRET` | Secret key used to encrypt and verify JWT tokens | `rms_super_secure_secret_key` |

> ⚠️ **IMPORTANT**: Never commit your `.env` file to version control. The root `.gitignore` ensures that all `.env` files remain strictly local.

---

## 🗄️ Database Setup

### Option A: Local MongoDB
1. Ensure the MongoDB service is running:
   ```bash
   # On Windows (in PowerShell as Administrator)
   net start MongoDB
   
   # On macOS / Linux
   sudo systemctl start mongod
   # or with Homebrew:
   brew services start mongodb-community
   ```
2. By default, MongoDB runs on `mongodb://localhost:27017`.
3. Mongoose will automatically initialize the `Resource-management` database and associated collections upon first startup and data entry.

### Option B: MongoDB Atlas (Cloud)
1. Create a free cluster at [MongoDB Atlas](https://www.mongodb.com/cloud/atlas).
2. Create a Database User (username and password).
3. Under **Network Access**, whitelist your IP address (or choose `0.0.0.0/0` for initial development).
4. Copy your connection URI and paste it into `Backend/.env`:
   ```env
   MONGO_URI=mongodb+srv://<username>:<password>@cluster0.mongodb.net/Resource-management?retryWrites=true&w=majority
   ```

---

## 💻 Running the Application

To run the full-stack system, launch both the backend and frontend development servers.

### 1. Start the Backend Server
Open a terminal in the `Backend` directory:
```bash
cd Backend
node server.js
```
*Or with automatic reload (if nodemon is installed globally or via npx):*
```bash
npx nodemon server.js
```
The server will output:
```text
Server running on port 5000
MongoDB Connected
```

### 2. Start the Frontend Development Server
Open a second terminal in the `Frontend` directory:
```bash
cd Frontend
npm run dev
```
Vite will start the client dev server (typically at `http://localhost:5173`).

### 3. Open the Application
Open your browser and navigate to:
```
http://localhost:5173
```

### 4. Create an Initial Admin User
You can register an initial account through the UI onboarding modal or via a REST client (such as Postman or curl):
```bash
curl -X POST http://localhost:5000/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{"name": "System Administrator", "email": "admin@rms.com", "password": "AdminPassword123", "role": "admin"}'
```

---

## 📡 API Reference Overview

All API endpoints are prefixed with `/api`. Protected routes require the JWT token passed in the `Authorization` request header.

| Module | Method | Endpoint | Access | Description |
| :--- | :--- | :--- | :--- | :--- |
| **Auth** | `POST` | `/api/auth/register` | Public | Register a new user account |
| **Auth** | `POST` | `/api/auth/login` | Public | Authenticate and obtain JWT token |
| **Users** | `GET` | `/api/users` | Admin | Retrieve all registered users |
| **Users** | `GET` | `/api/users/:id` | Authenticated | Retrieve user by ID |
| **Users** | `PUT` | `/api/users/:id` | Admin | Update user details or role |
| **Users** | `DELETE`| `/api/users/:id` | Admin | Remove user account |
| **Resources** | `GET` | `/api/resources` | Authenticated | List all resources with populated details |
| **Resources** | `POST` | `/api/resources` | Admin | Create a new resource |
| **Resources** | `PUT` | `/api/resources/:id` | Admin | Update resource details |
| **Resources** | `DELETE`| `/api/resources/:id` | Admin | Remove a resource |
| **Types** | `GET` | `/api/resource-types` | Authenticated | List all resource categories |
| **Types** | `POST` | `/api/resource-types` | Admin | Create resource category |
| **Buildings** | `GET` | `/api/buildings` | Authenticated | List all buildings |
| **Buildings** | `POST` | `/api/buildings` | Admin | Register a new building |
| **Bookings** | `GET` | `/api/bookings` | Authenticated | View bookings |
| **Bookings** | `POST` | `/api/bookings` | Authenticated | Submit new reservation request |
| **Bookings** | `PUT` | `/api/bookings/:id/status`| Admin | Approve or reject reservation |
| **Maintenance**| `GET` | `/api/maintenance` | Authenticated | List maintenance issues |
| **Maintenance**| `POST` | `/api/maintenance` | Authenticated | Report an issue / request service |
| **Maintenance**| `PUT` | `/api/maintenance/:id/status`| Admin | Update maintenance progress |
| **Storage** | `GET` | `/api/storage` | Authenticated | View storage allocations |
| **Cupboards** | `GET` | `/api/cupboards` | Authenticated | List cupboards per room |
| **Shelves** | `GET` | `/api/shelves` | Authenticated | List shelves and capacities |

---

## 🔮 Future Roadmap

- [ ] **Automated Email & Push Notifications**: Instant alerts to users when bookings are approved, rejected, or when maintenance is scheduled.
- [ ] **Calendar Synchronization**: Export confirmed bookings directly to Google Calendar, Microsoft Outlook, or Apple iCal (`.ics`).
- [ ] **Dynamic QR Code Check-in**: Generate unique QR codes for each physical room and cupboard for instantaneous status check and mobile check-in.
- [ ] **Recurring Bookings**: Support recurring weekly lecture/meeting schedules with conflict detection.
- [ ] **Dark Mode & Theming**: Integrated theme switching matching system preferences.
- [ ] **Automated Testing Suite**: Full unit and integration test coverage using Jest, Vitest, and Supertest.
- [ ] **Docker Containerization**: Multi-container `docker-compose` setup for one-click development and production deployments.

---

## 📄 License

This project is licensed under the [ISC License](LICENSE).
"# resource-management-system" 
