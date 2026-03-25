# Microservice A: Client Registration (Producer)

## Description
This microservice is responsible for exposing an API to receive new client registration data. It implements Hexagonal and Clean Architecture principles to ensure business logic is decoupled from infrastructure.

Its primary responsibilities are:

Validating incoming API requests.
Persisting the new client data into the MySQL database (`client` table), including required audit fields.
Publishing a registration event to the `queue.client.register` queue in RabbitMQ for downstream asynchronous processing.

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
- **Infrastructure:** Frameworks, drivers, database adapters, and messaging publishers.