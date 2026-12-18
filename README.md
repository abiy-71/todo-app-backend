# Todo App Backend

A RESTful API built with Node.js, Express.js, and MySQL for a full-stack Todo application. It provides user authentication, task management, and password reset functionality.

## Features

### User Authentication
- User registration with username, email, and password.
- Input validation.
- Secure password hashing using bcrypt.
- Login using username or email.
- JWT-based authentication.
- Protected API routes.
- Forgot password and password reset functionality.

### Task Management
- Create, retrieve, update, and delete tasks.
- Mark tasks as completed or active.
- Retrieve tasks belonging to the authenticated user.
- Prevent users from accessing other users' tasks.

### Password Reset
- Generate secure reset tokens using Node.js crypto.
- Store reset tokens and expiration times in MySQL.
- Reset tokens expire after 15 minutes.
- Tokens are single-use and cleared after a successful password reset.

## Technologies Used

- **Node.js** – JavaScript runtime.
- **Express.js** – Backend framework.
- **MySQL** – Relational database.
- **bcrypt** – Password hashing.
- **jsonwebtoken** – JWT authentication.
- **dotenv** – Environment variable management.
- **crypto** – Secure password reset token generation.

## Project Structure

```text
backend/
├── config/
│   └── db.js
├── controllers/
│   ├── authController.js
│   └── taskController.js
├── middleware/
│   └── authMiddleware.js
├── models/
│   ├── authModel.js
│   └── taskModel.js
├── routes/
│   ├── authRoutes.js
│   └── taskRoutes.js
├── .env
├── .gitignore
├── package.json
├── package-lock.json
└── server.js
```

## Database Structure

The application uses MySQL with two main tables.

### Users Table

| Column | Description |
|---|---|
| id | Unique user identifier |
| username | User's username |
| email | User's email address |
| password | Hashed password |
| reset_token | Password reset token |
| reset_token_expires | Token expiration time |

### Tasks Table

| Column | Description |
|---|---|
| id | Unique task identifier |
| task_text | Task description |
| completed | Task completion status |
| user_id | ID of the task owner |

The `user_id` column connects each task to its owner, ensuring users can only manage their own tasks.

## API Endpoints

### Authentication Routes

Base URL: `/auth`

| Method | Endpoint | Description |
|---|---|---|
| POST | `/register` | Register a new user |
| POST | `/login` | Authenticate a user |
| POST | `/forgot-password` | Request a password reset |
| POST | `/reset-password/:token` | Reset password using a token |

### Task Routes

Base URL: `/tasks`

| Method | Endpoint | Description |
|---|---|---|
| GET | `/` | Retrieve user's tasks |
| POST | `/` | Create a new task |
| PUT | `/:id` | Update a task |
| DELETE | `/:id` | Delete a task |
| PATCH | `/:id/complete` | Update task completion status |

Protected task routes require a JWT in the request header:

```http
Authorization: Bearer YOUR_JWT_TOKEN
```

## Authentication Flow

1. A user registers through the frontend.
2. The backend validates the submitted information and hashes the password using bcrypt.
3. During login, the backend verifies the credentials and generates a JWT.
4. The frontend stores the token in localStorage.
5. Protected requests include the JWT in the Authorization header.
6. Authentication middleware verifies the token and identifies the authenticated user.
7. The controllers use the authenticated user's ID to manage their tasks.

## Password Reset Flow

1. The user submits their email address through the forgot password form.
2. The backend generates a secure reset token.
3. The token and its expiration time are stored in the database.
4. A password reset URL is generated.
5. The user submits a new password using the reset URL.
6. The backend validates the token and checks its expiration.
7. The new password is hashed and saved.
8. The reset token is cleared from the database.

**Development note:** The password reset URL is currently displayed in the backend terminal. Email delivery has not yet been implemented.

## Getting Started

### Prerequisites

- Node.js
- npm
- MySQL Server

### 1. Clone the Repository

```bash
git clone https://github.com/abiy-71/todo-app-backend.git
cd todo-app-backend
```

### 2. Install Dependencies

```bash
npm install
```

### 3. Configure Environment Variables

Create a `.env` file in the backend root directory:

```env
PORT=5000
DB_HOST=localhost
DB_USER=your_mysql_username
DB_PASSWORD=your_mysql_password
DB_NAME=todo_app
JWT_SECRET=your_jwt_secret
```

Replace the example values with your actual MySQL credentials and a secure JWT secret.

### 4. Set Up the Database

Create a MySQL database named `todo_app` and configure the required `users` and `tasks` tables according to the application's database models.

### 5. Start the Server

Use the start command defined in `package.json`:

```bash
npm start
```

The API will run on the configured port.

## Security

- Passwords are hashed before being stored.
- JWT authentication protects private routes.
- Users can only access their own tasks.
- Password reset tokens have a limited lifetime.
- Environment variables are excluded from version control.

## Future Improvements

- Email delivery for password reset links.
- Refresh token implementation.
- Automated backend testing.
- Production deployment.
- Improved error handling.

## Learning Outcomes

Through this project, I gained practical experience in:

- Building RESTful APIs with Express.js.
- Connecting Node.js applications to MySQL.
- Implementing authentication and authorization.
- Using bcrypt and JWT for security.
- Structuring applications using models, controllers, and routes.
- Implementing CRUD operations.
- Handling asynchronous operations and database queries.
