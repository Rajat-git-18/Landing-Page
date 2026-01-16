// ============================================
// Waitlist Form Handler
// ============================================

document.addEventListener('DOMContentLoaded', function() {
    const waitlistForm = document.getElementById('waitlistForm');
    const submitButton = document.querySelector('.btn-submit');
    
    if (waitlistForm) {
        waitlistForm.addEventListener('submit', async function(e) {
            e.preventDefault();
            
            // Get form data
            const formData = {
                name: document.getElementById('waitlistName').value.trim(),
                email: document.getElementById('waitlistEmail').value.trim(),
                business: document.getElementById('waitlistBusiness').value.trim(),
                businessType: document.getElementById('waitlistType').value,
                phone: document.getElementById('waitlistPhone').value.trim(),
                website: document.getElementById('waitlistWebsite').value.trim(),
                message: document.getElementById('waitlistMessage').value.trim()
            };
            
            // Validate required fields
            if (!formData.name || !formData.email || !formData.business || !formData.businessType) {
                showMessage('Please fill in all required fields', 'error');
                return;
            }
            
            // Validate email
            if (!isValidEmail(formData.email)) {
                showMessage('Please enter a valid email address', 'error');
                return;
            }
            
            // Show loading state
            submitButton.classList.add('loading');
            submitButton.disabled = true;
            
            try {
                // ============================================
                // OPTION 1: EmailJS (Easiest - No Backend Needed)
                // ============================================
                // Uncomment and configure EmailJS below:
                /*
                await sendViaEmailJS(formData);
                */
                
                // ============================================
                // OPTION 2: Your Backend API
                // ============================================
                // Uncomment and configure your API endpoint:
                /*
                await sendToBackend(formData);
                */
                
                // ============================================
                // OPTION 3: Google Sheets (via Apps Script)
                // ============================================
                // Uncomment and configure Google Sheets:
                /*
                await sendToGoogleSheets(formData);
                */
                
                // ============================================
                // OPTION 4: Webhook (Zapier, Make, etc.)
                // ============================================
                // Uncomment and configure webhook:
                /*
                await sendToWebhook(formData);
                */
                
                // ============================================
                // TEMPORARY: For testing (shows data in console)
                // ============================================
                console.log('Waitlist Signup Data:', formData);
                console.log('📧 Email:', formData.email);
                console.log('👤 Name:', formData.name);
                console.log('🏢 Business:', formData.business);
                console.log('📋 Type:', formData.businessType);
                console.log('📞 Phone:', formData.phone || 'Not provided');
                console.log('🌐 Website:', formData.website || 'Not provided');
                console.log('💬 Message:', formData.message || 'Not provided');
                
                // Simulate API call delay
                await new Promise(resolve => setTimeout(resolve, 1000));
                
                // Show success message
                showMessage('Thank you for joining our waitlist! We\'ll notify you when we launch.', 'success');
                
                // Reset form
                waitlistForm.reset();
                
            } catch (error) {
                console.error('Error submitting form:', error);
                showMessage('Something went wrong. Please try again or contact us directly.', 'error');
            } finally {
                // Reset loading state
                submitButton.classList.remove('loading');
                submitButton.disabled = false;
            }
        });
    }
});

// ============================================
// Email Validation
// ============================================

function isValidEmail(email) {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
}

// ============================================
// Show Message (Success/Error)
// ============================================

function showMessage(message, type) {
    // Remove existing message
    const existingMessage = document.querySelector('.form-message');
    if (existingMessage) {
        existingMessage.remove();
    }
    
    // Create message element
    const messageDiv = document.createElement('div');
    messageDiv.className = `form-message ${type}`;
    messageDiv.textContent = message;
    
    // Insert after form
    const form = document.getElementById('waitlistForm');
    form.parentNode.insertBefore(messageDiv, form.nextSibling);
    
    // Auto remove after 5 seconds
    setTimeout(() => {
        messageDiv.remove();
    }, 5000);
}

// ============================================
// OPTION 1: EmailJS Integration
// ============================================
// Steps to set up EmailJS:
// 1. Go to https://www.emailjs.com/
// 2. Create a free account
// 3. Create an email service (Gmail, Outlook, etc.)
// 4. Create an email template
// 5. Get your Public Key, Service ID, and Template ID
// 6. Add EmailJS script to index.html: <script src="https://cdn.jsdelivr.net/npm/@emailjs/browser@3/dist/email.min.js"></script>
// 7. Initialize: emailjs.init("YOUR_PUBLIC_KEY");

async function sendViaEmailJS(formData) {
    // Make sure EmailJS is loaded
    if (typeof emailjs === 'undefined') {
        throw new Error('EmailJS is not loaded. Add the script to your HTML.');
    }
    
    const templateParams = {
        from_name: formData.name,
        from_email: formData.email,
        business_name: formData.business,
        business_type: formData.businessType,
        phone: formData.phone || 'Not provided',
        website: formData.website || 'Not provided',
        message: formData.message || 'Not provided',
        to_email: 'your-email@example.com' // Your email address
    };
    
    // Replace with your EmailJS credentials
    const serviceID = 'YOUR_SERVICE_ID';
    const templateID = 'YOUR_TEMPLATE_ID';
    
    await emailjs.send(serviceID, templateID, templateParams);
}

// ============================================
// OPTION 2: Backend API Integration
// ============================================

async function sendToBackend(formData) {
    const response = await fetch('https://your-api-endpoint.com/api/waitlist', {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json',
        },
        body: JSON.stringify(formData)
    });
    
    if (!response.ok) {
        throw new Error('Failed to submit form');
    }
    
    return await response.json();
}

// ============================================
// OPTION 3: Google Sheets Integration
// ============================================
// Steps to set up Google Sheets:
// 1. Create a Google Sheet
// 2. Go to Extensions > Apps Script
// 3. Create a web app that accepts POST requests
// 4. Deploy it and get the URL
// 5. Use that URL below

async function sendToGoogleSheets(formData) {
    const scriptURL = 'YOUR_GOOGLE_APPS_SCRIPT_URL';
    
    const response = await fetch(scriptURL, {
        method: 'POST',
        mode: 'no-cors',
        headers: {
            'Content-Type': 'application/json',
        },
        body: JSON.stringify(formData)
    });
    
    // Note: no-cors mode doesn't return response, so we assume success
    return true;
}

// ============================================
// OPTION 4: Webhook Integration (Zapier, Make, etc.)
// ============================================
// Steps:
// 1. Create a Zapier/Make account
// 2. Create a webhook trigger
// 3. Get the webhook URL
// 4. Use it below

async function sendToWebhook(formData) {
    const webhookURL = 'YOUR_WEBHOOK_URL';
    
    const response = await fetch(webhookURL, {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json',
        },
        body: JSON.stringify(formData)
    });
    
    if (!response.ok) {
        throw new Error('Failed to submit form');
    }
    
    return await response.json();
}
