

# 🎓 UENR Student Information System App (UENR SIS)

## 📌 Overview

The **UENR AIM App** is a **mobile application** built with **React Native** and powered by a **Django REST API backend**.
It is inspired by the **KNUST AIM App** but customized for the **University of Energy and Natural Resources (UENR)**.

The app allows students to conveniently **access, manage, and monitor their academic records** anytime, anywhere.

## 🚀 Features

* **Student Authentication** – Secure login using student credentials.
* **Course Registration** – Add and drop courses within the semester.
* **Grades & Results** – View semester results and GPA/CGPA calculations.
* **Class Timetable** – Access personalized timetables for the semester.
* **Fee Payment Tracking** – Check outstanding balances and payment history.
* **Notices & Announcements** – Stay updated with university communications.
* **Profile Management** – Update personal and academic information.
* **Offline Support** – Access cached academic data without internet.

---

## 🛠 Tech Stack

### **Frontend (Mobile)**

* **Framework:** React Native (Expo/CLI)
* **State Management:** Redux / Context API
* **Navigation:** React Navigation
* **API Calls:** Axios / Fetch API

### **Backend (API)**

* **Framework:** Django + Django REST Framework (DRF)
* **Database:** PostgreSQL / MySQL
* **Authentication:** JWT Authentication

## ⚙️ Installation & Setup

### 1️⃣ Clone the Repositories

```bash
# Frontend
git clone https://github.com/yourusername/uenr-aim-app.git
cd uenr-aim-app

# Backend
git clone https://github.com/yourusername/uenr-aim-api.git
cd uenr-aim-api
```

### 2️⃣ Backend Setup

```bash
# Create & activate virtual environment
python -m venv venv
source venv/bin/activate   # Mac/Linux
venv\Scripts\activate      # Windows

# Install dependencies
pip install -r requirements.txt

# Run migrations
python manage.py migrate

# Start server
python manage.py runserver
```

### 3️⃣ Frontend Setup

```bash
# Install dependencies
npm install

# Start app
npm start
```

---

## 🔗 API Endpoints (Examples)

| Method | Endpoint               | Description            |
| ------ | ---------------------- | ---------------------- |
| POST   | /api/auth/login/       | User login             |
| GET    | /api/courses/          | Get courses            |
| POST   | /api/courses/register/ | Register for a course  |
| GET    | /api/results/          | Fetch academic results |
| GET    | /api/fees/             | Check fee balance      |


## ⚠️ Disclaimer

This app is **not officially affiliated** with the University of Energy and Natural Resources (UENR).
It is a **student-developed project** for academic and demonstration purposes.

