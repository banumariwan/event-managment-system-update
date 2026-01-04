🎯 Event Management System (Fullstack)

A production-ready fullstack web application built with Django REST Framework and React, featuring JWT authentication, CRUD operations, and a protected dashboard.

This project demonstrates real-world fullstack skills including API design, authentication, frontend state management, and clean project structure.

🚀 Features
✅ Authentication & Security

JWT Authentication (Access & Refresh tokens)

Protected routes (frontend & backend)

Secure API access using Bearer tokens

Logout & session handling

✅ Event Management (CRUD)

Create events

View event list

Edit existing events

Delete events with confirmation

Real-time UI updates

✅ Frontend

React with hooks (useState, useEffect)

Axios API layer with interceptors

Protected routing using React Router

Clean component-based architecture

✅ Backend

Django REST Framework (DRF)

JWT authentication using djangorestframework-simplejwt

Permission-based API protection

Admin panel for management

🧱 Tech Stack
Frontend

React

React Router

Axios

JavaScript (ES6+)

HTML5 / CSS3

Backend

Python

Django

Django REST Framework

Simple JWT

SQLite (development)

📁 Project Structure
event-managment-system-update/
│
├── backend/
│   ├── backend/
│   │   ├── settings.py
│   │   ├── urls.py
│   │   └── ...
│   ├── events/
│   │   ├── models.py
│   │   ├── views.py
│   │   ├── serializers.py
│   │   └── urls.py
│   └── manage.py
│
├── frontend/
│   ├── src/
│   │   ├── api/
│   │   ├── components/
│   │   ├── pages/
│   │   ├── utils/
│   │   ├── App.js
│   │   └── main.jsx
│   └── package.json
│
└── README.md

⚙️ Setup Instructions
🔹 Backend Setup
cd backend
python -m venv .venv
.venv\Scripts\activate
pip install -r requirements.txt
python manage.py migrate
python manage.py createsuperuser
python manage.py runserver


Backend runs at:

http://127.0.0.1:8000/

🔹 Frontend Setup
cd frontend
npm install
npm run dev


Frontend runs at:

http://localhost:3000/

🔐 Authentication Flow

User logs in via /login

Backend returns JWT access & refresh tokens

Tokens stored in localStorage

Axios interceptor attaches token to requests

Protected routes block unauthorized access

📡 API Endpoints
Method	Endpoint	Description
POST	/api/token/	Login (JWT)
POST	/api/refresh/	Refresh token
GET	/api/events/	List events
POST	/api/events/	Create event
PUT	/api/events/:id/	Update event
DELETE	/api/events/:id/	Delete event
🧪 Development Status

✔ Core CRUD completed
✔ JWT authentication implemented
✔ Protected routes working
🔜 Role-based access (Admin / User)
🔜 Deployment (Render + Vercel)
🔜 Pagination, search, filters

🎯 Why This Project Matters

This project demonstrates:

Real-world authentication flows

Secure API consumption

Clean React architecture

Backend permission handling

Fullstack debugging & integration skills

Built as part of a job-ready fullstack roadmap.

👤 Author

Banu Mariwan
Fullstack Developer (Django + React)

GitHub: https://github.com/banumariwan

⭐ How to Use This Repo

Clone it

Run backend & frontend

Login using superuser or created user

Manage events securely
