# Database Initialization Scripts

## Description
This repository contains the SQL initialization scripts for the MySQL database required by the event-driven microservices architecture. It defines the schemas for persisting client registrations and auditing the asynchronous events.

## Repository Structure
The SQL files are located inside the `script/` folder, structured to be executed sequentially:

- **`script/01_client.sql`**: Creates the `client` table. Used by **Microservice A (Producer)** to store new client records.
- **`script/02_client_event.sql`**: Creates the `client_event` table. Used by **Microservice C (Consumer/Audit)** to maintain full traceability of the system's events.

Both tables include the mandatory audit fields: `audit_state`, `audit_insert_date`, and `audit_insert_user`.

## How to Run

These scripts are designed to run automatically when the MySQL Docker container is created for the first time. 

In the global orchestrator (`docker-compose.yml`), this repository's `script` folder is mounted as a volume to the MySQL initialization directory:

```yaml
volumes:
  - ./backend_database/script:/docker-entrypoint-initdb.d