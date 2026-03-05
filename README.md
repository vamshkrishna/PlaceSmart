# 🎓 PlaceSmart – AI Based Placement Management System

PlaceSmart is an **AI-powered placement platform** designed to simplify and automate the campus recruitment process.
It allows students to upload resumes, extracts their skills using an AI service, and matches them with suitable job opportunities.

The system also provides an **admin dashboard to manage job postings and track student applications with analytics**.

---

# 🚀 Key Features

## 👨‍🎓 Student Features

* Student registration and login
* Resume upload
* AI-based skill extraction
* View all available jobs
* Automatic eligibility checking
* Apply for jobs
* Track applied jobs
* Personal dashboard with profile details

---

## 🏢 Admin Features

* Admin login
* Create job postings
* View student applications
* Company-wise application analytics
* Placement dashboard

---

## 🤖 AI Features

* Resume parsing
* Automatic skill extraction
* Job eligibility matching

---

# 🏗️ System Architecture

```
Student / Admin (Browser)
        │
        ▼
   React Frontend
        │
        ▼
 Node.js + Express API
        │
        ▼
      MongoDB
        │
        ▼
 AI Resume Service (Python + Flask)
```

### Architecture Explanation

* **React Frontend** → User interface for students and admin
* **Node.js Backend** → Handles APIs, authentication, and job management
* **MongoDB Database** → Stores users, jobs, resumes, and applications
* **AI Service** → Extracts skills from uploaded resumes

---

# 📸 System Modules

### 🎓 Student Dashboard

Students can:

* Upload resume
* View skills extracted by AI
* Browse job opportunities
* Apply for eligible jobs

---

### 🏢 Admin Dashboard

Admin can:

* Create job postings
* View student applications
* Monitor placement analytics

---

### 📄 Resume Upload & Skill Extraction

Students upload resumes and the AI service extracts skills such as:

* Python
* Machine Learning
* MongoDB
* JavaScript
* React

---

### 📊 Application Analytics

Admin dashboard shows:

* Total applications
* Company-wise application statistics

---

# 🛠️ Technologies Used

## Frontend

* React.js
* Axios
* React Router
* Framer Motion
* Recharts

---

## Backend

* Node.js
* Express.js
* MongoDB
* Mongoose
* JWT Authentication
* Multer (file upload)

---

## AI Service

* Python
* Flask
* Resume skill extraction

---

# 📂 Project Structure

```
PlaceSmart
│
├── backend
│   ├── controllers
│   ├── models
│   ├── routes
│   ├── middleware
│   └── server.js
│
├── frontend
│   ├── src
│   │   ├── pages
│   │   ├── components
│   │   ├── services
│   │   └── styles
│
├── ai-service
│   ├── app.py
│   └── requirements.txt
│
└── README.md
```

---

# ⚙️ Installation Guide

## 1️⃣ Clone Repository

```
git clone https://github.com/yourusername/PlaceSmart.git
cd PlaceSmart
```

---

## 2️⃣ Backend Setup

```
cd backend
npm install
npm start
```

Backend runs on:

```
http://localhost:5000
```

---

## 3️⃣ Frontend Setup

```
cd frontend
npm install
npm start
```

Frontend runs on:

```
http://localhost:3000
```

---

## 4️⃣ AI Service Setup

```
cd ai-service
pip install -r requirements.txt
python app.py
```

AI service runs on:

```
http://127.0.0.1:8000
```

---

# 📊 Core Modules

* Authentication System
* Resume Upload & AI Skill Extraction
* Job Management System
* Eligibility Matching Engine
* Job Application System
* Admin Analytics Dashboard

---

# 📈 Future Enhancements

* Resume ranking system
* Interview scheduling
* Email notifications
* AI-based candidate scoring

---

# 👨‍💻 Author

**Vamshi Krishna**


AI-Based Placement Management System
