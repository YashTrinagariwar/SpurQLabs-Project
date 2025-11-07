
# Candidate Submission App

A MERN stack application to submit candidate details, upload resume, and record a short video. The app supports review, edit, and form validation, with file storage in MongoDB GridFS.

## Features

* Fill candidate details (First Name, Last Name, Position, Current Position, Experience).
* Upload resume as PDF.
* Record video and save blob to backend.
* Review page with downloadable resume and video preview.
* Edit candidate info or re-record video.
* Form validation with toast notifications.
* File storage in MongoDB using GridFS.
* Responsive and user-friendly interface.

## Prerequisites

* React Js - for Frontend Part
* Bootstrap for UI
* Node.js v18+
* MongoDB
* npm

---

## Backend Setup

1. Go to the `backend` folder:
cd backend

2.Install dependencies:
npm install

3.Create a `.env` file in the backend root with the following:
PORT=5000
MONGODB_URL=<your_mongoDb_url_string>

4.Run the backend:
npm run dev

Backend runs on `http://localhost:5000`.

---

## Frontend Setup

1. Go to the `frontend` folder:
cd frontend

2.Install dependencies:
npm install

3.Start the frontend:
npm start

Frontend runs on `http://localhost:3000`.

---

## Usage

1. Open the WebApp in browser.
2. Fill candidate details and upload resume.
3. Click **Next** to record a video.
4. Review your submission, download resume, or re-record video.
5. Click **Submit** to send data to backend.
6. Toast notifications will appear on success or failure.

---

## Folder Structure

project-root/
├── backend/          # Node.js + Express backend
├── frontend/         # React frontend
├── README.md         # This file
