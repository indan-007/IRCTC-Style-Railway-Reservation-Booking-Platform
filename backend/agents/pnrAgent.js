const pnrService = require('../services/pnrService');

/**
 * Handles a PNR status request from the AI service.
 * @param {object} entities The entities extracted from the user's message.
 * @returns {object} A response object for the client.
 */
function handle(entities) {
    const { pnrNumber } = entities;

    if (!pnrNumber) {
        return {
            response: "It looks like you want to check a PNR status. Please provide the 10-digit PNR number.",
            type: "pnr_enquiry_missing_number"
        };
    }

    const pnrData = pnrService.checkPnr(pnrNumber);

    if (!pnrData) {
        return {
            response: `Sorry, I could not find any details for PNR number ${pnrNumber}. Please check the number and try again.`,
            type: "pnr_status_not_found"
        };
    }

    // Format a user-friendly response string
    const passenger = pnrData.passengers[0];
    const responseText = `Status for PNR ${pnrData.pnr} (${pnrData.trainName}) is: ${passenger.currentStatus}. Coach: ${passenger.coach || 'N/A'}, Seat: ${passenger.seat || 'N/A'}.`;

    return {
        response: responseText,
        type: "pnr_status_response",
        data: pnrData
    };
}

module.exports = {
    handle
};
