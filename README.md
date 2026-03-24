# Exam Admit Card Generator System

A modern, full-stack application for NIST University to manage exam admit card applications, approvals, and PDF generation.

## Tech Stack
- **Frontend:** Vanilla HTML5, CSS3, JavaScript (ES6+), Lucide Icons, jsPDF
- **Backend:** Node.js, Express, Mongoose
- **Database:** MongoDB
- **UI:** Custom Glassmorphism CSS

## Features
- **Student Panel:** Book admit cards with a premium form.
- **Admin Panel:** 
  - Manage applications (Approve/Reject).
  - Configure Exam Setup (University, Semester, Schedule).
  - Control Booking (Enable/Disable).
  - Secure Login.
- **Download Portal:** Students login with Registration Number to download their approved admit card PDF.

## Setup Instructions

### Prerequisites
- Node.js installed
- MongoDB installed and running locally

### 1. Installation
1. Open a terminal in the root folder.
2. Run `npm run install-all`.

### 2. Running the App
1. Run `npm start`.
2. Access the app at `http://localhost:5000`.

### 3. Admin Credentials
- **Username:** `admin`
- **Password:** `admin123`


### 4. Student Download Credentials
- **Username:** Registration Number
- **Password:** `registrationnumber@nist` (Auto-generated on approval)

## Folder Structure
- `/server`: Node.js API with Mongoose models.
- `/client`: React frontend with Vite.
