# AI Receptionist Landing Page

A modern, responsive landing page for your AI Receptionist product.

## 🚀 Quick Start

1. **Add Your Logo**
   - Save your logo image as `logo.png` in the `images/` folder
   - The logo should be a PNG file with a transparent background (recommended)
   - Recommended size: 200x200px or larger (will be scaled automatically)

2. **Open the Page**
   - Simply open `index.html` in your web browser
   - Or use a local server (recommended):
     ```bash
     # Using Python
     python -m http.server 8000
     
     # Using Node.js
     npx serve
     ```

## 📝 What's Changed for Pre-Launch

This landing page has been optimized for a product in development:

### ✅ Removed:
- ❌ Testimonials section (no customers yet)
- ❌ Fake social proof numbers ("500+ businesses")
- ❌ "Sign In" button (not ready)
- ❌ Detailed pricing plans (replaced with "Coming Soon")

### ✅ Added:
- ✅ "Coming Soon" / "Early Access" messaging
- ✅ Waitlist signup form
- ✅ Development status indicators
- ✅ Updated CTAs: "Join Waitlist" / "Get Early Access"
- ✅ Your custom logo integration

## 🎨 Customization

### Logo
- Place your logo at: `images/logo.png`
- The logo appears in:
  - Navigation bar
  - Demo widget headers

### Colors
Edit `css/style.css` to change the color scheme:
- Primary: `#2563eb` (Blue)
- Secondary: `#10b981` (Green)
- Accent: `#f59e0b` (Orange)

### Waitlist Form
The waitlist form currently shows an alert. To connect it to your backend:
1. Edit `js/waitlist.js`
2. Replace the alert with your API call
3. Or integrate with services like:
   - Mailchimp
   - ConvertKit
   - Google Forms
   - Your own backend

## 📁 File Structure

```
Landing Page/
├── index.html          # Main HTML file
├── css/
│   ├── style.css       # Main styles
│   ├── components.css  # Reusable components
│   └── responsive.css  # Mobile responsiveness
├── js/
│   ├── main.js         # Navigation & core functionality
│   ├── animations.js   # Scroll animations
│   ├── demo-widget.js  # Interactive demo chatbot
│   └── waitlist.js     # Waitlist form handler
├── images/
│   └── logo.png        # YOUR LOGO GOES HERE
└── README.md           # This file
```

## 🔧 Next Steps

1. **Add Your Logo**: Save `logo.png` in the `images/` folder
2. **Connect Waitlist**: Update `js/waitlist.js` to connect to your email service
3. **Update Content**: Customize text, features, and sections as needed
4. **Test**: Open in different browsers and devices
5. **Deploy**: Upload to your hosting service when ready

## 💡 Tips

- The demo widget is fully functional - visitors can interact with it
- All sections are responsive and work on mobile
- The page uses smooth scroll animations
- FAQ section has accordion functionality

## 📧 Support

If you need help customizing the page, refer to the code comments or modify the sections as needed.

---

**Note**: This is a pre-launch version. Update pricing, testimonials, and social proof when you have real data!
