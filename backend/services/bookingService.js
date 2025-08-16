/**
 * Simulates booking a ticket.
 * In a real application, this would involve:
 * - Checking seat availability.
 * - Locking the seats.
 * - Processing payment.
 * - Creating a PNR and writing to the bookings database.
 * - Updating seat availability in the trains database.
 * For this mock, we just return a successful response.
 * @param {object} bookingDetails The details of the booking.
 * @returns {object} A result object with success status and mock data.
 */
function bookTicket(bookingDetails) {
    console.log("Simulating booking with details:", bookingDetails);

    // Generate a random PNR for the mock response
    const newPnr = Math.floor(1000000000 + Math.random() * 9000000000).toString();

    return {
        success: true,
        pnr: newPnr,
        transactionId: `txn_mock_${Date.now()}`,
        message: `Booking successful! Your PNR is ${newPnr}.`
    };
}

module.exports = {
    bookTicket
};
