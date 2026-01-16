// ============================================
// Demo Widget Functionality
// ============================================

document.addEventListener('DOMContentLoaded', function() {
    // Demo responses for the widget
    const demoResponses = [
        "I'd be happy to help! What would you like to know?",
        "Great question! Our AI receptionist can help with scheduling appointments, answering FAQs, and capturing leads 24/7.",
        "Yes, we offer a 14-day free trial with no credit card required. You can get started in less than 5 minutes!",
        "Our AI receptionist integrates with just one line of code. No technical skills needed!",
        "We have three plans: Starter ($29/mo), Professional ($79/mo), and Enterprise ($199/mo). All include a free trial.",
        "Absolutely! You can customize colors, position, and train it with your business information.",
        "Our AI receptionist works 24/7, so you'll never miss a customer inquiry, even after business hours.",
        "Yes! We support multiple languages and can handle voice and text input.",
        "Setup takes less than 5 minutes. Just sign up, customize, and add one line of code to your website.",
        "You can schedule appointments, answer questions, capture leads, and forward requests to your team automatically."
    ];
    
    // Initialize both demo widgets
    initDemoWidget('demoWidget', 'widgetInput', 'widgetSend', 'widgetMessages');
    initDemoWidget('demoWidgetLarge', 'demoInput', 'demoSend', 'demoMessages');
    
    function initDemoWidget(widgetId, inputId, sendId, messagesId) {
        const widget = document.getElementById(widgetId);
        const input = document.getElementById(inputId);
        const sendBtn = document.getElementById(sendId);
        const messagesContainer = document.getElementById(messagesId);
        
        if (!widget || !input || !sendBtn || !messagesContainer) {
            return;
        }
        
        // Send message function
        function sendMessage() {
            const messageText = input.value.trim();
            if (!messageText) return;
            
            // Add user message
            addMessage(messageText, 'user');
            input.value = '';
            
            // Show typing indicator
            showTypingIndicator();
            
            // Simulate AI response after delay
            setTimeout(() => {
                hideTypingIndicator();
                const response = getRandomResponse(messageText);
                addMessage(response, 'bot');
                
                // Scroll to bottom
                messagesContainer.scrollTop = messagesContainer.scrollHeight;
            }, 1000 + Math.random() * 1000);
        }
        
        // Add message to chat
        function addMessage(text, type) {
            const messageDiv = document.createElement('div');
            messageDiv.className = `message ${type}-message`;
            
            const contentDiv = document.createElement('div');
            contentDiv.className = 'message-content';
            contentDiv.textContent = text;
            
            messageDiv.appendChild(contentDiv);
            messagesContainer.appendChild(messageDiv);
            
            // Scroll to bottom
            messagesContainer.scrollTop = messagesContainer.scrollHeight;
        }
        
        // Show typing indicator
        function showTypingIndicator() {
            const typingDiv = document.createElement('div');
            typingDiv.className = 'message bot-message typing-indicator';
            typingDiv.id = 'typing-indicator';
            
            const contentDiv = document.createElement('div');
            contentDiv.className = 'message-content';
            contentDiv.innerHTML = '<span class="typing-dots"><span>.</span><span>.</span><span>.</span></span>';
            
            typingDiv.appendChild(contentDiv);
            messagesContainer.appendChild(typingDiv);
            messagesContainer.scrollTop = messagesContainer.scrollHeight;
        }
        
        // Hide typing indicator
        function hideTypingIndicator() {
            const typingIndicator = document.getElementById('typing-indicator');
            if (typingIndicator) {
                typingIndicator.remove();
            }
        }
        
        // Get random response based on user input
        function getRandomResponse(userInput) {
            const lowerInput = userInput.toLowerCase();
            
            // Keyword-based responses
            if (lowerInput.includes('price') || lowerInput.includes('cost') || lowerInput.includes('pricing')) {
                return "We have three plans: Starter ($29/mo), Professional ($79/mo), and Enterprise ($199/mo). All plans include a 14-day free trial with no credit card required!";
            }
            
            if (lowerInput.includes('trial') || lowerInput.includes('free')) {
                return "Yes! All plans include a 14-day free trial. No credit card required. You can get started in less than 5 minutes!";
            }
            
            if (lowerInput.includes('setup') || lowerInput.includes('install') || lowerInput.includes('integrate')) {
                return "Setup is super easy! Just sign up, customize your chatbot, and add one line of code to your website. No technical skills needed!";
            }
            
            if (lowerInput.includes('feature') || lowerInput.includes('what can') || lowerInput.includes('do')) {
                return "Our AI receptionist can schedule appointments, answer questions, capture leads, handle multi-language conversations, and work 24/7!";
            }
            
            if (lowerInput.includes('custom') || lowerInput.includes('brand')) {
                return "Absolutely! You can customize colors, position, appearance, and train it with your business information to match your brand perfectly.";
            }
            
            if (lowerInput.includes('hello') || lowerInput.includes('hi') || lowerInput.includes('hey')) {
                return "Hello! I'm an AI receptionist demo. Ask me anything about the product - pricing, features, setup, or how it works!";
            }
            
            // Default random response
            return demoResponses[Math.floor(Math.random() * demoResponses.length)];
        }
        
        // Event listeners
        sendBtn.addEventListener('click', sendMessage);
        
        input.addEventListener('keypress', function(e) {
            if (e.key === 'Enter') {
                sendMessage();
            }
        });
        
        // Focus input on widget click
        widget.addEventListener('click', function() {
            input.focus();
        });
    }
    
    // Add typing dots animation CSS
    const style = document.createElement('style');
    style.textContent = `
        .typing-dots {
            display: inline-flex;
            gap: 4px;
        }
        .typing-dots span {
            width: 8px;
            height: 8px;
            background: var(--text-light);
            border-radius: 50%;
            animation: typing 1.4s infinite;
        }
        .typing-dots span:nth-child(2) {
            animation-delay: 0.2s;
        }
        .typing-dots span:nth-child(3) {
            animation-delay: 0.4s;
        }
        @keyframes typing {
            0%, 60%, 100% {
                transform: translateY(0);
                opacity: 0.7;
            }
            30% {
                transform: translateY(-10px);
                opacity: 1;
            }
        }
    `;
    document.head.appendChild(style);
});
