# Recipe Sharing Platform

A backend API for a recipe sharing platform, enabling users to perform CRUD operations on recipes using Node.js, Express.js, and MongoDB, with class-based OOP concepts.

---

## Table of Contents

1. [Project Setup](#project-setup)  
2. [Environment Variables](#environment-variables)  
3. [API Endpoints](#api-endpoints)  
4. [Sample Requests & Responses](#sample-requests--responses)  
5. [OOP Concepts Used](#oop-concepts-used)  
6. [Deployment](#deployment)

---

## Project Setup

1. Clone the repository:

```bash
git clone <your-repo-url>
cd recipe-sharing-platform/backend
````

2. Install dependencies:

```bash
npm install
```

3. Create a `.env` file (see [Environment Variables](#environment-variables)).

4. Start the development server:

```bash
npm run dev
```

Server will run at: `http://localhost:5000`

---

## Environment Variables

Create a `.env` file in the `backend/` folder:

```
PORT=5000
MONGO_URI=<your-mongodb-uri>
JWT_SECRET=<your-jwt-secret>
```

---

## API Endpoints 

### User Endpoints

| Method | Path                | Description                | Access  |
| ------ | ------------------- | -------------------------- | ------- |
| POST   | /api/users/register | Register new user          | Public  |
| POST   | /api/users/login    | Login user & get token     | Public  |
| GET    | /api/users/profile  | Get logged-in user profile | Private |
| PUT    | /api/users/profile  | Update logged-in profile   | Private |

### Recipe Endpoints

| Method | Path              | Description             | Access  |
| ------ | ----------------- | ----------------------- | ------- |
| GET    | /api/recipes      | Get all recipes         | Public  |
| GET    | /api/recipes/\:id | Get single recipe by ID | Public  |
| POST   | /api/recipes      | Create new recipe       | Private |
| PUT    | /api/recipes/\:id | Update recipe by ID     | Private |
| DELETE | /api/recipes/\:id | Delete recipe by ID     | Private |

---

## Sample Requests & Responses

### Register User

**Request:**

```json
{
  "name": "Naveen",
  "email": "naveen@example.com",
  "password": "123456"
}

```

**Response:**

```json
{
    "_id": "68c79c0bfd9c96ca27956ce0",
    "name": "Naveen",
    "email": "naveen@example.com",
    "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpZCI6IjY4Yzc5YzBiZmQ5Yzk2Y2EyNzk1NmNlMCIsImlhdCI6MTc1NzkxMjA3NSwiZXhwIjoxNzYwNTA0MDc1fQ.EfBL6mzMqQob58RfI07XAmcjhlmT64JSvFQquWn8N3M"
}

```

### Create Recipe

**Request:**

```json
{
  "title": "Pasta",
  "description": "Delicious pasta recipe",
  "ingredients": ["Pasta", "Tomato", "Cheese"],
  "instructions": "Boil pasta, prepare sauce, mix and serve"
}

```

**Response:**

```json
{
    "title": "Pasta",
    "description": "Delicious pasta recipe",
    "ingredients": [
        "Pasta",
        "Tomato",
        "Cheese"
    ],
    "instructions": "Boil pasta, prepare sauce, mix and serve",
    "_id": "68c79e11fd9c96ca27956ce8",
    "createdAt": "2025-09-15T05:03:13.254Z",
    "updatedAt": "2025-09-15T05:03:13.254Z",
    "__v": 0
}

```

---

## OOP Concepts Used

* **Encapsulation:** User and Recipe operations are handled via classes (`User` and `Recipe`) with methods like `register`, `login`, `createRecipe`, `updateRecipe`.
* **Modularity:** Each functionality (user, recipe) is in separate controller and model files.
* **Reusability:** Common logic for authentication is in middleware and reused across routes.

---

**Note:** All API requests that require authentication must include a header:

```
Authorization: Bearer <JWT_TOKEN>
```

