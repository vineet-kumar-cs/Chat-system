# Chatroom — Real-Time Chat System

A real-time multi-user chatroom application built with **React**, **Node.js**, **Express**, **Socket.io**, and **Tailwind CSS**. Users can join with a display name, see who is currently online, and exchange instant messages broadcasted to all connected clients.

---

## Features

- **Username Entry & Routing:** Simple login screen (`Login.jsx`) that stores the user's display name in `sessionStorage` and routes to the chatroom (`/hero`).
- **Real-Time Messaging:** Instant message broadcasting across all connected clients via Socket.io (`msgss` → `bcmess`), displaying the sender's name above each message.
- **Live Online Users Sidebar:** Tracks active socket connections on the server and updates the connected user list in real time when users join or disconnect.
- **Responsive Modern UI:** Built with React 19, Vite, React Router, and Tailwind CSS v4.

---

## Tech Stack

### Frontend (`client/`)
- **React 19** + **Vite**
- **React Router DOM** (`react-router-dom`)
- **Socket.io Client** (`socket.io-client`)
- **Tailwind CSS v4** (`@tailwindcss/vite`)
- **Oxlint** for linting

### Backend (`server/`)
- **Node.js** + **Express 5**
- **Socket.io**
- **CORS**
- **Nodemon** (development)

---

## Project Structure

```text
CHAT-SYSTEM/
├── client/                     # React + Vite frontend
│   ├── src/
│   │   ├── assets/             # Static images (avatars, icons)
│   │   ├── component/
│   │   │   ├── Login.jsx       # Username entry screen
│   │   │   ├── Hero.jsx        # Main chatroom layout & socket logic
│   │   │   ├── Navbar.jsx      # Top navigation bar
│   │   │   ├── Message.jsx     # Chat message bubble with sender name
│   │   │   └── User.jsx        # Online user list item
│   │   ├── App.jsx             # App routes (/ and /hero)
│   │   └── main.jsx            # React entry point
│   └── package.json
└── server/                     # Node.js + Express + Socket.io backend
    ├── index.js                # HTTP server & Socket.io event handlers
    └── package.json
```

---

## Getting Started

### Prerequisites
- [Node.js](https://nodejs.org/) (v18 or higher recommended)
- `npm`

### 1. Start the Backend Server

Open a terminal and navigate to the `server` directory:

```bash
cd server
npm install
node index.js
```

> Or use nodemon for auto-restarts during development:
> ```bash
> npx nodemon index.js
> ```

The server will start on **`http://localhost:2000`**.

### 2. Start the Frontend Client

Open a second terminal and navigate to the `client` directory:

```bash
cd client
npm install
npm run dev
```

The Vite dev server will start on **`http://localhost:5173`**.

---

## How It Works (Socket.io Events)

| Event | Direction | Description |
| :--- | :--- | :--- |
| `newUser` | Client → Server | Registers a connected user's `socket.id` and username. |
| `AllSaveUsers` | Server → All Clients | Broadcasts the current list of online users whenever someone joins or disconnects. |
| `msgss` | Client → Server | Sends `{ sender, text }` to the server when a message is submitted. |
| `bcmess` | Server → All Clients | Broadcasts the message object to all connected clients. |

---

## Future Improvements

- Persist chat history and user accounts with **MongoDB & Mongoose**
- Dynamic active user count in `Navbar`
- Press `Enter` to send messages and auto-scroll to the latest message
- Typing indicators and message timestamps
