# 🚀 Client Audit Dashboard (Frontend)

Web interface for the **Client Registration and Audit system**.
Provides a **real-time dashboard** to monitor client validation processes across multiple microservices.

## ✨ Key Features

- 🔄 **Real-time Updates**
Integrated with **Socket.io** to receive instant status changes (`Processing`, `Success`, `Error`) from the Audit Microservice.

- 📊 **Dynamic Data Table**
Client-side sorting and filtering for efficient data management.

- ⚙️ **Infrastructure Ready**
Includes **Nginx configuration** for proper SPA routing and Docker support.

- 📱 **Responsive Design**
Built with **Tailwind CSS** for a modern and clean UI.

## 🛠️ Tech Stack

- **Framework:** Angular 19+ (Standalone Components)
- **Communication:** REST API & WebSockets (Socket.io-client)
- **Styling:** Tailwind CSS
- **Server:** Nginx (production builds)

## 🚀 Getting Started

### 1. Prerequisites

Make sure you have installed:

- Node.js (v20 or higher)
- Angular CLI
- Docker (optional)

### 2. Development Server

Run the following commands:

```bash
npm install
ng serve
```

Open your browser at:

```
http://localhost:4200/

```

The app reloads automatically on changes.

### 3. Build for Production

```bash
ng build
```

The build output will be located at:

```
dist/test-web/browser
```

## 🐳 Docker Deployment

This project includes a `Dockerfile` and `nginx.conf` to ensure proper SPA routing (no 404 on refresh).

### Build image

```bash
docker build -t ms-frontend-web .
```

### Run container

```bash
docker run -d -p 4200:80 ms-frontend-web
```

## 📡 Real-time Logic

The application connects to **Microservice A (Port 3001)** via WebSockets.

- 🔌 **Connection:** Initialized in `SocketService`
- 📡 **Event:** `clientStatusUpdated`
- 📦 **Payload:**

```json
{
"id": "string",
"status": "string"
}
```

### 🔁 Behavior

When an audit is completed in the backend:

- The corresponding row updates automatically
- Status badge changes instantly
- Sorting order is preserved
- No page refresh needed

## 📝 Testing

### Unit Tests

```bash
ng test
```

(Powered by Vitest)

### E2E Tests

```bash
ng e2e
```

## 📁 Project Structure

```
src/
└── app/
├── core/
│ └── service/
│ ├── client.service.ts
│ └── socket.service.ts
│
└── features/
└── client/
├── client-form/
└── client-list/

nginx.conf
Dockerfile
```

## 📌 Notes

- Ensure backend microservices are running before starting the frontend.
- Update API and WebSocket endpoints in environment files if needed.
- Nginx config is required for proper routing in production.