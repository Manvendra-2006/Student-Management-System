<div align="center">

# 🎓 Student Management System

### A fully functional Admin Dashboard to manage students and courses
*Built with React.js • JSON Server • CSS • React Toastify*

![Language](https://img.shields.io/badge/Language-JavaScript-yellow?style=for-the-badge&logo=javascript)
![Framework](https://img.shields.io/badge/Framework-React.js-61DAFB?style=for-the-badge&logo=react)
![API](https://img.shields.io/badge/API-JSON_Server-green?style=for-the-badge)
![Status](https://img.shields.io/badge/Status-Active-brightgreen?style=for-the-badge)

</div>

---

## 📌 About This Project

**Student Management System** ek complete Admin Dashboard hai jo student data ko easily manage karne ke liye banaya gaya hai. Isme admin students ko add, edit, delete kar sakta hai aur ek clean dashboard par saari information dekh sakta hai.

> 💡 *"Simple UI, powerful features — student data management made easy."*

---

## ✨ Features

- 🔐 **Admin Login** — Secure authentication with protected routes
- 📊 **Dashboard Overview** — Total students & total courses at a glance
- ➕ **Add Student** — Add new students via a clean form
- ✏️ **Edit Student** — Update existing student information
- 🗑️ **Delete Student** — Remove students from the system
- 📋 **Student List** — View all enrolled students in one place
- 🔔 **Toast Notifications** — Real-time feedback using React Toastify
- 🌐 **REST API** — JSON Server as mock backend

---

## 🛠️ Tech Stack

| Technology | Purpose |
|---|---|
| ⚛️ React.js | Frontend UI |
| ⚡ Vite | Build Tool |
| 🎨 CSS | Styling |
| 🗄️ JSON Server | Mock REST API |
| 🔔 React Toastify | Notifications |
| 🔑 Context API | Auth State Management |

---

## 📁 Folder Structure

```
student-management-system/
│
├── public/
│   └── vite.svg
│
├── src/
│   ├── Auth/
│   │   └── Login.jsx               # Admin login page
│   │
│   ├── AuthProvider/
│   │   └── AuthProvider.jsx        # Context API for auth state
│   │
│   ├── Components/
│   │   ├── AddStudent.jsx          # Add new student form
│   │   ├── DashBoard.jsx           # Main admin dashboard
│   │   └── StudentList.jsx         # List of all students
│   │
│   ├── Data/
│   │   └── db.json                 # JSON Server database
│   │
│   ├── Others/
│   │   ├── CoursesList.jsx         # Courses listing component
│   │   ├── Edit.jsx                # Edit student details
│   │   ├── Form.jsx                # Reusable form component
│   │   ├── Header.jsx              # App header/navbar
│   │   └── TotalNoStudent.jsx      # Student count widget
│   │
│   ├── assets/                     # Static assets (images, icons)
│   ├── App.css                     # Global app styles
│   ├── App.jsx                     # Root component & routing
│   ├── index.css                   # Base CSS reset
│   └── main.jsx                    # React entry point
│
├── .gitignore
├── README.md
├── eslint.config.js
├── index.html
├── package-lock.json
├── package.json
└── vite.config.js
```

---

## 🚀 Getting Started

### Prerequisites

Make sure you have the following installed:
- [Node.js](https://nodejs.org/) (v16 or above)
- npm

### Installation & Setup

```bash
# 1. Clone the repository
git clone https://github.com/your-username/Student-Management-System.git

# 2. Navigate into the project folder
cd student-management-system

# 3. Install dependencies
npm install

# 4. Install JSON Server globally (if not already installed)
npm install -g json-server

# 5. Start JSON Server (runs on port 3000)
json-server --watch src/Data/db.json --port 3000

# 6. In a new terminal, start the React app
npm run dev
```

> ⚠️ **Note:** Run JSON Server and the React app in **two separate terminals** simultaneously.

---

## 🖥️ Pages & Components

| Component | Route | Description |
|---|---|---|
| `Login.jsx` | `/login` | Admin login screen |
| `DashBoard.jsx` | `/dashboard` | Overview with stats |
| `StudentList.jsx` | `/students` | All students table |
| `AddStudent.jsx` | `/add` | Add new student |
| `Edit.jsx` | `/edit/:id` | Edit student by ID |

---

## 📊 Dashboard Overview

The Admin Dashboard displays:
- 👨‍🎓 **Total Number of Students** enrolled
- 📚 **Total Number of Courses** available
- Quick access to **Add**, **Edit**, and **Delete** operations

---

## 🔔 Notifications

React Toastify is used for real-time feedback:
- ✅ Success — when a student is added or updated
- ❌ Error — when an action fails
- 🗑️ Info — when a student is deleted

---

## 📬 Connect With Me

<div align="center">

[![LinkedIn](https://img.shields.io/badge/LinkedIn-Connect-blue?style=for-the-badge&logo=linkedin)](https://linkedin.com/in/your-profile)
[![GitHub](https://img.shields.io/badge/GitHub-Follow-black?style=for-the-badge&logo=github)](https://github.com/your-username)

</div>

---

<div align="center">

### ⭐ If this project helped you, please give it a star!
*Made with ❤️ and lots of ☕ — Happy Coding!*

</div>
