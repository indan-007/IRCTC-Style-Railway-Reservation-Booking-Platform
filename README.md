# 🚆 IRCTC AI Assistant - Portfolio Showcase Edition

[![Build Status](https://img.shields.io/badge/build-passing-brightgreen)](https://github.com)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](https://opensource.org/licenses/MIT)
[![Tech Stack](https://img.shields.io/badge/tech-Node.js%20%7C%20Vanilla%20JS%20%7C%20Docker-blueviolet)](./Dockerfile)
[![Project Status](https://img.shields.io/badge/status-showcase%20ready-success)](https://github.com)

An industry-grade, AI-powered railway reservation and ticket booking system. This project simulates a full-stack, enterprise-style platform with a modular, production-like codebase, refined for a professional software engineering portfolio.

![Chatbot UI Screenshot](https://i.imgur.com/example.png) <!-- Replace with a real screenshot of the final UI -->

---

## ✨ Features

- ✅ **AI Chatbot Assistant**: Converse naturally to book tickets, check PNR, and get travel info.
- ✅ **Modern, Responsive UI**: Professional UI/UX inspired by the official IRCTC platform, with a focus on accessibility and mobile-first design.
- ✅ **Full Booking Cycle Simulation**: Search trains, fill passenger details, and complete mock payments.
- ✅ **Real-time PNR Status**: A dedicated, fast PNR status checker.
- ✅ **PWA & Offline Support**: The application is a Progressive Web App that can be "installed" on a device and offers offline caching for core assets.
- ✅ **Dockerized for Production**: Comes with `Dockerfile` and `docker-compose.yml` for easy, consistent deployment.
- ✅ **Mock API & Service Layer**: A robust backend that simulates real-world services (PRS, Payments), making the frontend fully interactive.
- ✅ **CI/CD Ready**: Includes a basic GitHub Actions workflow for continuous integration checks.

## 🛠️ Tech Stack

- **Frontend**: Vanilla JavaScript (ESM), TailwindCSS (pre-built), HTML5, PWA (Service Workers)
- **Backend**: Node.js, Express.js
- **AI/Agents**: Modular, agent-based system (inspired by CrewAI) with placeholder logic for intent recognition.
- **Database**: Mock JSON files (simulating a NoSQL database like MongoDB).
- **Deployment**: Docker, Nginx (via Docker Compose).

---

## 🚀 Getting Started

Follow these instructions to get a copy of the project up and running on your local machine for development and testing.

### 1. Prerequisites

- [Node.js](https://nodejs.org/) (v18.x or later)
- [Docker](https://www.docker.com/products/docker-desktop/) & [Docker Compose](https://docs.docker.com/compose/install/) (Recommended)
- An OpenAI API Key (optional, as the project uses mock AI responses by default).

### 2. Local Installation & Setup

1.  **Clone the repository:**
    ```bash
    git clone https://github.com/your-username/irctc-ai-assistant.git
    cd irctc-ai-assistant
    ```

2.  **Set up environment variables:**
    Create a `.env` file by copying the example. This is where you would put your secret keys.
    ```bash
    cp .env.example .env
    ```
    Open `.env` and add your OpenAI API key if you plan to extend the AI functionality:
    ```
    OPENAI_API_KEY=your_openai_api_key_here
    ```

3.  **Install dependencies:**
    ```bash
    npm install
    ```

4.  **Run the application:**
    This command starts the backend server and serves the frontend.
    ```bash
    npm start
    ```
    Navigate to `http://localhost:3000` in your browser.

### 3. Running with Docker (Recommended)

Using Docker is the easiest way to run the entire application stack, including the Nginx reverse proxy, without installing Node.js on your host machine.

1.  **Build and run the containers in detached mode:**
    ```bash
    docker-compose up --build -d
    ```

2.  **Access the application:**
    Navigate to `http://localhost:8080` in your browser.

3.  **To stop the containers:**
    ```bash
    docker-compose down
    ```

---

## 🚢 Deployment

This project is optimized for deployment on platforms that support Docker or Node.js.

### Deploying on Vercel/Netlify

1.  Push your repository to GitHub.
2.  Create a new project on Vercel or Netlify and connect your GitHub repository.
3.  Configure the build settings:
    - **Build Command**: `npm install` (or leave blank if no build step is needed for the frontend).
    - **Output Directory**: `frontend`
    - **Install Command**: `npm install`
4.  Set up rewrites/proxies to handle API calls. All requests to `/api/*` should be redirected to your backend server (which would need to be deployed separately, e.g., on Heroku or as a serverless function).

### Deploying with Docker on a VPS

1.  Provision a Virtual Private Server (VPS) from a cloud provider (e.g., DigitalOcean, AWS, Linode).
2.  Install Docker and Docker Compose on the server.
3.  Copy your project files to the server (e.g., via `git clone`).
4.  Create your `.env` file with production secrets.
5.  Run `docker-compose up --build -d` to start the application.
6.  Configure your DNS and a web server like Nginx or Caddy on the host to handle SSL and proxy requests to `localhost:8080`.

## 🤝 Contributing

This is a portfolio project, but suggestions and feature requests are welcome! Feel free to open an issue.

## 📜 License

This project is licensed under the MIT License - see the `LICENSE` file for details.

---

⭐ **Star this repo if you find it useful!** ⭐
