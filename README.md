# Campus Lost and Found Portal

A full-stack web application that allows students to report, browse, search, and manage lost and found items on campus.

## Live Application

- Frontend: https://campus-lost-found-frontend-h7tu.onrender.com
- Backend: https://campus-lost-found-backend-7lca.onrender.com
- GitHub Repository: https://github.com/akshatx2/fsd3-mt2

## Technology Stack

- Frontend: React.js, Vite, React Router
- Backend: Node.js, Express.js
- Database: MongoDB Atlas, Mongoose
- API communication: Fetch API

## Features

- Report lost and found items.
- Browse all item reports.
- Search items by item name.
- Filter reports by type and category.
- View complete item details.
- Update status to Claimed or Returned.
- Delete item reports.
- View dashboard statistics.

## Project Structure

- `frontend/` - React application.
- `backend/` - Express REST API.
- `README.md` - Project documentation.

## API Endpoints

Base URL:

`https://campus-lost-found-backend-7lca.onrender.com`

| Method | Endpoint | Description |
|---|---|---|
| POST | `/api/items` | Create an item report |
| GET | `/api/items` | Get all item reports |
| GET | `/api/items/:id` | Get item details |
| PUT | `/api/items/:id` | Update item details or status |
| DELETE | `/api/items/:id` | Delete an item report |
| GET | `/api/dashboard` | Get dashboard statistics |

### Direct API Links

- [Get All Items](https://campus-lost-found-backend-7lca.onrender.com/api/items)
- [Get Dashboard Statistics](https://campus-lost-found-backend-7lca.onrender.com/api/dashboard)

## Database

- Database Name: `CampusLostFoundDB`
- Collection Name: `items`
- ODM: Mongoose

The application uses a Mongoose schema with field validation, enumerated report types and statuses, a default status of Open, and automatic timestamps.

## Run Locally

### Backend

1. Open a terminal in the `backend` folder.
2. Install dependencies:

   `npm install`

3. Create a `.env` file using `.env.example`.
4. Add your MongoDB connection string and port to `.env`.
5. Start the backend:

   `npm run dev`

### Frontend

1. Open another terminal in the `frontend` folder.
2. Install dependencies:

   `npm install`

3. Create a `.env` file using `.env.example`.
4. Set `VITE_API_URL=http://localhost:5000/api`.
5. Start the frontend:

   `npm run dev`

## Deployment

The frontend and backend are deployed on Render. The frontend communicates with the deployed Express backend through the `VITE_API_URL` environment variable.

## Security

Environment files containing credentials and database connection strings are excluded from GitHub. Use the `.env.example` files as templates. Never upload actual `.env` files, passwords, or database credentials.