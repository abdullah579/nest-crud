# 🧱 NestJS Tasks CRUD API

A simple **CRUD (Create, Read, Update, Delete)** REST API built with **NestJS**, **TypeORM**, and **MySQL**.  
Perfect for beginners learning how to build scalable backend applications using NestJS.

---

## 🚀 Features

- 🧩 Modular NestJS architecture  
- 🗄️ MySQL database integration using TypeORM  
- 📦 Task entity with basic CRUD operations  
- ✅ Input validation using `class-validator` and `class-transformer`  
- 🧪 Postman collection with automated tests  
- ⚙️ Hot reload during development

---

## 🧰 Tech Stack

| Layer | Technology |
|--------|-------------|
| Language | TypeScript |
| Framework | NestJS |
| ORM | TypeORM |
| Database | MySQL |
| Validation | class-validator, class-transformer |
| Testing | Postman |

---

## 📁 Project Structure

src/
│
├── app.module.ts
│
├── tasks/
│ ├── dto/
│ │ ├── create-task.dto.ts
│ │ └── update-task.dto.ts
│ ├── task.entity.ts
│ ├── tasks.controller.ts
│ ├── tasks.module.ts
│ └── tasks.service.ts
│
└── main.ts

---

## ⚙️ Installation & Setup

### 1️⃣ Clone the repository
```bash
git clone https://github.com/abdullah579/nest-crud-tutorial.git
cd nest-crud-tutorial

2️⃣ Install dependencies
npm install

3️⃣ Configure MySQL database

Make sure MySQL is running and create a database:

CREATE DATABASE nest_crud;


Then open src/app.module.ts and set your database credentials:

TypeOrmModule.forRoot({
  type: 'mysql',
  host: 'localhost',
  port: 3306,
  username: 'root',
  password: '', // your MySQL password
  database: 'nest_crud',
  entities: [Task],
  synchronize: true, // auto-create tables (for dev only)
}),

🧩 Running the App

Start the app in development mode:

npm run start:dev


Visit your API at:
👉 http://localhost:3000

🧪 API Endpoints
Method	Endpoint	Description
POST	/tasks	Create a new task
GET	/tasks	Get all tasks
GET	/tasks/:id	Get task by ID
PATCH	/tasks/:id	Update a task
DELETE	/tasks/:id	Delete a task
Example Request (POST /tasks)
{
  "title": "Learn NestJS",
  "description": "Start from basics and build CRUD"
}

Example Response
{
  "id": 1,
  "title": "Learn NestJS",
  "description": "Start from basics and build CRUD",
  "status": "OPEN"
}

🧰 Postman Collection

A ready-to-use Postman collection is included for testing all CRUD routes.

File: nest-tasks.postman_collection.json

Contains:

✅ Create Task

📄 Get All Tasks

🔍 Get Single Task

✏️ Update Task

❌ Delete Task

🧪 Auto-tests & dynamic environment variables

Import in Postman:

Open Postman

Click Import → File → Upload File

Select nest-tasks.postman_collection.json

🧠 What You’ll Learn

How to create a new NestJS project

Connect NestJS with MySQL using TypeORM

Create Entities, Services, and Controllers

Validate inputs with DTOs

Test APIs using Postman

💡 Next Steps

Enhance your project by adding:

🔐 JWT Authentication with @nestjs/passport

📘 Swagger API Documentation

🧩 Pagination and Filtering

🪣 Docker setup for NestJS + MySQL

🧠 Proper error handling and custom exceptions

👨‍💻 Author

Abdullah Wasif
Backend Developer | NestJS • Laravel • MySQL

🪪 License

This project is licensed under the MIT License.

⭐ Support

If you found this helpful, please consider giving it a star ⭐ on GitHub — it helps others discover it and motivates me to build more.

🪪 License

This project is licensed under the MIT License.