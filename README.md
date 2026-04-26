# express-service-user

User microservice built with Express.js and Sequelize ORM (MySQL). Handles user management and JWT-based authentication.

---

## Tech Stack

- **Runtime**: Node.js
- **Framework**: Express.js v5
- **ORM**: Sequelize v6
- **Database**: MySQL
- **Auth**: JSON Web Token (JWT)
- **Validation**: express-validator
- **Password Hashing**: bcryptjs

---

## Project Structure

```
express-service-user/
├── bin/
│   └── www                  # Entry point — starts server & DB connection
├── config/
│   └── config.js            # Sequelize database configuration
├── migrations/              # Database migration files
├── models/
│   ├── index.js             # Sequelize model loader
│   ├── User.js              # User model
│   └── RefreshToken.js      # RefreshToken model
├── public/                  # Static files
├── routes/
│   ├── index.js             # Route aggregator
│   ├── users.js             # User routes + validators
│   ├── refreshTokens.js     # Refresh token routes
│   ├── handler/
│   │   ├── users/           # User route handlers
│   │   └── refresh-token/   # Refresh token route handlers
│   └── seeders/             # Database seeders
├── .env                     # Environment variables (not committed)
├── .sequelizerc             # Sequelize CLI path config
└── app.js                   # Express app setup
```

---

## Database Schema

### Table: `users`

| Column     | Type                    | Description              |
|------------|-------------------------|--------------------------|
| id         | INT (PK, Auto Increment)| Primary key              |
| name       | VARCHAR                 | Full name                |
| profession | VARCHAR (nullable)      | User profession          |
| avatar     | VARCHAR (nullable)      | Avatar URL/path          |
| role       | ENUM('admin','student') | User role                |
| email      | VARCHAR (unique)        | Email address            |
| password   | VARCHAR                 | Hashed password (bcrypt) |
| createdAt  | DATETIME                | Auto-managed             |
| updatedAt  | DATETIME                | Auto-managed             |

### Table: `refresh_tokens`

| Column    | Type                    | Description        |
|-----------|-------------------------|--------------------|
| id        | INT (PK, Auto Increment)| Primary key        |
| token     | TEXT                    | JWT refresh token  |
| user_id   | INT (FK → users.id)     | Owner user         |
| createdAt | DATETIME                | Auto-managed       |
| updatedAt | DATETIME                | Auto-managed       |

---

## Getting Started

### 1. Clone & Install

```bash
git clone <repo-url>
cd express-service-user
npm install
```

### 2. Configure Environment

Copy `.env.example` and fill in your values:

```bash
cp .env.example .env
```

```env
PORT=3001
DB_HOST=localhost
DB_PORT=3306
DB_USER=root
DB_PASSWORD=your_mysql_password
DB_NAME=service_user
JWT_SECRET=your_jwt_secret
JWT_REFRESH_SECRET=your_jwt_refresh_secret
```

### 3. Create Database

```sql
CREATE DATABASE service_user;
```

### 4. Run Migrations

```bash
npm run db:migrate
```

### 5. Run Seeders

```bash
npm run db:seed
```

### 6. Start Server

```bash
# Development (auto-restart)
npm run dev

# Production
npm start
```

Server runs at `http://localhost:3001`

---

## API Endpoints

Base URL: `http://localhost:3001/api`

### Users

| Method | Endpoint              | Description              | Auth Required |
|--------|-----------------------|--------------------------|---------------|
| POST   | `/users/register`     | Register a new user      | No            |
| POST   | `/users/login`        | Login and get tokens     | No            |
| POST   | `/users/logout`       | Logout (revoke token)    | No            |
| GET    | `/users`              | Get all users            | No            |
| GET    | `/users/:id`          | Get user by ID           | No            |
| PUT    | `/users/:id`          | Update user              | No            |
| DELETE | `/users/:id`          | Delete user              | No            |

### Refresh Tokens

| Method | Endpoint                  | Description                  | Auth Required |
|--------|---------------------------|------------------------------|---------------|
| POST   | `/refresh-tokens/refresh` | Get new access token         | No            |
| GET    | `/refresh-tokens`         | Get all refresh tokens       | No            |
| DELETE | `/refresh-tokens/:id`     | Revoke a refresh token       | No            |

---

## Request & Response Examples

### POST `/api/users/register`

**Request Body:**
```json
{
  "name": "John Doe",
  "email": "john@example.com",
  "password": "secret123",
  "profession": "Software Engineer",
  "role": "student"
}
```

**Response `201`:**
```json
{
  "status": "success",
  "message": "User registered successfully",
  "data": {
    "id": 1,
    "name": "John Doe",
    "email": "john@example.com",
    "profession": "Software Engineer",
    "avatar": null,
    "role": "student",
    "createdAt": "2024-01-01T00:00:00.000Z",
    "updatedAt": "2024-01-01T00:00:00.000Z"
  }
}
```

---

### POST `/api/users/login`

**Request Body:**
```json
{
  "email": "john@example.com",
  "password": "secret123"
}
```

**Response `200`:**
```json
{
  "status": "success",
  "message": "Login successful",
  "data": {
    "user": { "id": 1, "name": "John Doe", "email": "john@example.com", "role": "student" },
    "accessToken": "<jwt_access_token>",
    "refreshToken": "<jwt_refresh_token>"
  }
}
```

---

### POST `/api/refresh-tokens/refresh`

**Request Body:**
```json
{
  "refreshToken": "<jwt_refresh_token>"
}
```

**Response `200`:**
```json
{
  "status": "success",
  "message": "Access token refreshed successfully",
  "data": {
    "accessToken": "<new_jwt_access_token>"
  }
}
```

---

### POST `/api/users/logout`

**Request Body:**
```json
{
  "refreshToken": "<jwt_refresh_token>"
}
```

**Response `200`:**
```json
{
  "status": "success",
  "message": "Logout successful"
}
```

---

## Error Response Format

All errors follow this structure:

```json
{
  "status": "error",
  "message": "Description of the error"
}
```

Validation errors (`422`):
```json
{
  "status": "error",
  "message": "Validation failed",
  "errors": [
    { "field": "email", "message": "Invalid email format" }
  ]
}
```

---

## NPM Scripts

| Script              | Description                              |
|---------------------|------------------------------------------|
| `npm start`         | Start production server                  |
| `npm run dev`       | Start development server with nodemon    |
| `npm run db:migrate`| Run all pending migrations               |
| `npm run db:migrate:undo` | Rollback all migrations            |
| `npm run db:seed`   | Run all seeders                          |
| `npm run db:seed:undo` | Undo all seeders                      |
| `npm run db:fresh`  | Rollback → migrate → seed (reset DB)     |

---

## Demo Accounts (from seeder)

| Name       | Email                    | Password    | Role    |
|------------|--------------------------|-------------|---------|
| Admin User | admin@example.com        | password123 | admin   |
| John Doe   | john.doe@example.com     | password123 | student |
| Jane Smith | jane.smith@example.com   | password123 | student |
