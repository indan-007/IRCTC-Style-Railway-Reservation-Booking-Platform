const fs = require('fs');
const path = require('path');

const bookingsDbPath = path.join(__dirname, '..', 'db', 'bookings.json');

let bookings = {};

// Load bookings from the mock DB file
try {
    const data = fs.readFileSync(bookingsDbPath, 'utf8');
    bookings = JSON.parse(data);
} catch (err) {
    console.error("Error reading or parsing bookings.json:", err);
}

/**
 * Checks the status of a given PNR number.
 * @param {string} pnrNumber The 10-digit PNR number.
 * @returns {object | null} The booking object if found, otherwise null.
 */
function checkPnr(pnrNumber) {
    return bookings[pnrNumber] || null;
}

module.exports = {
    checkPnr
};
