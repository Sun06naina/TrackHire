
# TrackHire – Job Application Tracker

TrackHire is a MERN stack web application that helps job seekers organize, monitor, and manage their job applications from one dashboard.

## Features

- Add new job applications.
- View all saved applications.
- Edit existing application details.
- Delete applications.
- Search applications by company, role, or location.
- Filter applications by status.
- Dashboard statistics for application progress.
- Visual application status chart.
- Export application records as CSV.
- Form validation and error handling.

## Technologies Used

### Frontend
- React.js
- JavaScript
- HTML5
- CSS3
- Axios
- Recharts

### Backend
- Node.js
- Express.js
- MongoDB
- Mongoose

## Project Structure

TrackHire/
- client/ – React frontend
- server/ – Express backend and API
- README.md – Project documentation

## Installation and Setup

### 1. Clone the Repository

git clone YOUR_GITHUB_REPOSITORY_URL

### 2. Backend Setup

cd server

npm install

Create a `.env` file inside the server folder:

PORT=5000

MONGO_URI=mongodb://127.0.0.1:27017/trackhire

Start the backend:

npm run dev

### 3. Frontend Setup

Open another terminal:

cd client

npm install

npm run dev

Open the application at:

http://localhost:5173

## API Endpoints

Base URL: http://localhost:5000/api/applications

| Method | Endpoint | Description |
|---|---|---|
| GET | / | Get all applications |
| GET | /:id | Get application by ID |
| POST | / | Create application |
| PUT | /:id | Update application |
| DELETE | /:id | Delete application |

## Application Statuses

- Applied
- Interview
- Selected
- Rejected

## Database

MongoDB stores application details including:

- Company
- Role
- Location
- Package
- Status
- Applied Date
- Job Link
- Notes

## Future Improvements

- User authentication
- Personalized dashboards
- Cloud deployment
- Application reminders
- Advanced analytics

## Author

Developed as a MERN Stack project.
 