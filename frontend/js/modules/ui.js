// --- DOM Element Selectors ---
const chatWindow = document.getElementById('chat-window');
const pnrResultContainer = document.getElementById('pnr-result-container');

let spinnerElement = null;

/**
 * Adds a message to the chat window.
 * @param {string} text The message text.
 * @param {'user' | 'bot'} type The type of message.
 * @param {object} [data] Optional data to render in a structured way.
 */
export function addMessage(text, type, data = null) {
    const messageDiv = document.createElement('div');
    messageDiv.className = `message ${type}-message`;

    const textP = document.createElement('p');
    textP.className = 'text';
    textP.textContent = text;
    messageDiv.appendChild(textP);

    // If there's structured data, render it (e.g., PNR status)
    if (data && type === 'bot') {
        const dataPre = document.createElement('pre');
        dataPre.className = 'mt-2 p-2 bg-gray-200 rounded text-xs';
        dataPre.textContent = JSON.stringify(data, null, 2);
        messageDiv.appendChild(dataPre);
    }

    chatWindow.appendChild(messageDiv);
    chatWindow.scrollTop = chatWindow.scrollHeight; // Auto-scroll to the bottom
}

/**
 * Displays a loading spinner in the chat window.
 */
export function showSpinner() {
    if (spinnerElement) return; // Spinner already showing
    spinnerElement = document.createElement('div');
    spinnerElement.className = 'message bot-message';
    spinnerElement.innerHTML = '<div class="spinner"></div>';
    chatWindow.appendChild(spinnerElement);
    chatWindow.scrollTop = chatWindow.scrollHeight;
}

/**
 * Hides the loading spinner.
 */
export function hideSpinner() {
    if (spinnerElement) {
        spinnerElement.remove();
        spinnerElement = null;
    }
}

/**
 * Displays the result of a PNR check in its dedicated container.
 * @param {object} result The PNR data or an error object.
 */
export function displayPnrResult(result) {
    pnrResultContainer.innerHTML = ''; // Clear previous results
    const resultDiv = document.createElement('div');

    if (result.error) {
        resultDiv.className = 'text-red-600';
        resultDiv.textContent = result.error;
    } else {
        resultDiv.className = 'p-2 bg-green-100 border border-green-300 rounded';
        const passenger = result.passengers[0];
        resultDiv.innerHTML = `
            <strong>${result.trainName} (${result.trainNumber})</strong><br>
            From: ${result.from} To: ${result.to}<br>
            Date: ${result.dateOfJourney}<br>
            Status: <strong class="text-green-800">${passenger.currentStatus} (${passenger.coach}, ${passenger.seat})</strong>
        `;
    }
    pnrResultContainer.appendChild(resultDiv);
}

/**
 * Clears the PNR result container.
 */
export function clearPnrResult() {
    pnrResultContainer.innerHTML = '';
}
