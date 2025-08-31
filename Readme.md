<div align="center">
  <br />
    <a href="#" target="_blank">
      <img src="public/readme/hero.webp" alt="Project Banner">
    </a>
  <br />

  <div>
    <img src="https://img.shields.io/badge/-Node.js-black?style=for-the-badge&logoColor=white&logo=node.js&color=3C873A"/>
    <img src="https://img.shields.io/badge/-Express.js-000?style=for-the-badge&logo=express&logoColor=white"/>
    <img src="https://img.shields.io/badge/-MongoDB-47A248?style=for-the-badge&logo=mongodb&logoColor=white"/>
    <br/>
    <img src="https://img.shields.io/badge/-JWT-black?style=for-the-badge&logo=JSON%20web%20tokens&logoColor=white"/>
    <img src="https://img.shields.io/badge/-Cloudinary-3448C5?style=for-the-badge&logo=cloudinary&logoColor=white"/>
    <img src="https://img.shields.io/badge/-Multer-FF6C37?style=for-the-badge&logoColor=white&logo=multer&color=orange"/>
  </div>

  <h3 align="center">YouTube Clone Backend</h3>

   <div align="center">
     Backend API for a YouTube-like platform built with Node.js, Express, and MongoDB. Supports video uploads, authentication, subscriptions, playlists, comments, and more.
    </div>
</div>

## 📋 <a name="table">Table of Contents</a>

1. ✨ [Introduction](#introduction)
2. ⚙️ [Tech Stack](#tech-stack)
3. 🔋 [Features](#features)
4. 🤸 [Quick Start](#quick-start)
5. 📁 [Project Structure](#project-structure)
6. 🚀 [API Endpoints](#api-endpoints)
7. 📜 [License](#license)

---

## <a name="introduction">✨ Introduction</a>

This is the **backend server** for a YouTube Clone application. It powers APIs for user authentication, video management, comments, likes, subscriptions, playlists, and watch history.

The backend uses **Express.js** with **MongoDB (Mongoose)** for data persistence, **JWT for authentication**, and **Cloudinary + Multer** for secure media storage.

---

## <a name="tech-stack">⚙️ Tech Stack</a>

- **[Node.js](https://nodejs.org/)** – JavaScript runtime
- **[Express.js](https://expressjs.com/)** – Web framework for Node.js
- **[MongoDB + Mongoose](https://mongoosejs.com/)** – NoSQL database & schema modeling
- **[Cloudinary](https://cloudinary.com/)** – Cloud media storage for videos & thumbnails
- **[Multer](https://github.com/expressjs/multer)** – Middleware for file uploads
- **[jsonwebtoken](https://github.com/auth0/node-jsonwebtoken)** – Secure authentication
- **[bcrypt](https://github.com/kelektiv/node.bcrypt.js)** – Password hashing
- **[dotenv](https://github.com/motdotla/dotenv)** – Environment variables
- **[cors](https://github.com/expressjs/cors)** – Cross-origin requests
- **[mongoose-aggregate-paginate-v2](https://github.com/aravindnc/mongoose-aggregate-paginate-v2)** – Pagination support

---

## <a name="features">🔋 Features</a>

👉 **Authentication** – Register, login, JWT-based authentication  
👉 **User Management** – Profile, subscriptions, history  
👉 **Video Management** – Upload, update, delete, toggle publish, get video by ID  
👉 **Playlists & Likes** – Manage likes, playlists, and subscriptions  
👉 **Comments System** – Add, update, delete, and fetch comments  
👉 **File Uploads** – Video & thumbnail uploads via Cloudinary and Multer  
👉 **Pagination** – Efficient video & comment pagination

---

## <a name="quick-start">🤸 Quick Start</a>

**Prerequisites**  
Make sure you have installed:

- [Node.js](https://nodejs.org/en)
- [MongoDB](https://www.mongodb.com/)

**Cloning the Repository**

```bash
git clone https://github.com/your-username/youtube-clone-backend.git
cd youtube-clone-backend
```

```bash
npm install
```

Set Up Environment Variables

Create a .env file in the root with the following values:

```bash
PORT=5000
MONGODB_URI=your_mongodb_connection_string
JWT_SECRET=your_jwt_secret
CLOUDINARY_CLOUD_NAME=your_cloud_name
CLOUDINARY_API_KEY=your_api_key
CLOUDINARY_API_SECRET=your_api_secret
```

Run the Server

```bash
npm run dev
```
