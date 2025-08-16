const BASE_URL = '/api';

/**
 * A helper function to handle fetch responses.
 * @param {Response} response The fetch response object.
 * @returns {Promise<any>} The response JSON data.
 * @throws {Error} If the response is not ok.
 */
async function handleResponse(response) {
    if (!response.ok) {
        const errorData = await response.json().catch(() => ({ message: 'An unknown error occurred' }));
        throw new Error(errorData.error || `HTTP error! status: ${response.status}`);
    }
    return response.json();
}

/**
 * Sends a chat message to the backend.
 * @param {string} message The user's message.
 * @param {object} context The current conversation context.
 * @returns {Promise<any>} The AI's response.
 */
export async function sendChatMessage(message, context) {
    const response = await fetch(`${BASE_URL}/chat`, {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json',
        },
        body: JSON.stringify({ message, context }),
    });
    return handleResponse(response);
}

/**
 * Fetches the status for a given PNR number.
 * @param {string} pnrNumber The 10-digit PNR number.
 * @returns {Promise<any>} The PNR status data.
 */
export async function getPnrStatus(pnrNumber) {
    const response = await fetch(`${BASE_URL}/pnr/${pnrNumber}`);
    return handleResponse(response);
}

/**
 * Searches for trains.
 * @param {string} from Station code for origin.
 * @param {string} to Station code for destination.
 * @param {string} date Date in YYYY-MM-DD format.
 * @returns {Promise<any>} A list of trains.
 */
export async function searchTrains(from, to, date) {
    const response = await fetch(`${BASE_URL}/trains?from=${from}&to=${to}&date=${date}`);
    return handleResponse(response);
}

/**
 * Books a ticket.
 * @param {object} bookingDetails The details for the booking.
 * @returns {Promise<any>} The booking confirmation.
 */
export async function bookTicket(bookingDetails) {
    const response = await fetch(`${BASE_URL}/book`, {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json',
        },
        body: JSON.stringify(bookingDetails),
    });
    return handleResponse(response);
}
