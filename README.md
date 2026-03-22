# ChatGPT-like Chatbot

A full-stack AI chatbot built with Next.js, Express, MongoDB, and Hugging Face Inference API (Mistral-7B).

## Folder Structure

```
chat bot/
├── backend/                 # Express API server
│   ├── config/
│   │   └── db.js           # MongoDB connection
│   ├── middleware/
│   │   └── auth.js         # JWT authentication
│   ├── models/
│   │   ├── User.js
│   │   ├── Conversation.js
│   │   └── Message.js
│   ├── routes/
│   │   ├── auth.js         # Signup, Login
│   │   └── chat.js         # Send message, History, Conversations
│   ├── services/
│   │   └── huggingface.js  # Hugging Face API integration
│   ├── .env.example
│   ├── package.json
│   └── server.js
├── frontend/               # Next.js app
│   ├── app/
│   │   ├── chat/           # Chat page
│   │   ├── globals.css
│   │   ├── layout.tsx
│   │   └── page.tsx        # Login/Signup
│   ├── components/
│   │   ├── ChatArea.tsx
│   │   ├── ChatInput.tsx
│   │   ├── LoginForm.tsx
│   │   └── Sidebar.tsx
│   ├── lib/
│   │   ├── api.ts
│   │   └── AuthContext.tsx
│   ├── .env.local.example
│   └── package.json
└── README.md
```

## Setup Instructions

### Prerequisites

- Node.js 18+
- MongoDB (local or Atlas)
- Hugging Face account & API key

### 1. Backend Setup

```bash
cd backend
npm install
```

Create `.env` from the example:

```bash
copy .env.example .env
```

Edit `.env` and set:

```
PORT=5000
MONGO_URI=mongodb://localhost:27017/chatbot
JWT_SECRET=your-super-secret-jwt-key-change-in-production
HUGGINGFACE_API_KEY=your-huggingface-api-key
```

- **MONGO_URI**: MongoDB connection string (e.g. `mongodb://localhost:27017/chatbot` or Atlas URI)
- **JWT_SECRET**: Random secret for signing tokens
- **HUGGINGFACE_API_KEY**: From https://huggingface.co/settings/tokens

Start the server:

```bash
npm run dev
```

Backend runs at http://localhost:5000

### 2. Frontend Setup

```bash
cd frontend
npm install
```

Create `.env.local`:

```bash
copy .env.local.example .env.local
```

Edit `.env.local`:

```
NEXT_PUBLIC_API_URL=http://localhost:5000/api
```

Start the dev server:

```bash
npm run dev
```

Frontend runs at http://localhost:3000

### 3. Run the App

1. Start MongoDB (if using local)
2. Start backend: `cd backend && npm run dev`
3. Start frontend: `cd frontend && npm run dev`
4. Open http://localhost:3000
5. Sign up / Log in and start chatting

## API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | /api/auth/signup | Register new user |
| POST | /api/auth/login | Login user |
| POST | /api/chat/send | Send message, get AI response |
| GET | /api/chat/history/:conversationId | Get messages for a conversation |
| GET | /api/chat/conversations | List user's conversations |

## Environment Variables

| Variable | Location | Description |
|----------|----------|-------------|
| PORT | Backend | Server port (default 5000) |
| MONGO_URI | Backend | MongoDB connection string |
| JWT_SECRET | Backend | Secret for JWT signing |
| HUGGINGFACE_API_KEY | Backend | Hugging Face API token |
| NEXT_PUBLIC_API_URL | Frontend | Backend API base URL |

## Tech Stack

- **Frontend**: Next.js 14, React, Tailwind CSS, TypeScript
- **Backend**: Node.js, Express
- **Database**: MongoDB with Mongoose
- **Auth**: JWT, bcrypt
- **AI**: Hugging Face Inference API (Mistral-7B-Instruct-v0.2)
