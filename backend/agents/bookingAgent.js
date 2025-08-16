const trainService = require('../services/trainService');

/**
 * Handles a booking request from the AI service.
 * In a real app, this would be a stateful conversation.
 * @param {object} entities The entities extracted from the user's message.
 * @returns {object} A response object for the client.
 */
function handle(entities) {
    // For now, return a simple response.
    // A real implementation would check for from/to/date in entities,
    // ask for them if missing, show train results, ask for passenger details, etc.
    return {
        response: "It looks like you want to book a ticket. To search for a train, please tell me the origin, destination, and date of travel.",
        type: "booking_enquiry_start"
    };
}

module.exports = {
    handle
};
