# 📝 API Reference - IRCTC AI Assistant

This document provides a reference for the REST API endpoints exposed by the backend server. The base URL for all endpoints is `/api`.

---

## Authentication

Currently, the API is open for demonstration purposes. In a production environment, endpoints would be protected using token-based authentication (e.g., JWT).

---

## 1. Chat Endpoint

This is the primary endpoint for interacting with the AI assistant.

-   **Endpoint**: `POST /api/chat`
-   **Description**: Sends a user message to the AI chatbot and receives a response. The backend orchestrates the necessary agents based on the message content.
-   **Request Body**:
    ```json
    {
      "message": "I want to check PNR 1234567890",
      "context": {
        "conversationId": "session_abc123",
        "lastResponseType": "pnr_enquiry"
      }
    }
    ```
-   **Response Body (Success)**:
    ```json
    {
      "response": "The status for PNR 1234567890 is Confirmed (B1, 34).",
      "type": "pnr_status_response",
      "data": {
        "pnr": "1234567890",
        "status": "Confirmed",
        "coach": "B1",
        "seat": 34
      }
    }
    ```
-   **Response Body (Error)**:
    ```json
    {
      "error": "Could not process the request.",
      "details": "Invalid PNR number format."
    }
    ```

---

## 2. PNR Status

Provides a direct, non-chat way to check PNR status.

-   **Endpoint**: `GET /api/pnr/:pnrNumber`
-   **Description**: Retrieves the status of a specific PNR number.
-   **URL Parameters**:
    -   `pnrNumber` (string, required): The 10-digit PNR number.
-   **Response Body (Success)**:
    ```json
    {
      "pnr": "1234567890",
      "trainName": "Rajdhani Express",
      "trainNumber": "12952",
      "from": "NDLS",
      "to": "CSTM",
      "dateOfJourney": "2024-10-28",
      "passengers": [
        {
          "name": "John Doe",
          "bookingStatus": "Confirmed",
          "currentStatus": "Confirmed",
          "coach": "B1",
          "seat": 34
        }
      ]
    }
    ```
-   **Response Body (Not Found)**:
    ```json
    {
      "error": "PNR not found."
    }
    ```

---

## 3. Train Search

Provides a direct endpoint for searching available trains between two stations.

-   **Endpoint**: `GET /api/trains`
-   **Description**: Searches for trains based on origin, destination, and date.
-   **Query Parameters**:
    -   `from` (string, required): The source station code (e.g., "NDLS").
    -   `to` (string, required): The destination station code (e.g., "CSTM").
    -   `date` (string, required): The date of travel in YYYY-MM-DD format.
-   **Response Body (Success)**:
    ```json
    [
      {
        "trainNumber": "12952",
        "trainName": "Rajdhani Express",
        "departureTime": "16:55",
        "arrivalTime": "09:55",
        "duration": "17h 0m",
        "availability": {
          "SL": "NOT AVAILABLE",
          "3A": "AVAILABLE 122",
          "2A": "AVAILABLE 45",
          "1A": "AVAILABLE 10"
        }
      },
      {
        "trainNumber": "22222",
        "trainName": "Duronto Express",
        "departureTime": "22:15",
        "arrivalTime": "15:50",
        "duration": "17h 35m",
        "availability": {
          "SL": "NOT AVAILABLE",
          "3A": "WL 30",
          "2A": "WL 12",
          "1A": "AVAILABLE 2"
        }
      }
    ]
    ```

---

## 4. Booking (Simulated)

Simulates the ticket booking process.

-   **Endpoint**: `POST /api/book`
-   **Description**: Submits booking details and initiates a mock payment flow.
-   **Request Body**:
    ```json
    {
      "trainNumber": "12952",
      "class": "3A",
      "passengers": [
        { "name": "John Doe", "age": 35, "gender": "M" },
        { "name": "Jane Doe", "age": 32, "gender": "F" }
      ],
      "paymentDetails": {
        "method": "UPI",
        "handle": "user@bank"
      }
    }
    ```
-   **Response Body (Success)**:
    ```json
    {
      "success": true,
      "pnr": "9876543210",
      "transactionId": "txn_mock_12345",
      "message": "Booking successful! Your PNR is 9876543210."
    }
    ```
-   **Response Body (Failure)**:
    ```json
    {
      "success": false,
      "message": "Booking failed: Seats are no longer available."
    }
    ```
