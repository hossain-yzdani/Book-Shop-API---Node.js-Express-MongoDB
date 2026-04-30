# 📚 Book Shop API

A powerful and scalable RESTful API for managing an online book store.

[![Node.js](https://img.shields.io/badge/Node.js-22.x-green)](https://nodejs.org/)
[![Express](https://img.shields.io/badge/Express-4.x-blue)](https://expressjs.com/)
[![MongoDB](https://img.shields.io/badge/MongoDB-6.x-brightgreen)](https://www.mongodb.com/)
[![License](https://img.shields.io/badge/license-MIT-yellow)](LICENSE)

---

## ✨ Features

- ✅ **Secure Authentication** with JWT (JSON Web Token)
- ✅ **User Management** with role-based access (User / Admin)
- ✅ **Full CRUD Operations** for Books and Authors
- ✅ **Advanced Validation** using `express-validator`
- ✅ **Professional Logging System** with `winston` and `morgan`
- ✅ **Centralized Error Handling** with custom middleware
- ✅ **Model Relationships** (Book ← Author)
- ✅ **Clean & Modular Code** (MVC-like architecture)

---

## 🛠️ Tech Stack

| Category | Technology |
|----------|------------|
| **Runtime** | Node.js |
| **Framework** | Express.js |
| **Database** | MongoDB + Mongoose |
| **Authentication** | JWT + bcryptjs |
| **Validation** | express-validator |
| **Logging** | winston + morgan |
| **Language** | JavaScript (ES Modules) |

---

## 🚀 Installation & Setup

### Prerequisites

- Node.js 18 or higher
- MongoDB (local or cloud)

### Steps

1️⃣ **Clone the repository**
```bash
git clone https://github.com/your-username/book-shop-api.git
cd book-shop-api
2️⃣ Install dependencies

bash
npm install

3️⃣ Configure environment variables
bash
cp .env.example .env
Edit .env file and set your values:

env
PORT=5000
MONGO_URI=mongodb://localhost:27017/bookshop
JWT_SECRET=your_super_secret_key_change_this
NODE_ENV=development
LOG_LEVEL=debug

4️⃣ Start the server
bash
npm run dev
The server will run on port 5000.

📡 API Endpoints

🔐 Authentication
Method	Endpoint	Description
POST	/api/auth/register	Register a new user
POST	/api/auth/login	Login and receive JWT token

👤 Users
Method	Endpoint	Description	Access
GET	/api/users/me	Get current user profile	user, admin
PUT	/api/users/me	Update own profile	user, admin
DELETE	/api/users/me	Delete own account	user, admin

👑 Admin Only
Method	Endpoint	Description
GET	/api/users	Get all users
GET	/api/users/:id	Get user by ID
PUT	/api/users/:id	Update any user
DELETE	/api/users/:id	Delete any user

📖 Books
Method	Endpoint	Description	Access
GET	/api/books	Get all books	Public
GET	/api/books/:id	Get book by ID	Public
POST	/api/books	Create new book	admin
PUT	/api/books/:id	Update book	admin
DELETE	/api/books/:id	Delete book	admin

✍️ Authors
Method	Endpoint	Description	Access
GET	/api/authors	Get all authors	Public
GET	/api/authors/:id	Get author by ID	Public
POST	/api/authors	Create new author	admin
PUT	/api/authors/:id	Update author	admin
DELETE	/api/authors/:id	Delete author	admin

🔐 Authentication Flow
All protected routes require a valid JWT token in the request header:

text
Authorization: Bearer <your_jwt_token>
Example Request (Protected Route)
bash
GET /api/users/me
Authorization: Bearer eyJhbGciOiJIUzI1NiIs...

📁 Project Structure
text
book-shop/
├── src/
│   ├── config/
│   │   └── database.js
│   ├── controllers/
│   │   ├── authController.js
│   │   ├── userController.js
│   │   ├── bookController.js
│   │   └── authorController.js
│   ├── middlewares/
│   │   ├── authMiddleware.js
│   │   └── errorMiddleware.js
│   ├── models/
│   │   ├── User.js
│   │   ├── Book.js
│   │   └── Author.js
│   ├── routes/
│   │   ├── authRouter.js
│   │   ├── userRouter.js
│   │   ├── bookRouter.js
│   │   └── authorRouter.js
│   ├── utils/
│   │   ├── logger.js
│   │   ├── jwt.js
│   │   └── password.js
│   └── app.js
├── logs/
│   ├── error.log
│   └── combined.log
├── .env
├── .gitignore
├── package.json
└── server.js

📝 Environment Variables
Variable	Description	Default
PORT	Server port	5000
MONGO_URI	MongoDB connection string	mongodb://localhost:27017/bookshop
JWT_SECRET	Secret key for JWT signing	(required)
NODE_ENV	Environment (development/production)	development
LOG_LEVEL	Winston log level	debug

📜 License
ـ

👨‍💻 Author
Your Hossain Yazdani

GitHub: https://github.com/hossain-yzdani

LinkedIn: _

⭐ Show your support
If you found this project helpful, please give it a ⭐ on GitHub!