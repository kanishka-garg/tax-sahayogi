const landingState = document.getElementById('landing-state');
const chatState = document.getElementById('chat-state');
const chatHistory = document.getElementById('chat-history');
const mainInput = document.getElementById('main-input');
const profilePopover = document.getElementById('profile-popover');
const contentBody = document.getElementById('content-body');

function toggleProfile() {
    if (profilePopover.style.display === 'none' || profilePopover.style.display === '') {
        profilePopover.style.display = 'block';
    } else {
        profilePopover.style.display = 'none';
    }
}

// Close popover when clicking outside
document.addEventListener('click', function(event) {
    const trigger = document.getElementById('profile-trigger');
    if (!trigger.contains(event.target) && !profilePopover.contains(event.target)) {
        profilePopover.style.display = 'none';
    }
});

function submitPrompt(text) {
    mainInput.value = text;
    handleSend();
}

function handleEnter(event) {
    if (event.key === 'Enter' && !event.shiftKey) {
        event.preventDefault();
        handleSend();
    }
}

function handleSend() {
    const text = mainInput.value.trim();
    if (!text) return;

    // Transition to chat state if in landing state
    if (landingState.classList.contains('active')) {
        landingState.classList.remove('active');
        chatState.classList.add('active');
    }

    // Add user message
    appendUserMessage(text);
    mainInput.value = '';

    // Simulate AI loading and response
    showTypingIndicator();
    
    setTimeout(() => {
        removeTypingIndicator();
        simulateAIResponse(text);
    }, 1500);
}

function appendUserMessage(text) {
    const msgDiv = document.createElement('div');
    msgDiv.className = `message user`;
    
    // As per screenshot 2, user avatar is positioned at the top right of the message container
    // We'll add the avatar and then the bubble below it
    msgDiv.innerHTML = `
        <div style="display:flex; justify-content:flex-end; width:100%; margin-bottom: 8px;">
            <div class="avatar blue">
                <span class="material-symbols-outlined">person</span>
            </div>
        </div>
        <div class="msg-bubble">${escapeHtml(text)}</div>
    `;
    
    chatHistory.appendChild(msgDiv);
    scrollToBottom();
}

function appendAIMessage(text) {
    const msgDiv = document.createElement('div');
    msgDiv.className = `message ai`;
    
    // AI has avatar on left, bubble on right
    msgDiv.innerHTML = `
        <div class="avatar">
            <span class="material-symbols-outlined">api</span>
        </div>
        <div class="msg-bubble">${escapeHtml(text)}</div>
    `;
    
    chatHistory.appendChild(msgDiv);
    scrollToBottom();
}

function showTypingIndicator() {
    const msgDiv = document.createElement('div');
    msgDiv.className = `message ai typing-msg`;
    msgDiv.id = 'typing-indicator-msg';
    
    msgDiv.innerHTML = `
        <div class="avatar">
            <span class="material-symbols-outlined">api</span>
        </div>
        <div class="msg-bubble" style="padding: 16px;">
            <div class="typing-dots">
                <span></span><span></span><span></span><span></span>
            </div>
        </div>
    `;
    
    chatHistory.appendChild(msgDiv);
    scrollToBottom();
}

function removeTypingIndicator() {
    const typingMsg = document.getElementById('typing-indicator-msg');
    if (typingMsg) {
        typingMsg.remove();
    }
}

function simulateAIResponse(userText) {
    const responseText = "Yes, ITC can generally be claimed after the September cut-off if the invoice was missed earlier, provided you meet certain conditions. It's recommended to consult the latest GST notifications to verify specific requirements.";
    appendAIMessage(responseText);
}

function showLanding() {
    chatState.classList.remove('active');
    landingState.classList.add('active');
    chatHistory.innerHTML = ''; // Clear history when going back
}

function scrollToBottom() {
    contentBody.scrollTo({
        top: contentBody.scrollHeight,
        behavior: 'smooth'
    });
}

function escapeHtml(unsafe) {
    return unsafe
         .replace(/&/g, "&amp;")
         .replace(/</g, "&lt;")
         .replace(/>/g, "&gt;")
         .replace(/"/g, "&quot;")
         .replace(/'/g, "&#039;");
}
