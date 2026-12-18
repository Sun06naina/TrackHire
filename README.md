# TrackHire – Job Application Tracker

TrackHire is a MERN stack web application that helps job seekers organize, monitor, and manage their job applications from one dashboard.

## Features

- Add new job applications.
- View all saved applications.
- Edit existing application details.
- Delete applications.
- Search by company, role, or location.
- Filter applications by status.
- Dashboard statistics for application progress.
- Visual application status chart.
- Export application records to CSV.
- Backend validation and error handling.

## Technologies Used

**Frontend**
- React.js
- JavaScript
- HTML5
- CSS3
- Axios
- Recharts

**Backend**
- Node.js
- Express.js

**Database**
- MongoDB
- Mongoose

**Development Tools**
- Visual Studio Code
- Postman
- Git and GitHub
- Code0 VS Code Extension

## Project Structure

```text
TrackHire/
├── client/
│   └── src/
│       ├── services/
│       │   └── api.js
│       ├── utils/
│       │   └── exportCSV.js
│       ├── App.jsx
│       ├── App.css
│       └── main.jsx
│
├── server/
│   ├── config/
│   │   └── db.js
│   ├── controllers/
│   │   └── applicationController.js
│   ├── models/
│   │   └── Application.js
│   ├── routes/
│   │   └── applicationRoutes.js
│   ├── .gitignore
│   ├── package.json
│   └── server.js
│
├── postman/
├── screenshots/
│   ├── dashboard.png
│   ├── applications.png
│   └── add-application.png
│
├── README.md
└── CODE0.USAGE.md
```

## Installation and Setup

### 1. Clone the Repository

```bash
git clone https://github.com/Sun06naina/TrackHire.git
cd TrackHire
```

### 2. Backend Setup

Open a terminal and run:

```bash
cd server
npm install
```

Create a `.env` file inside the server folder:

```env
PORT=5000
MONGO_URI=mongodb://127.0.0.1:27017/trackhire
```

Start the backend:

```bash
npm run dev
```

Backend URL: `http://localhost:5000`

### 3. Frontend Setup

Open another terminal:

```bash
cd client
npm install
npm run dev
```

Frontend URL: `http://localhost:5173`

**Note:** Make sure MongoDB is running before starting the backend.

## API Endpoints

Base URL: `http://localhost:5000/api/applications`

| Method | Endpoint | Description |
|---|---|---|
| GET | `/` | Get all applications |
| GET | `/:id` | Get application by ID |
| POST | `/` | Create an application |
| PUT | `/:id` | Update an application |
| DELETE | `/:id` | Delete an application |

## Application Statuses

TrackHire supports the following application statuses:

- Applied
- Interview
- Selected
- Rejected

## Database

MongoDB stores the following application details:

- Company name
- Job role
- Location
- Package
- Application status
- Applied date
- Job link
- Notes

## Screenshots

### Dashboard

![TrackHire Dashboard](screenshots/dashboard.png)

### Applications

![Applications Table](screenshots/applications.png)

### Add Application

![Add Application Form](screenshots/add-application.png)

## System Architecture

```mermaid
flowchart TD
    A[User] --> B[React Frontend]
    B --> C[Axios API Requests]
    C --> D[Express.js REST API]
    D --> E[Application Controller]
    E --> F[Mongoose Model]
    F --> G[(MongoDB Database)]
    G --> F
    F --> E
    E --> D
    D --> C
    C --> B
```

## Application Workflow

1. The user interacts with the React frontend.
2. Axios sends HTTP requests to the Express backend.
3. Express routes direct requests to the application controller.
4. The controller performs database operations using Mongoose.
5. MongoDB stores and retrieves application records.
6. The backend sends responses to the frontend.
7. The frontend updates the dashboard with the latest information.

## Future Enhancements

- User authentication and authorization.
- Application reminders.
- Advanced sorting and date filters.
- Cloud deployment.
- Advanced analytics.

## Author

Mogasala Sunaina

GitHub: [Sunaina Mogasala](https://github.com/Sun06naina)

Repository: [TrackHire](https://github.com/Sun06naina/TrackHire)