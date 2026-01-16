# ⚡ Quick Start - Enable Email Notifications

## 🎯 Fastest Way (5 Minutes)

### Step 1: Sign up for EmailJS
1. Go to: https://www.emailjs.com/
2. Click "Sign Up Free"
3. Verify your email

### Step 2: Connect Your Email
1. In EmailJS dashboard, click "Add New Service"
2. Choose "Gmail" (or your email provider)
3. Click "Connect Account"
4. Authorize EmailJS to send emails
5. **Copy the Service ID** (you'll need this)

### Step 3: Create Email Template
1. Click "Create New Template"
2. Use this template:
   ```
   Subject: New Waitlist Signup - {{business_name}}
   
   New Waitlist Signup!
   
   Name: {{from_name}}
   Email: {{from_email}}
   Business: {{business_name}}
   Business Type: {{business_type}}
   Phone: {{phone}}
   Website: {{website}}
   Message: {{message}}
   ```
3. Click "Save"
4. **Copy the Template ID**

### Step 4: Get Your Public Key
1. Click "Account" in top right
2. Go to "General" tab
3. **Copy your Public Key**

### Step 5: Update Your Code

**Edit `index.html`** - Add before `</body>` (around line 513):
```html
<script src="https://cdn.jsdelivr.net/npm/@emailjs/browser@3/dist/email.min.js"></script>
<script>
    emailjs.init("YOUR_PUBLIC_KEY_HERE");
</script>
```

**Edit `js/waitlist.js`** - Find line ~45 and uncomment:
```javascript
await sendViaEmailJS(formData);
```

Then find the `sendViaEmailJS` function (around line 120) and update:
```javascript
const serviceID = 'YOUR_SERVICE_ID_HERE';  // Paste from Step 2
const templateID = 'YOUR_TEMPLATE_ID_HERE'; // Paste from Step 3
```

### Step 6: Test It!
1. Open your `index.html` in browser
2. Fill out the waitlist form
3. Submit it
4. Check your email inbox! 🎉

---

## 📊 What You'll Receive

When someone signs up, you'll get an email with:
- ✅ Their name and email
- ✅ Business name and type
- ✅ Phone number (if provided)
- ✅ Website (if provided)
- ✅ Their message about business needs

---

## 🆘 Need Help?

See `SETUP_GUIDE.md` for:
- Alternative methods (Google Sheets, Backend API, Webhooks)
- Troubleshooting
- Advanced setup

---

**That's it!** You're now receiving email notifications for every waitlist signup! 🚀
