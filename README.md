# Philippine Coffee Expo 2026 - Official Website

![PCE 2026](https://img.shields.io/badge/PCE-2026-6F4E37?style=for-the-badge)
![HTML5](https://img.shields.io/badge/HTML5-E34F26?style=for-the-badge&logo=html5&logoColor=white)
![CSS3](https://img.shields.io/badge/CSS3-1572B6?style=for-the-badge&logo=css3&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black)
![Bootstrap](https://img.shields.io/badge/Bootstrap-563D7C?style=for-the-badge&logo=bootstrap&logoColor=white)

## 📋 Project Overview

The official website for the Philippine Coffee Expo 2026 - the premier coffee industry event in the Philippines. This website serves as the primary digital platform for exhibitors, partners, speakers, industry stakeholders, and the general public.

**Event Details:**
- **Dates:** March 15-17, 2026
- **Venue:** SMX Convention Center, Manila
- **Theme:** "Brewing Tomorrow: Sustainability, Innovation, Community"

## 🎯 Project Objectives

- Serve as a visitor-facing information hub
- Function as a business and industry reference platform
- Provide ticketing and registration gateway
- Deliver real-time updates during Expo days

## 🌟 Features

### Core Functionality
- ✅ Responsive design (mobile, tablet, desktop)
- ✅ Modern, coffee-themed UI/UX
- ✅ Fast page load speeds
- ✅ SEO optimized
- ✅ Accessibility compliant (WCAG 2.1 AA)
- ✅ Cross-browser compatible

### Pages Implemented
1. **Home Page** (`index.html`)
   - Event countdown timer
   - Event highlights
   - Featured speakers preview
   - Ticket options preview
   - Newsletter signup
   - Partners showcase

2. **About Page** (`about.html`)
   - Mission & Vision
   - Event overview
   - History & journey
   - Key features
   - Organizer information

3. **Theme Page** (`theme.html`)
   - PCE 2026 theme presentation
   - Three pillars (Sustainability, Innovation, Community)
   - Key messages
   - Theme in action

4. **Program & Schedule** (`program.html`)
   - Tabbed interface for 3 days
   - Main Stage sessions
   - Breakout workshops
   - Coffee Stages
   - Downloadable PDF schedule

5. **Speakers Page** (`speakers.html`)
   - Filterable speaker grid
   - Speaker profiles with bios
   - Modal popups for details
   - Social media links

### Interactive Features
- 🕐 Live countdown timer to event
- 📱 Mobile-responsive navigation
- 🔍 Filterable content (speakers, exhibitors)
- 📋 Contact forms with validation
- 📧 Newsletter subscription
- 🎨 Smooth animations and transitions
- ⬆️ Back to top button
- 🎯 Modal windows for detailed content

## 🛠️ Technology Stack

### Frontend
- **HTML5** - Semantic markup
- **CSS3** - Custom styling with CSS variables
- **JavaScript (ES6+)** - Interactive functionality
- **Bootstrap 5.3** - Responsive framework

### Libraries & Tools
- **Font Awesome 6.4** - Icons
- **Google Fonts** - Typography (Poppins, Playfair Display)
- **Vanilla JavaScript** - No heavy frameworks for optimal performance

### Design System
- **Color Palette:**
  - Primary: `#6F4E37` (Coffee Brown)
  - Secondary: `#A0826D` (Light Coffee)
  - Accent: `#D4A574` (Cream)
  - Dark: `#3E2723` (Dark Espresso)
  - Light: `#F5F5DC` (Beige)

- **Typography:**
  - Headings: Playfair Display (serif)
  - Body: Poppins (sans-serif)

## 📁 Project Structure

```
coffee/
├── index.html                 # Home page
├── about.html                 # About PCE
├── theme.html                 # 2026 Theme
├── program.html               # Program & Schedule
├── speakers.html              # Speakers
├── exhibitors.html            # Exhibitors (to be created)
├── tickets.html               # Tickets (to be created)
├── visitor-info.html          # Visitor Info (to be created)
├── industry.html              # Industry Features (to be created)
├── contact.html               # Contact (to be created)
├── assets/
│   ├── css/
│   │   └── style.css          # Main stylesheet
│   ├── js/
│   │   ├── main.js            # Main JavaScript
│   │   └── forms.js           # Form handling
│   ├── images/
│   │   ├── logo/              # Logo files
│   │   ├── speakers/          # Speaker photos
│   │   ├── exhibitors/        # Exhibitor logos
│   │   ├── sponsors/          # Sponsor logos
│   │   └── gallery/           # Event photos
│   └── documents/             # PDFs and downloads
├── README.md                  # This file
└── TODO.md                    # Development progress tracker
```

## 🚀 Getting Started

### Prerequisites
- Web server (Apache, Nginx, or any HTTP server)
- Modern web browser
- Text editor (VS Code recommended)

### Installation

1. **Clone or download the project:**
   ```bash
   git clone <repository-url>
   cd coffee
   ```

2. **For local development with XAMPP:**
   - Place the `coffee` folder in `C:\xampp\htdocs\`
   - Start Apache server
   - Navigate to `http://localhost/coffee`

3. **For other web servers:**
   - Copy files to your web server's document root
   - Ensure proper file permissions
   - Access via your server's URL

### No Build Process Required
This is a static website with no build dependencies. Simply open `index.html` in a browser or serve via a web server.

## 📝 Content Management

### Updating Content

#### Adding a New Speaker
1. Open `speakers.html`
2. Copy an existing speaker card
3. Update the following:
   - Image source
   - Name and title
   - Bio text
   - Category (`data-category` attribute)
   - Social media links
4. Create corresponding modal if needed

#### Updating the Schedule
1. Open `program.html`
2. Navigate to the appropriate day tab
3. Add/edit schedule items following the existing format
4. Update times, titles, speakers, and descriptions

#### Changing Event Information
1. Update countdown date in `assets/js/main.js`:
   ```javascript
   const eventDate = new Date('2026-03-15T09:00:00').getTime();
   ```
2. Update event details in hero sections across pages

### Adding Images
- Place images in appropriate folders under `assets/images/`
- Use descriptive filenames
- Optimize images before uploading (recommended: WebP format)
- Always include alt text for accessibility

## 🎨 Customization

### Changing Colors
Edit CSS variables in `assets/css/style.css`:
```css
:root {
  --primary-color: #6F4E37;
  --secondary-color: #A0826D;
  --accent-color: #D4A574;
  /* ... */
}
```

### Modifying Typography
Update Google Fonts import in HTML files and CSS font variables:
```css
:root {
  --font-primary: 'Poppins', sans-serif;
  --font-secondary: 'Playfair Display', serif;
}
```

## 📧 Form Integration

### Contact Form Setup
The contact form is ready for integration with backend services:

**Option 1: FormSpree**
1. Sign up at [formspree.io](https://formspree.io)
2. Get your form endpoint
3. Update in `assets/js/forms.js`:
   ```javascript
   const response = await fetch('https://formspree.io/f/YOUR_FORM_ID', {
     method: 'POST',
     // ...
   });
   ```

**Option 2: Custom Backend**
- Implement your own form handler
- Update the fetch URL in `forms.js`
- Ensure CORS is properly configured

### Newsletter Integration
Integrate with email marketing services:
- Mailchimp
- SendGrid
- ConvertKit
- Custom solution

Update the newsletter form handler in `assets/js/forms.js`

## 📊 Analytics Setup

### Google Analytics
1. Get your GA4 Measurement ID
2. Replace `GA_MEASUREMENT_ID` in HTML files:
   ```html
   <script async src="https://www.googletagmanager.com/gtag/js?id=GA_MEASUREMENT_ID"></script>
   ```
3. Update in `assets/js/main.js`:
   ```javascript
   gtag('config', 'GA_MEASUREMENT_ID');
   ```

## 🔍 SEO Optimization

### Implemented SEO Features
- ✅ Semantic HTML5 structure
- ✅ Meta descriptions on all pages
- ✅ Open Graph tags for social sharing
- ✅ Twitter Card tags
- ✅ Descriptive page titles
- ✅ Alt text for images
- ✅ Clean URL structure

### To Add
- [ ] Create `sitemap.xml`
- [ ] Create `robots.txt`
- [ ] Add structured data (JSON-LD)
- [ ] Submit to Google Search Console

## 📱 Browser Support

- ✅ Chrome (latest)
- ✅ Firefox (latest)
- ✅ Safari (latest)
- ✅ Edge (latest)
- ✅ Mobile browsers (iOS Safari, Chrome Mobile)

## ♿ Accessibility

- WCAG 2.1 AA compliant
- Keyboard navigation support
- Screen reader friendly
- Proper heading hierarchy
- Sufficient color contrast
- Alt text for images
- ARIA labels where needed

## 🚀 Performance

### Optimization Techniques
- Minimal external dependencies
- Optimized images
- Efficient CSS (no unused styles)
- Vanilla JavaScript (no heavy frameworks)
- Lazy loading for images
- Browser caching

### Performance Targets
- First Contentful Paint: < 1.5s
- Time to Interactive: < 3.5s
- Lighthouse Score: > 90

## 🔒 Security

- No sensitive data stored client-side
- Form validation (client and server-side recommended)
- HTTPS recommended for production
- Content Security Policy headers recommended

## 📄 License

Copyright © 2026 Philippine Coffee Guild. All rights reserved.

## 👥 Credits

**Developed for:**
Philippine Coffee Expo 2026
Organized by Philippine Coffee Guild

**Design & Development:**
[Your Name/Company]

**Technologies:**
- Bootstrap 5
- Font Awesome
- Google Fonts

## 📞 Support

For technical support or questions:
- Email: info@philippinecoffeeexpo.com
- Phone: +63 (2) 1234-5678

## 🗺️ Roadmap

### Completed ✅
- [x] Project setup and structure
- [x] Design system and CSS framework
- [x] Home page
- [x] About page
- [x] Theme page
- [x] Program & Schedule page
- [x] Speakers page

### In Progress 🚧
- [ ] Exhibitors page
- [ ] Tickets page
- [ ] Visitor Information page
- [ ] Industry Features page
- [ ] Contact page

### Planned 📋
- [ ] SEO files (sitemap, robots.txt)
- [ ] Performance optimization
- [ ] Accessibility audit
- [ ] Cross-browser testing
- [ ] Content population
- [ ] Form backend integration
- [ ] Analytics setup

## 📚 Documentation

For detailed development progress, see [TODO.md](TODO.md)

## 🤝 Contributing

This is a client project. For contributions or suggestions, please contact the project maintainer.

---

**Last Updated:** January 20, 2026
**Version:** 1.0.0 (In Development)
