// Chatbot and UI interaction script

// Initialize chat messages
let chatMessages = [];

// Function to display information for selected module
function showModule(module) {
    const infoDisplay = document.getElementById('info-display');
    let content = `<h2>${module.charAt(0).toUpperCase() + module.slice(1)} Information</h2>`;

    switch(module) {
        case 'academic':
            content += '<h3>Academic Schedules</h3><ul>';
            campusData.academic.schedules.forEach(schedule => {
                content += `<li>${schedule.course}: ${schedule.time}</li>`;
            });
            content += '</ul>';
            break;
        case 'facilities':
            content += '<h3>Facility Timings</h3><ul>';
            Object.entries(campusData.facilities.timings).forEach(([facility, time]) => {
                content += `<li>${facility.charAt(0).toUpperCase() + facility.slice(1)}: ${time}</li>`;
            });
            content += '</ul>';
            break;
        case 'events':
            content += '<h3>Campus Events</h3><ul>';
            campusData.events.forEach(event => {
                content += `<li>${event.name} - ${event.date} at ${event.location}</li>`;
            });
            content += '</ul>';
            break;
        case 'dining':
            content += '<h3>Dining Services</h3><ul>';
            campusData.dining.services.forEach(service => {
                content += `<li>${service}</li>`;
            });
            content += '</ul>';
            break;
        case 'library':
            content += '<h3>Library Resources</h3><ul>';
            campusData.library.resources.forEach(resource => {
                content += `<li>${resource}</li>`;
            });
            content += '</ul>';
            break;
        case 'admin':
            content += '<h3>Administrative Procedures</h3><ul>';
            campusData.admin.procedures.forEach(procedure => {
                content += `<li>${procedure}</li>`;
            });
            content += '</ul>';
            break;
    }

    infoDisplay.innerHTML = content;
}

// Function to send message to chatbot
function sendMessage() {
    const userInput = document.getElementById('user-input');
    const message = userInput.value.trim();
    if (message === '') return;

    // Add user message to chat
    addMessage('user', message);
    userInput.value = '';

    // Process message and get bot response
    const response = processQuery(message);
    addMessage('bot', response);
}

// Function to add message to chat
function addMessage(sender, text) {
    const chatMessagesDiv = document.getElementById('chat-messages');
    const messageDiv = document.createElement('div');
    messageDiv.className = `message ${sender}-message`;
    messageDiv.textContent = text;
    chatMessagesDiv.appendChild(messageDiv);
    chatMessagesDiv.scrollTop = chatMessagesDiv.scrollHeight;
}

// Function to process user query and generate response
function processQuery(query) {
    const lowerQuery = query.toLowerCase();

    // Academic related queries
    if (lowerQuery.includes('schedule') || lowerQuery.includes('class') || lowerQuery.includes('academic')) {
        let response = 'Here are the current academic schedules:\n';
        campusData.academic.schedules.forEach(schedule => {
            response += `${schedule.course}: ${schedule.time}\n`;
        });
        return response;
    }

    // Facility timings
    if (lowerQuery.includes('facility') || lowerQuery.includes('timing') || lowerQuery.includes('open') || lowerQuery.includes('close')) {
        let response = 'Facility timings:\n';
        Object.entries(campusData.facilities.timings).forEach(([facility, time]) => {
            response += `${facility.charAt(0).toUpperCase() + facility.slice(1)}: ${time}\n`;
        });
        return response;
    }

    // Events
    if (lowerQuery.includes('event') || lowerQuery.includes('happening')) {
        let response = 'Upcoming campus events:\n';
        campusData.events.forEach(event => {
            response += `${event.name} on ${event.date} at ${event.location}\n`;
        });
        return response;
    }

    // Dining
    if (lowerQuery.includes('dining') || lowerQuery.includes('food') || lowerQuery.includes('eat') || lowerQuery.includes('cafeteria')) {
        let response = 'Dining services available:\n';
        campusData.dining.services.forEach(service => {
            response += `${service}\n`;
        });
        return response;
    }

    // Library
    if (lowerQuery.includes('library') || lowerQuery.includes('book') || lowerQuery.includes('study')) {
        let response = 'Library resources:\n';
        campusData.library.resources.forEach(resource => {
            response += `${resource}\n`;
        });
        return response;
    }

    // Administrative procedures
    if (lowerQuery.includes('admin') || lowerQuery.includes('procedure') || lowerQuery.includes('registration') || lowerQuery.includes('fee') || lowerQuery.includes('transcript')) {
        let response = 'Administrative procedures:\n';
        campusData.admin.procedures.forEach(procedure => {
            response += `${procedure}\n`;
        });
        return response;
    }

    // General responses
    if (lowerQuery.includes('hello') || lowerQuery.includes('hi')) {
        return 'Hello! How can I help you with campus information today?';
    }

    if (lowerQuery.includes('thank') || lowerQuery.includes('thanks')) {
        return 'You\'re welcome! Is there anything else I can assist you with?';
    }

    // Default response
    return 'I\'m sorry, I didn\'t understand that. Try asking about academic schedules, facility timings, campus events, dining services, library resources, or administrative procedures.';
}

// Allow sending message with Enter key
document.getElementById('user-input').addEventListener('keypress', function(e) {
    if (e.key === 'Enter') {
        sendMessage();
    }
});
