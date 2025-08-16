// This service acts as the orchestrator for the AI agents.
// It receives a message, determines the user's intent, and delegates to the appropriate agent.

const pnrAgent = require('../agents/pnrAgent');
const bookingAgent = require('../agents/bookingAgent');

/**
 * A very simple intent parser based on keywords.
 * In a real application, this would use an NLU model (like from OpenAI).
 * @param {string} message The user's message.
 * @returns {object} An object with the determined intent and any extracted entities.
 */
function simpleIntentParser(message) {
    const lowerMessage = message.toLowerCase();

    // PNR Status Intent
    const pnrMatch = lowerMessage.match(/(?:pnr|status of)\s*(\d{10})/);
    if (pnrMatch) {
        return { intent: 'check_pnr', entities: { pnrNumber: pnrMatch[1] } };
    }
    if (lowerMessage.includes('pnr') || lowerMessage.includes('status')) {
        return { intent: 'check_pnr', entities: {} }; // PNR number might be missing
    }

    // Booking Intent
    if (lowerMessage.includes('book') || lowerMessage.includes('ticket')) {
        // A real implementation would extract from, to, date, etc.
        return { intent: 'book_ticket', entities: {} };
    }

    // Greeting Intent
    if (lowerMessage.startsWith('hi') || lowerMessage.startsWith('hello')) {
        return { intent: 'greeting', entities: {} };
    }

    return { intent: 'unknown', entities: {} };
}


/**
 * Handles an incoming chat message, routes it to an agent, and returns a response.
 * @param {string} message The user's message.
 * @param {object} context The conversation context.
 * @returns {Promise<object>} A response object to be sent to the client.
 */
async function handleMessage(message, context) {
    const { intent, entities } = simpleIntentParser(message);
    let response;

    switch (intent) {
        case 'greeting':
            response = {
                response: "Hello! How can I help you today? You can ask me to book a ticket or check a PNR status.",
                type: "greeting_response"
            };
            break;

        case 'check_pnr':
            response = pnrAgent.handle(entities);
            break;

        case 'book_ticket':
            response = bookingAgent.handle(entities);
            break;

        default:
            response = {
                response: "I'm sorry, I didn't understand that. Please try asking to 'book a ticket' or 'check PNR status'.",
                type: "unknown_intent_response"
            };
            break;
    }

    return response;
}


module.exports = {
    handleMessage
};
