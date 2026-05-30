# API Documentation - Pothole Detection & Management System

Base URL: `/api`

## Authentication (`/auth`)

### 1. Register
- **URL**: `/api/auth/register`
- **Method**: `POST`
- **Body**: `{ username, email, password, role }` (role: "user" | "authority")

### 2. Login
- **URL**: `/api/auth/login`
- **Method**: `POST`
- **Body**: `{ username/email, password }`

### 3. Logout
- **URL**: `/api/auth/logout`
- **Method**: `POST`
- **Auth**: Required

---

## Potholes (`/potholes`)

### 1. Report Pothole (User Only)
- **URL**: `/api/potholes/report`
- **Method**: `POST`
- **Auth**: Required (Role: "user")
- **Body** (form-data):
    - `image`: File (Required)
    - `description`: String
    - `severity`: String ("minor" | "moderate" | "severe")
    - `lat`: Number
    - `lng`: Number

### 2. Get All Potholes (Authority Only)
- **URL**: `/api/potholes/`
- **Method**: `GET`
- **Auth**: Required (Role: "authority")

### 3. Update Pothole Status (Authority Only)
- **URL**: `/api/potholes/:id/status`
- **Method**: `PUT`
- **Auth**: Required (Role: "authority")
- **Body**: `{ status }` ("pending" | "in_progress" | "fixed")

### 4. Get Dashboard Stats (Authority Only)
- **URL**: `/api/potholes/stats/summary`
- **Method**: `GET`
- **Auth**: Required (Role: "authority")
- **Response**: `{ total, pending, inProgress, fixed }`
