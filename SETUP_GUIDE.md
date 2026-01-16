# 🚀 Waitlist Form Setup Guide

This guide will help you set up email notifications when someone joins your waitlist.

## 📋 What Data is Collected

The form now collects:
- ✅ **Full Name** (required)
- ✅ **Email Address** (required)
- ✅ **Business Name** (required)
- ✅ **Business Type** (required - dropdown)
- ✅ **Phone Number** (optional)
- ✅ **Website** (optional)
- ✅ **Message** (optional - business needs)

## 🎯 Setup Options (Choose One)

### **Option 1: EmailJS (Easiest - Recommended for Beginners)**

**Best for:** Quick setup, no backend needed, free tier available

**Steps:**
1. Go to [https://www.emailjs.com/](https://www.emailjs.com/)
2. Sign up for a free account (200 emails/month free)
3. Create an Email Service:
   - Click "Add New Service"
   - Choose Gmail, Outlook, or any email provider
   - Connect your email account
4. Create an Email Template:
   - Click "Create New Template"
   - Use this template:
     ```
     Subject: New Waitlist Signup - {{business_name}}
     
     Name: {{from_name}}
     Email: {{from_email}}
     Business: {{business_name}}
     Business Type: {{business_type}}
     Phone: {{phone}}
     Website: {{website}}
     Message: {{message}}
     ```
   - Save and note your **Template ID**
5. Get your credentials:
   - Go to Account > API Keys
   - Copy your **Public Key**
   - Note your **Service ID** from step 3
6. Update `index.html`:
   - Add this before `</body>`:
     ```html
     <script src="https://cdn.jsdelivr.net/npm/@emailjs/browser@3/dist/email.min.js"></script>
     <script>
         emailjs.init("YOUR_PUBLIC_KEY");
     </script>
     ```
7. Update `js/waitlist.js`:
   - Find the `sendViaEmailJS` function
   - Replace `YOUR_SERVICE_ID` with your Service ID
   - Replace `YOUR_TEMPLATE_ID` with your Template ID
   - Replace `your-email@example.com` with your email
   - Uncomment the `sendViaEmailJS(formData);` line in the submit handler

**Cost:** Free for 200 emails/month, then $15/month

---

### **Option 2: Your Own Backend API**

**Best for:** Full control, custom logic, existing backend

**Steps:**
1. Create an API endpoint (Node.js, Python, PHP, etc.)
2. Example Node.js endpoint:
   ```javascript
   app.post('/api/waitlist', async (req, res) => {
       const { name, email, business, businessType, phone, website, message } = req.body;
       
       // Save to database
       await db.waitlist.create({
           name, email, business, businessType, phone, website, message
       });
       
       // Send email notification
       await sendEmail({
           to: 'your-email@example.com',
           subject: `New Waitlist Signup: ${business}`,
           html: `
               <h2>New Waitlist Signup</h2>
               <p><strong>Name:</strong> ${name}</p>
               <p><strong>Email:</strong> ${email}</p>
               <p><strong>Business:</strong> ${business}</p>
               <p><strong>Type:</strong> ${businessType}</p>
               <p><strong>Phone:</strong> ${phone || 'Not provided'}</p>
               <p><strong>Website:</strong> ${website || 'Not provided'}</p>
               <p><strong>Message:</strong> ${message || 'Not provided'}</p>
           `
       });
       
       res.json({ success: true });
   });
   ```
3. Update `js/waitlist.js`:
   - Find `sendToBackend` function
   - Replace `'https://your-api-endpoint.com/api/waitlist'` with your URL
   - Uncomment `sendToBackend(formData);` in submit handler

---

### **Option 3: Google Sheets (No Coding)**

**Best for:** Simple tracking, free, easy to view data

**Steps:**
1. Create a Google Sheet with columns:
   - Name, Email, Business, Business Type, Phone, Website, Message, Timestamp
2. Go to Extensions > Apps Script
3. Paste this code:
   ```javascript
   function doPost(e) {
       const sheet = SpreadsheetApp.getActiveSheet();
       const data = JSON.parse(e.postData.contents);
       
       sheet.appendRow([
           data.name,
           data.email,
           data.business,
           data.businessType,
           data.phone || '',
           data.website || '',
           data.message || '',
           new Date()
       ]);
       
       // Optional: Send email notification
       MailApp.sendEmail({
           to: 'your-email@example.com',
           subject: `New Waitlist: ${data.business}`,
           body: `New signup from ${data.name} (${data.email})`
       });
       
       return ContentService.createTextOutput(JSON.stringify({success: true}))
           .setMimeType(ContentService.MimeType.JSON);
   }
   ```
4. Deploy:
   - Click "Deploy" > "New deployment"
   - Type: Web app
   - Execute as: Me
   - Who has access: Anyone
   - Click "Deploy"
   - Copy the Web App URL
5. Update `js/waitlist.js`:
   - Find `sendToGoogleSheets` function
   - Replace `YOUR_GOOGLE_APPS_SCRIPT_URL` with your URL
   - Uncomment `sendToGoogleSheets(formData);` in submit handler

---

### **Option 4: Zapier / Make.com Webhook**

**Best for:** Automation, connecting to multiple services

**Steps:**
1. Sign up for [Zapier](https://zapier.com) or [Make.com](https://make.com)
2. Create a new Zap/Scenario
3. Trigger: Webhook by Zapier / HTTP Request
4. Copy the webhook URL
5. Add actions:
   - Send email (Gmail, Outlook, etc.)
   - Add to Google Sheets
   - Add to CRM (HubSpot, Salesforce, etc.)
   - Send Slack notification
6. Update `js/waitlist.js`:
   - Find `sendToWebhook` function
   - Replace `YOUR_WEBHOOK_URL` with your webhook URL
   - Uncomment `sendToWebhook(formData);` in submit handler

---

## 🧪 Testing

1. Open your landing page
2. Fill out the waitlist form
3. Submit it
4. Check:
   - Console (F12) for any errors
   - Your email inbox
   - Your database/sheet/webhook

## 🔧 Current Setup (Testing Mode)

Right now, the form:
- ✅ Validates all fields
- ✅ Shows success/error messages
- ✅ Logs data to browser console (F12)
- ❌ Does NOT send emails (yet)

**To enable email notifications, choose one option above and follow the steps.**

## 📧 Email Notification Template

When someone signs up, you'll receive an email like:

```
Subject: New Waitlist Signup - Acme Corporation

Name: John Doe
Email: john@acme.com
Business: Acme Corporation
Business Type: Medical Practice / Healthcare
Phone: +1 (555) 123-4567
Website: https://acme.com
Message: Looking for 24/7 patient inquiry handling
```

## 🎯 Recommended Setup for Beginners

**Start with EmailJS (Option 1)** - it's the easiest:
- No coding required
- Free tier (200 emails/month)
- Works immediately
- Professional email delivery

## ❓ Troubleshooting

**Form not submitting?**
- Check browser console (F12) for errors
- Make sure all required fields are filled
- Check your internet connection

**Not receiving emails?**
- Verify your email service is connected
- Check spam folder
- Test with a different email address
- Check EmailJS/backend logs

**Data not saving?**
- Verify API endpoint is correct
- Check CORS settings if using backend
- Verify webhook URL is correct

---

**Need help?** Check the code comments in `js/waitlist.js` for detailed instructions.
