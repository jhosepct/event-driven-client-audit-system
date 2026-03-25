# 🚀 Event-Driven Client Registration & Audit System

A fullstack distributed system built to demonstrate Event-Driven Architecture, Microservices orchestration, and Clean Architecture principles.

This project implements a complete asynchronous flow for client registration, validation, and auditing, ensuring data consistency and traceability across services.

## 🏗️ Architecture & Design Patterns

The system follows industry best practices:

- **Hexagonal / Clean Architecture:** Separation of domain logic from infrastructure
- **Event-Driven Architecture (EDA):** Asynchronous communication via events
- **Microservices Architecture:** Independent and scalable services
- **Loose Coupling:** Services interact through RabbitMQ queues

## 🛠️ Tech Stack

- **Backend:** NestJS (TypeScript)
- **Frontend:** Angular (TypeScript)
- **Messaging:** RabbitMQ (AMQP)
- **Database:** MySQL 8.0
- **Containerization:** Docker & Docker Compose
- **Web Server:** Nginx

## 🛰️ System Overview

The system is composed of:

- 3 Microservices (Producer, Processor, Consumer)
- 1 Frontend Application
- 1 MySQL Database
- 1 RabbitMQ Broker

## 🔄 Event Flow

Client is created from the frontend
Microservice A stores data and emits event → `queue.client.register`
Microservice B validates data
- ✅ Valid → `queue.client.audit`
- ❌ Invalid → `queue.client.error`
Microservice C stores audit trace in database

## 🧩 Microservices

### 1. Microservice A — Client Producer

- Receives client data via REST API
- Persists data in `client` table
- Publishes event to `queue.client.register`

Includes audit fields:

- `audit_state`
- `audit_insert_date`
- `audit_insert_user`

### 2. Microservice B — Validation Processor

- Consumes from `queue.client.register`
- Validates business rules (e.g., phone must be numeric)
- Routes message:

- ✅ Success → `queue.client.audit`
- ❌ Error → `queue.client.error`

### 3. Microservice C — Audit Consumer

- Consumes from `queue.client.audit`
- Persists final trace in `client_event` table
- Ensures full traceability

### 4. Frontend Web

- Client registration form
- Real-time audit dashboard
- Consumes Microservice A via REST
- Uses WebSockets for live updates

## 🐳 Docker Setup (Recommended)

The entire system runs with a single command using Docker Compose.

### ▶️ Run all services

```bash
docker-compose up --build
```

## 🌐 Services Access

- Frontend → http://localhost:4200

- API (Microservice A) → http://localhost:3001

- RabbitMQ UI → http://localhost:15672

User: guest
Password: guest

## 🧱 Docker Services

The system includes:

- MySQL database with initialization scripts
- RabbitMQ broker with management UI
- Microservice A (Producer)
- Microservice B (Processor)
- Microservice C (Consumer)
- Angular Frontend served with Nginx

## 📦 Database

Tables:

- `client` → Stores registered clients
- `client_event` → Stores audit trace

## 🔍 Monitoring

### Logs

```bash
docker-compose logs -f
```

```bash
docker-compose logs -f microservice-b
```

### Database Access

```bash
docker exec -it challenge_mysql mysql -u root -p
```

Inside MySQL:

```sql
USE client_db;

SELECT * FROM client;
SELECT * FROM client_event;
```

## 📁 Project Structure

- backend-microservice-a/
- backend-microservice-b/
- backend-microservice-c/
- backend_database/
- frontend-web/
- docker-compose.yml

## ⚡ Key Features

- Real-time updates with WebSockets
- Event-driven validation pipeline
- Full audit traceability
- Scalable microservices architecture
- Containerized environment

## ✨ Author

Developed by Kevin 🚀
Exploring scalable systems with Event-Driven Architecture