# Smart City: Real-Time Pothole Detection & Management System

A modern, responsive web application designed to bridge the gap between citizens and municipal authorities. It enables citizens to report road hazards (potholes) in real-time with automatic location mapping and image evidence, while providing municipal officers with region-restricted dashboards to monitor, prioritize, and manage repairs.

---

## 🚀 Key Features

### 👤 Citizen Portal
- **Interactive Reporting Form**: Upload photos of road hazards directly from the scene.
- **Automatic Geolocation Mapping**: Automatically captures the citizen's exact latitude and longitude coordinates using the browser's Geolocation API.
- **Region-Specific Routing**: Reports are categorized under designated city zones (e.g., *New Town*, *Salt Lake*, *Bidhannagar*) for targeted municipal action.
- **Report History Dashboard**: Citizens can view and track the progress of their submitted pothole reports.

### 👮 Authority Dashboard (Municipal Officers)
- **Role-Based Security**: Authority accounts are restricted by security guards and require a designated municipal region upon registration.
- **Region-Restricted Dashboards**: Authorities *only* view, track, and update pothole reports within their assigned municipal area.
- **Real-Time Analytics & KPI Cards**:
  - 📊 Total Reports submitted in their region.
  - ⏳ Pending Review count.
  - 🛠️ In-Progress repairs.
  - ✅ Resolved/Fixed hazards.
- **Status Workflows**: Interactive controls allowing authorities to progress reports from `Pending` ➔ `In Progress` ➔ `Fixed`.

---

## 🛠️ Technology Stack

### Frontend
- **Framework**: React (v19) + Vite (for lightning-fast hot module replacement)
- **Routing**: React Router DOM (v7)
- **HTTP Client**: Axios (configured with credentials for secure cross-origin cookie-based auth)
- **Styles**: Custom CSS3 design with modern typography, glassmorphism, responsive grids, and transitions.

### Backend
- **Server**: Node.js + Express
- **Database**: MongoDB Atlas + Mongoose ODM
- **Authentication**: JWT (JSON Web Tokens) sent and stored securely via client-side `HttpOnly` cookie parser, preventing XSS and CSRF.
- **Storage Service**: Multer (file parsing) + ImageKit SDK (for hosting and serving optimized images).

---

## 📂 Project Directory Structure

```text
PotholeDetectionManagementSystem/
├── Backend/
│   ├── src/
│   │   ├── config/             # Database connection setup
│   │   │   └── db.js
│   │   ├── controllers/        # Handles API request logic (Auth & Pothole queries)
│   │   │   ├── auth.controller.js
│   │   │   └── pothole.controller.js
│   │   ├── middleware/         # Security & Upload guards
│   │   │   ├── auth.middleware.js
│   │   │   ├── role.middleware.js
│   │   │   └── upload.middleware.js
│   │   ├── models/             # Mongoose schemas
│   │   │   ├── blacklist.model.js
│   │   │   ├── pothole.model.js
│   │   │   └── user.model.js
│   │   ├── routes/             # Express routing
│   │   │   ├── auth.routes.js
│   │   │   └── pothole.routes.js
│   │   ├── services/           # External integration services (ImageKit)
│   │   │   └── storage.service.js
│   │   └── app.js              # Express app initialization & CORS rules
│   ├── .env.example            # Environment variables template
│   ├── server.js               # Application entry point (Listens on port 3000)
│   └── package.json
│
├── Frontend/
│   ├── public/                 # Static SVG icons and favicon
│   ├── src/
│   │   ├── api/                # Axios instances and API services
│   │   ├── components/         # Reusable UI elements (Cards, Navbars, Route Guards)
│   │   ├── context/            # React AuthContext (Session recovery)
│   │   ├── hooks/              # Custom React hooks (useAuth)
│   │   ├── pages/              # Page layouts (Dashboard, Report, Login, Register)
│   │   ├── routes/             # App routing config
│   │   ├── styles/             # Modular CSS stylesheet system
│   │   ├── App.jsx
│   │   ├── index.css
│   │   └── main.jsx
│   ├── index.html
│   ├── package.json
│   └── vite.config.js
│
└── .gitignore                  # Root Git ignore configuration
```

