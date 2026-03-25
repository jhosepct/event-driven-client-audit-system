# Microservice C: Audit (Consumer)

## Description
This microservice acts as the final consumer in the event-driven architecture. It implements Hexagonal and Clean Architecture principles to ensure business logic is decoupled from infrastructure.

Its primary responsibilities are:

Consuming validated messages from the `queue.client.audit` queue.
Performing the final persistence of the event data into the MySQL database (`client_event` table) to maintain full traceability of the process.

## Tech Stack

- **Framework:** NestJS
- **Language:** TypeScript
- **Database:** MySQL
- **Message Broker:** RabbitMQ

## Project Setup

Ensure you have the global Docker orchestration running (from the root workspace).
Copy the example environment variables:

```
cp .env.example .env
```

Install dependencies (if running locally outside of Docker for development):

```
npm install
```

## Running the Application

This service is designed to be run via `docker compose` from the parent directory. However, you can run it locally using:

```
npm run start
```

(development)

```
npm run start:dev
```

(watch mode)

## Architecture

This project follows a Hexagonal Architecture pattern. The codebase is divided into:

- **Domain:** Enterprise business rules, entities, and repository interfaces.
- **Application:** Use cases and application-specific business rules.
- **Infrastructure:** Frameworks, drivers, database adapters, and messaging consumers.