# Full Stack Authentication & RBAC System

A full-stack web application with JWT-based authentication and role-based access control (RBAC).

## Tech Stack

### Backend
- Java 17
- Spring Boot 3.2.1
- Spring Security + JWT
- Spring Data JPA + Hibernate
- MapStruct
- Lombok
- Maven
- Swagger/OpenAPI (springdoc)
- H2 Database

### Frontend
- React + TypeScript
- Vite
- React Router
- React Query
- Axios
- React Hook Form
- TailwindCSS

## Features

### Authentication
- User registration with name, email, password, and role (USER/ADMIN)
- User login with email and password
- JWT token-based authentication

### Authorization (RBAC)
- **USER** role: Can access user-level content
- **ADMIN** role: Can access both user and admin-level content

### API Endpoints
| Endpoint | Method | Access | Description |
|----------|--------|--------|-------------|
| `/api/auth/register` | POST | Public | Register new user |
| `/api/auth/login` | POST | Public | Login user |
| `/api/public` | GET | Public | Public content |
| `/api/user` | GET | USER | User content |
| `/api/admin` | GET | ADMIN | Admin content |

### Frontend Pages
- Register Page
- Login Page
- Dashboard Page (with role-based content cards)

## Setup Instructions

### Prerequisites
- Java 17 or higher
- Node.js 18 or higher
- Maven 3.8+

### Backend Setup

1. Navigate to the backend directory:
   ```bash
   cd backend
   ```

2. Build the project:
   ```bash
   mvn clean install -DskipTests
   ```

3. Run the application:
   ```bash
   mvn spring-boot:run
   ```

4. The backend will start on `http://localhost:8080`
5. Swagger UI is available at `http://localhost:8080/swagger-ui/index.html`

### Frontend Setup

1. Navigate to the frontend directory:
   ```bash
   cd frontend
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Start the development server:
   ```bash
   npm run dev
   ```

4. The frontend will start on `http://localhost:5173`

## Usage

1. **Register**: Create an account with a role (USER or ADMIN)
2. **Login**: Use your credentials to log in
3. **Dashboard**: View content based on your role
   - Public content is visible to all
   - User content is visible to USER and ADMIN roles
   - Admin content is only visible to ADMIN role

## Project Structure

```
AssignmentTask/
├── backend/
│   ├── src/main/java/com/example/backend/
│   │   ├── config/          # Security & JWT configuration
│   │   ├── controller/      # REST controllers
│   │   ├── dto/              # Data Transfer Objects
│   │   ├── exception/       # Exception handling
│   │   ├── model/            # JPA entities
│   │   ├── repository/       # Data repositories
│   │   ├── service/         # Business logic
│   │   └── util/            # Utilities (JWT)
│   └── pom.xml
├── frontend/
│   ├── src/
│   │   ├── api/             # API calls
│   │   ├── components/      # React components
│   │   ├── pages/           # Page components
│   │   ├── types/           # TypeScript types
│   │   ├── App.tsx
│   │   └── main.tsx
│   └── package.json
└── README.md
```

## API Documentation

Once the backend is running, visit Swagger UI at:
`http://localhost:8080/swagger-ui/index.html`

## Notes

- The application uses an in-memory H2 database (data is lost on restart)
- JWT tokens expire after 24 hours
- Passwords are encrypted using BCrypt

