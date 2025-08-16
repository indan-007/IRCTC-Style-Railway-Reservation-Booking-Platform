const fs = require('fs');
const path = require('path');

const trainsDbPath = path.join(__dirname, '..', 'db', 'trains.json');
let trains = [];

try {
    const data = fs.readFileSync(trainsDbPath, 'utf8');
    trains = JSON.parse(data);
} catch (err) {
    console.error("Error reading or parsing trains.json:", err);
}

/**
 * Searches for trains between two stations.
 * Note: This is a simplified search that only checks if the stations are in the route.
 * @param {string} fromStationCode The origin station code.
 * @param {string} toStationCode The destination station code.
 * @param {string} date The date of travel (currently unused in this mock).
 * @returns {Array} A list of trains that match the criteria.
 */
function searchTrains(fromStationCode, toStationCode, date) {
    const results = [];

    for (const train of trains) {
        const fromIndex = train.route.findIndex(s => s.stationCode === fromStationCode);
        const toIndex = train.route.findIndex(s => s.stationCode === toStationCode);

        // Check if both stations exist in the route and in the correct order
        if (fromIndex !== -1 && toIndex !== -1 && fromIndex < toIndex) {
            // Format the response to match the API spec
            const departureTime = train.route[fromIndex].time;
            const arrivalTime = train.route[toIndex].time;

            const availability = train.classes.reduce((acc, cls) => {
                let status = `AVAILABLE ${cls.availableSeats}`;
                if (cls.availableSeats === 0 && cls.waitlist > 0) {
                    status = `WL ${cls.waitlist}`;
                } else if (cls.availableSeats === 0) {
                    status = 'NOT AVAILABLE';
                }
                acc[cls.classCode] = status;
                return acc;
            }, {});

            results.push({
                trainNumber: train.trainNumber,
                trainName: train.trainName,
                departureTime,
                arrivalTime,
                // Duration calculation is omitted for simplicity
                duration: "N/A",
                availability
            });
        }
    }
    return results;
}

module.exports = {
    searchTrains
};
