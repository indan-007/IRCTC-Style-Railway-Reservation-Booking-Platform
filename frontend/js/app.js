import * as api from './modules/api.js';
import * as ui from './modules/ui.js';

// --- DOM Element Selectors ---
const chatInput = document.getElementById('chat-input');
const chatSubmitBtn = document.getElementById('chat-submit-btn');
const pnrInput = document.getElementById('pnr-input');
const pnrSubmitBtn = document.getElementById('pnr-submit-btn');

// --- State ---
let conversationContext = {
    conversationId: `session_${Date.now()}`
};

// --- Event Handlers ---

/**
 * Handles the submission of a chat message.
 */
async function handleChatSubmit() {
    const message = chatInput.value.trim();
    if (!message) return;

    ui.addMessage(message, 'user');
    chatInput.value = '';
    ui.showSpinner();

    try {
        const response = await api.sendChatMessage(message, conversationContext);
        ui.hideSpinner();
        ui.addMessage(response.response, 'bot', response.data);
        // Update context for next message if needed
        // conversationContext.lastResponseType = response.type;
    } catch (error) {
        console.error("Chat Error:", error);
        ui.hideSpinner();
        ui.addMessage('Sorry, something went wrong. Please try again.', 'bot');
    }
}

/**
 * Handles the submission of a PNR status check.
 */
async function handlePnrSubmit() {
    const pnr = pnrInput.value.trim();
    if (!pnr || !/^\d{10}$/.test(pnr)) {
        ui.displayPnrResult({ error: 'Please enter a valid 10-digit PNR.' });
        return;
    }

    ui.clearPnrResult();
    // You could add a spinner here as well

    try {
        const result = await api.getPnrStatus(pnr);
        ui.displayPnrResult(result);
    } catch (error) {
        console.error("PNR Error:", error);
        ui.displayPnrResult({ error: 'Could not fetch PNR status.' });
    }
}

// --- Event Listeners ---
chatSubmitBtn.addEventListener('click', handleChatSubmit);
chatInput.addEventListener('keydown', (e) => {
    if (e.key === 'Enter') {
        handleChatSubmit();
    }
});

pnrSubmitBtn.addEventListener('click', handlePnrSubmit);
pnrInput.addEventListener('keydown', (e) => {
    if (e.key === 'Enter') {
        handlePnrSubmit();
    }
});

// --- PWA Service Worker Registration ---
if ('serviceWorker' in navigator) {
    window.addEventListener('load', () => {
        navigator.serviceWorker.register('/sw.js')
            .then(registration => {
                console.log('ServiceWorker registration successful with scope: ', registration.scope);
            })
            .catch(err => {
                console.log('ServiceWorker registration failed: ', err);
            });
    });
}

// --- Initial Message ---
console.log("App initialized.");