---

## ⚙️ How the System Works

```mermaid
sequenceDiagram
    autonumber
    actor Citizen as Citizen User
    actor Authority as Municipal Authority
    participant Client as React Frontend
    participant Server as Express Backend
    participant DB as MongoDB
    participant ImageKit as ImageKit Cloud

    Note over Citizen, Client: Reporting Phase
    Citizen->>Client: Upload photo, select region & submit report
    Client->>Client: Capture GPS coordinates via Geolocation API
    Client->>Server: Send multipart/form-data POST /api/potholes/report
    Server->>ImageKit: Upload evidence image binary
    ImageKit-->>Server: Return optimized secure image URL
    Server->>DB: Save pothole report (coords, status="pending", region, image URL)
    DB-->>Server: Confirm write
    Server-->>Client: Return success response
    Client-->>Citizen: Show "Pothole reported successfully!"

    Note over Authority, DB: Management Phase
    Authority->>Client: Log in as "Authority" (assigned to "Salt Lake")
    Client->>Server: Request GET /api/potholes/all & GET /api/potholes/stats
    Server->>Server: Inspect JWT & check Authority region
    Server->>DB: Fetch potholes & stats WHERE region = "Salt Lake"
    DB-->>Server: Return matching records
    Server-->>Client: Respond with Salt Lake data
    Client-->>Authority: Render KPI cards & custom pothole grid
    Authority->>Client: Click "Set to In Progress" or "Set to Fixed"
    Client->>Server: Send PUT /api/potholes/status/:id (new status)
    Server->>DB: Update report status
    DB-->>Server: Confirm update
    Server-->>Client: Respond with updated details
    Client-->>Authority: Re-fetch dashboard stats & update card view
```

---

## 🛠️ Local Setup and Configuration

### Prerequisites
- [Node.js](https://nodejs.org/) installed (v18+ recommended)
- A running [MongoDB Atlas](https://www.mongodb.com/cloud/atlas) cluster (or local MongoDB database)
- An [ImageKit.io](https://imagekit.io/) account (free tier) for image storage

---

### 1. Backend Setup

1. Open a terminal and navigate to the `Backend` directory:
   ```bash
   cd Backend
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Create your `.env` configuration file by duplicating the template:
   ```bash
   cp .env.example .env
   ```

4. Open `.env` and fill in your custom credentials:
   ```env
   MONGO_URI=your_mongodb_atlas_connection_string
   JWT_SECRET=any_long_random_hash_key_for_signing_tokens
   IMAGEKIT_PUBLIC_KEY=your_imagekit_public_key
   IMAGEKIT_PRIVATE_KEY=your_imagekit_private_key
   IMAGEKIT_URL_ENDPOINT=your_imagekit_url_endpoint
   ```

5. Start the server (runs on `http://localhost:3000`):
   ```bash
   npm start
   ```
   *(Ensure you have a start script mapped to `node server.js` or run `node server.js` directly)*

---

### 2. Frontend Setup

1. Open a new terminal and navigate to the `Frontend` directory:
   ```bash
   cd ../Frontend
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Start the Vite development server (runs on `http://localhost:5173`):
   ```bash
   npm run dev
   ```

4. Open your browser and navigate to `http://localhost:5173` to interact with the application.

---

## 🔒 Security Practices Built-in
- **Password Hashing**: User passwords are securely hashed using `bcryptjs` before storage.
- **HttpOnly Cookies**: Authentication JWTs are stored inside `HttpOnly` and `Secure` (in production) cookies to mitigate Cross-Site Scripting (XSS) risks.
- **Route Guards**: Custom `ProtectedRoute.jsx` component prevents unauthorized access to page routes, redirecting unauthenticated users to the Login portal and protecting dashboards from role violations.
- **Strict Region-Based DB Queries**: Database filters are applied directly to the query level inside backend controllers (`req.user.region`), preventing unauthorized cross-region data queries.
