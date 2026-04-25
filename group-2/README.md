# EduRegister – Student Registration System
### Group 2 | Solution Approach 2 – Modern Responsive Design

---

## Project Overview

EduRegister is a **modern, responsive Student Registration System** featuring a polished landing page and a full RESTful CRUD API built with Express.js. Group 2's solution focuses on an elevated UI/UX compared to Group 1, using blue/purple gradients, card-based layouts, hover animations, and a fully responsive design.

---

## Folder Structure

```
group-2/
├── frontend/
│   ├── index.html          # Landing page (8 sections)
│   └── style.css           # Modern responsive styles
├── backend/
│   ├── server.js           # Express.js entry point
│   ├── package.json        # Dependencies & scripts
│   └── routes/
│       └── students.js     # CRUD route handlers
├── postman/
│   └── group-2-postman-collection.json
└── README.md
```

---

## Frontend

**File:** `frontend/index.html` + `frontend/style.css`

### Sections
| # | Section | Description |
|---|---------|-------------|
| 1 | Navbar | Fixed, scroll-aware navigation with hamburger menu |
| 2 | Hero | Full-viewport hero with animated dashboard card and floating stat cards |
| 3 | Stats | Animated counters for key platform metrics |
| 4 | Features | 6-card feature grid with a highlighted "Most Popular" card |
| 5 | Student Preview | Live filterable/searchable table with Add Student modal |
| 6 | How It Works | 3-step process cards |
| 7 | Contact | Split-layout form with contact details |
| 8 | Footer | Multi-column footer with social links |

### Design Highlights
- White background with **blue (#2563eb) + purple (#7c3aed)** gradient accents
- Rounded pill buttons with shadow and hover lift effects
- Cards with subtle borders, shadows, and hover transforms
- `Inter` font family for a clean, modern look
- Fully **responsive** — mobile, tablet, and desktop
- Scroll-reveal animations using `IntersectionObserver`
- Animated stat counters on scroll

### How to View
Simply open `frontend/index.html` in any modern browser — no build step required.

---

## Backend API

**Stack:** Node.js + Express.js  
**Port:** `3000` (default)

### Prerequisites
- Node.js v16 or higher installed

### Setup & Run

```bash
# Navigate to the backend folder
cd group-2/backend

# Install dependencies
npm install

# Start the server (production)
npm start

# Start with auto-reload (development)
npm run dev
```

The API will be available at: `http://localhost:3000`

---

## API Endpoints

Base URL: `http://localhost:3000`

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/students` | Retrieve all students |
| POST | `/api/students` | Create a new student |
| GET | `/api/students/:id` | Retrieve a single student |
| PUT | `/api/students/:id` | Update a student (partial or full) |
| DELETE | `/api/students/:id` | Delete a student |

### Query Parameters (GET /api/students)
| Parameter | Example | Description |
|-----------|---------|-------------|
| `status` | `?status=Enrolled` | Filter by status |
| `program` | `?program=Computer` | Filter by program (partial match) |

---

## Student Object

```json
{
  "id": 1,
  "fullName": "Aisha Kamara",
  "email": "aisha.kamara@eduregister.com",
  "studentNumber": "STU-2024-001",
  "program": "Computer Science",
  "yearOfStudy": "Year 2",
  "status": "Enrolled"
}
```

**Allowed values:**
- `yearOfStudy`: `Year 1`, `Year 2`, `Year 3`, `Year 4`
- `status`: `Enrolled`, `Pending`, `Inactive`

---

## Example API Requests

### Create a Student
```bash
curl -X POST http://localhost:3000/api/students \
  -H "Content-Type: application/json" \
  -d '{
    "fullName": "Grace Ofosu",
    "email": "grace.ofosu@school.edu",
    "studentNumber": "STU-2024-006",
    "program": "Information Systems",
    "yearOfStudy": "Year 1",
    "status": "Enrolled"
  }'
```

### Update a Student
```bash
curl -X PUT http://localhost:3000/api/students/2 \
  -H "Content-Type: application/json" \
  -d '{ "status": "Enrolled", "yearOfStudy": "Year 3" }'
```

### Delete a Student
```bash
curl -X DELETE http://localhost:3000/api/students/5
```

---

## Postman Collection

**File:** `postman/group-2-postman-collection.json`

### How to Import
1. Open **Postman**
2. Click **Import** (top-left)
3. Select `group-2-postman-collection.json`
4. The collection **"Group 2 – EduRegister CRUD API"** will appear
5. Set the `baseUrl` variable to `http://localhost:3000` (already pre-configured)
6. Start the backend server and run each request

### Included Requests
- GET / – Health Check
- GET /api/students – All students
- GET /api/students?status=Enrolled – Filter by status
- GET /api/students?program=Computer – Filter by program
- GET /api/students/:id – Single student
- POST /api/students – Create student (with validation error & conflict examples)
- PUT /api/students/:id – Update student
- DELETE /api/students/:id – Delete student (with 404 example)

---

## Group 2 Members

| Name | Role | Student No. |
|------|------|-------------|
| _(Member 1)_ | Group Leader / Backend | _(STU-XXXX)_ |
| _(Member 2)_ | Frontend Developer | _(STU-XXXX)_ |
| _(Member 3)_ | API & Testing | _(STU-XXXX)_ |
| _(Member 4)_ | Design & Documentation | _(STU-XXXX)_ |

> **Note:** Only members who actively contributed should have their names included in the final submission.

---

## What Differentiates Group 2

| Feature | Group 1 | **Group 2** | Group 3 |
|---------|---------|------------|---------|
| Design style | Simple/basic | **Modern responsive** | Dashboard/advanced |
| Animations | Minimal | **Scroll reveal + counters** | Advanced |
| Layout | Basic HTML | **CSS Grid + Flexbox** | Framework-based |
| Interactivity | Low | **Live filter + modal** | High |
| Responsiveness | Partial | **Full (mobile-first)** | Full |

---

*Built with by Group 2 – April 2026*
