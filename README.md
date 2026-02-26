# Knowledge Sharing Platform - Backend

## 🚀 Overview

This is the backend for the Knowledge Sharing Platform with AI Assist.

It is built using:
- Node.js
- Express.js
- MySQL
- JWT Authentication

The backend provides APIs for authentication, article management, search & filtering, and AI-assisted content enhancement.

---

## 🏗 Architecture & Approach

### Architecture Style
- RESTful API
- MVC-inspired folder structure
- Modular service-based design

### Folder Structure
# Knowledge Sharing Platform - Backend

## 🚀 Overview

This is the backend for the Knowledge Sharing Platform with AI Assist.

It is built using:
- Node.js
- Express.js
- MySQL
- JWT Authentication

The backend provides APIs for authentication, article management, search & filtering, and AI-assisted content enhancement.

---

## 🏗 Architecture & Approach

### Architecture Style
- RESTful API
- MVC-inspired folder structure
- Modular service-based design

### Folder Structure
config/ → Database configuration
controllers/ → Business logic
routes/ → API routes
middleware/ → JWT authentication
services/ → AI service layer


### Key Design Decisions

- JWT-based stateless authentication
- Only article owners can edit/delete their articles
- Public access allowed for reading articles
- AI logic separated into a service layer for easy replacement with real AI API

---

## 🤖 AI Usage (Mandatory Section)

AI tools used during development:
- ChatGPT

AI helped in:
- Designing Express project structure
- Implementing JWT authentication middleware
- Structuring REST API endpoints
- Writing SQL queries
- Designing AI service layer
- Refactoring controller logic

AI Feature Implementation:
- AI Writing Assistant (Improve content, grammar, clarity, suggest better title)
- AI Summary Generator (Auto summary for article cards)

The AI logic is modular and implemented inside `services/aiService.js`, making it easy to replace mocked AI with real OpenAI integration.

---

## 🔐 Authentication

- Signup (username, email, password)
- Login (JWT-based authentication)
- Protected routes for creating, editing and deleting articles

---

## 📚 Article Features

- Create Article
- Edit Article
- Delete Article
- View All Articles
- View Single Article
- Search by title, content, tags
- Filter by category

---

## ⚙ Setup Instructions

### Prerequisites

- Node.js
- MySQL

### Steps

1. Clone repository
2. Install dependencies:

npm install 

3. Create `.env` file:

PORT=5000
DB_HOST=localhost
DB_USER=root
DB_PASSWORD=yourpassword
DB_NAME=knowledge_platform
JWT_SECRET=your_secret_key


4. Start server: 
npm run dev 

Server run on : 
http://localhost:5000


---

## 🧪 API Testing

APIs were tested using Thunder Client / Postman.

---

## 📌 Future Enhancements

- Real OpenAI API integration
- Pagination
- Like/Comment system
- Role-based admin controls

