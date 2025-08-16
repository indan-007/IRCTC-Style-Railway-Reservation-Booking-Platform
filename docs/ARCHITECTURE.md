# 🏛️ System Architecture - IRCTC AI Assistant

This document provides a detailed overview of the system architecture for the IRCTC AI Assistant. The design emphasizes modularity, scalability, and a separation of concerns, inspired by enterprise-grade application patterns.

## Core Principles

- **Modularity**: Each component (Frontend, Backend, AI Agents) is self-contained and can be developed, deployed, and scaled independently.
- **Separation of Concerns**: The frontend is responsible for presentation, the backend for business logic and orchestration, and the AI system for intelligent processing.
- **API-Driven**: Communication between the frontend and backend happens exclusively through a well-defined REST API.

---

## Diagram: High-Level Architecture

```
+------------------+      +--------------------+      +----------------------+
|   User Browser   |      |   Nginx (Proxy)    |      |  Node.js/Express App |
| (Frontend UI)    |<---->| (Port 8080)        |<---->|   (Backend Server)   |
+------------------+      +--------------------+      +----------------------+
       |                                                    |
       | (Static Files: HTML/CSS/JS)                        | (API Calls)
       +----------------------------------------------------+
                                                          |
+----------------------------------------------------------------------------------------+
| Backend Server (Node.js)                                                               |
| +----------------------+  +---------------------+   +--------------------------------+ |
| |   API Gateway Layer  |  |  AI Service Layer   |   |      Mock Services Layer       | |
| | (Routes, Middleware) |  | (Orchestrates Agents)|   | (Simulates external systems)   | |
| +----------------------+  +---------------------+   +--------------------------------+ |
|           |                        |                           |                     |
|           v                        v                           v                     |
| +----------------------+  +---------------------+   +--------------------------------+ |
| | Express REST API     |  |    Agent System     |   |    Mock PRS/Payment/DB         | |
| | (/api/...)           |  | - Booking Agent     |   | - /db/trains.json              | |
| +----------------------+  | - PNR Agent         |   | - /services/payment.js         | |
|                           | - Tatkal Agent      |   |                                | |
|                           +---------------------+   +--------------------------------+ |
|                                      |                                                 |
|                                      v                                                 |
|                           +---------------------+                                      |
|                           | OpenAI API (External)|                                      |
|                           +---------------------+                                      |
+----------------------------------------------------------------------------------------+

```

---

## Component Breakdown

### 1. Frontend (`/frontend`)

-   **Technology**: Vanilla JavaScript (ES Modules), TailwindCSS, HTML5.
-   **Responsibilities**:
    -   Rendering the user interface (Chatbot, forms, status pages).
    -   Managing client-side state (e.g., current conversation, form inputs).
    -   Communicating with the backend via the REST API (`/api`).
    -   Implementing PWA features (Service Worker for caching and offline support).
-   **Key Files**:
    -   `index.html`: The single-page application shell.
    -   `js/app.js`: Main application entry point, orchestrates other modules.
    -   `js/modules/api.js`: Handles all communication with the backend.
    -   `js/modules/ui.js`: Manages all DOM manipulations and UI updates.
    -   `sw.js`: The service worker for PWA functionality.

### 2. Backend (`/backend`)

-   **Technology**: Node.js, Express.js.
-   **Responsibilities**:
    -   Providing a RESTful API for the frontend.
    -   Orchestrating the AI agents to handle user requests.
    -   Interacting with mock databases and services to simulate real-world operations.
    -   Serving the frontend static files.
-   **Key Components**:
    -   **`server.js`**: The main entry point. Initializes the Express server and middleware.
    -   **API Routes (`/api`)**: Defines the API endpoints (e.g., `/api/chat`, `/api/pnr`). Each route maps to a controller function.
    -   **AI Service (`/services/aiService.js`)**: The "brain" that interprets user intent from the chat and delegates tasks to the appropriate agent.
    -   **Agents (`/agents`)**: A collection of modules, each with a specific responsibility (e.g., `bookingAgent.js`, `pnrAgent.js`). They contain the logic to perform tasks.
    -   **Mock DB (`/db`)**: JSON files that act as a simple, in-memory database for trains, bookings, etc.

### 3. AI Agent System (`/backend/agents`)

-   **Concept**: Inspired by agent-based architectures like CrewAI. Each agent is an expert in a specific domain.
-   **Workflow**:
    1.  A user's chat message is received by the `aiService`.
    2.  The `aiService` (acting as a router or orchestrator) determines the user's intent.
    3.  It invokes the appropriate agent (e.g., `pnrAgent.js` for a PNR query).
    4.  The agent executes its task, potentially calling mock services (like the PRS DB).
    5.  The result is returned to the `aiService`, which formats a user-friendly response.
    6.  This response is sent back to the frontend.

### 4. Mock Services & DB (`/backend/services`, `/backend/db`)

-   **Purpose**: To simulate external systems that a real IRCTC platform would interact with, allowing the application to be fully functional in a local environment.
-   **Components**:
    -   **PRS Simulator (`/db/trains.json`, `/db/bookings.json`)**: Mock data for train schedules, seat availability, and PNR records.
    -   **Payment Gateway Simulator (`/services/payment.js`)**: A mock service that simulates payment processing, returning success or failure responses.

### 5. Deployment & Infrastructure (Docker)

-   **`Dockerfile`**: Defines a multi-stage build process to create an optimized, lightweight Docker image for the Node.js application.
-   **`docker-compose.yml`**: Orchestrates the deployment of the application stack, including:
    -   `app` service: The Node.js application container.
    -   `nginx` service: A reverse proxy that sits in front of the app. It handles incoming traffic, serves static assets with caching headers, and forwards API requests to the Node.js service. This simulates a realistic production setup.
-   **`nginx.conf`**: The configuration for Nginx, including gzip compression and mock CDN headers for added realism.
