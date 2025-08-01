# Secure REST API with JWT and Role-Based Access

This is a Node.js + Express backend server with:

- User registration and login
- JWT authentication (access & refresh tokens)
- Role-based access control (RBAC)
- Protected routes using middleware
- MongoDB with Mongoose
- Secure cookie handling
- CORS + logging + modular architecture

## Features

- 🔐 JWT-based authentication
- 🧑‍🤝‍🧑 Admin, Editor, User roles
- 🧾 Token refresh system
- 🗃 MongoDB with Mongoose
- 🍪 Secure cookies and HTTP-only storage
- ⚙️ Environment variables via `.env`

## Routes

| Route        | Method | Description                  |
|--------------|--------|------------------------------|
| `/register`  | POST   | Register a new user          |
| `/auth`      | POST   | Login and get access token   |
| `/refresh`   | GET    | Refresh access token         |
| `/logout`    | POST   | Clear refresh token cookie   |
| `/users`     | GET    | (Admin only) Get all users   |
| `/employees` | GET    | Protected - Get employees    |

# User Routes (/users) — Admin only
Method	     Endpoint	        Description	            
GET	        `/users`            Get all users	                
GET 	    `/users/:id`	    Get single user                
DELETE	    `/users`	        Delete user (send ID in body)   


# Employee Routes (/employees)
Method	        Endpoint	                Description	                        Roles Allowed
GET	            `/employees`                Get all employees	                All Authenticated
GET 	        `/employees/:id`	        Get employee by ID	                All Authenticated
POST	        `/employees`	            Create new employee	                Admin, Editor
PUT	            `/employees`	            Update employee (send in body)	    Admin, Editor
DELETE	        `/employees`	            Delete employee (send ID in body)   Admin only


