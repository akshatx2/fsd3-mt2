# Campus Lost and Found Portal

A full-stack web application that allows students to report, browse, search, and manage lost and found items on campus.

## Technology Stack
- Frontend: React.js, Vite, React Router
- Backend: Node.js, Express.js
- Database: MongoDB Atlas, Mongoose
- API communication: Fetch API

## Project Structure
- `frontend/` – React application
- `backend/` – Express REST API
- `README.md` – Project documentation

## Features
- Report lost and found items
- Browse all item reports
- Search by item name
- Filter by report type and category
- View complete item details
- Update status to Claimed or Returned
- Delete item reports
- Dashboard statistics

## Backend Setup
1. Open the backend folder.
2. Run `npm install`.
3. Create `.env` using `.env.example`.
4. Add your MongoDB connection string.
5. Run `npm run dev`.

## Frontend Setup
1. Open the frontend folder.
2. Run `npm install`.
3. Run `npm run dev`.

## API Endpoints

| Method | Endpoint |
|---|---|
| POST | `/api/items` |
| GET | `/api/items` |
| GET | `/api/items/:id` |
| PUT | `/api/items/:id` |
| DELETE | `/api/items/:id` |
| GET | `/api/dashboard` |

## Database
Database: `CampusLostFoundDB`

Collection: `items`

## Security
Environment files containing credentials are excluded from GitHub. Use `.env.example` as a template.