# Peakdoors - MERN Stack Garage Door Web Application

A fully responsive, dynamic MERN-stack (MongoDB, Express, React, Node.js) web application engineered for **Peakdoors**, a premier residential and commercial garage door installation and repair company serving Squamish, Whistler, and British Columbia.

---

## 🏗️ Architecture & Folder Structure

```
peakdoors/
├── backend/
│   ├── config/
│   │   └── db.js                 # MongoDB connection logic with graceful fallback
│   ├── controllers/
│   │   └── quoteController.js    # Quote submission, retrieval, and validation
│   ├── models/
│   │   └── Quote.js              # Mongoose model for Quote requests
│   ├── routes/
│   │   └── quoteRoutes.js        # Express REST API routes (/api/quotes)
│   ├── .env                      # Environment configuration
│   ├── .env.example              # Sample environment template
│   ├── package.json              # Backend dependencies (express, mongoose, cors, morgan, dotenv)
│   └── server.js                 # Main Express server entry point
├── frontend/
│   ├── public/
│   │   └── favicon.svg           # Peakdoors custom garage door SVG icon
│   ├── src/
│   │   ├── components/
│   │   │   ├── TopHeaderBar.jsx          # Section 1: Phone links & Social icons
│   │   │   ├── StickyNavbar.jsx          # Section 2: Logo, standard links & 2 dropdowns
│   │   │   ├── HeroSection.jsx           # Section 3: Muted looping video & required text
│   │   │   ├── QuoteForm.jsx             # Section 4: Overlapping quote form connected to backend
│   │   │   ├── AboutUs.jsx               # Section 5: 50/50 split layout & expandable Read More
│   │   │   ├── CountersSection.jsx       # Section 6: Animated number counters
│   │   │   ├── OurServicesGallery.jsx    # Section 7: 5 photo cards for specialized services
│   │   │   ├── InstallationStatement.jsx # Section 8: Exact 55-word security & durability statement
│   │   │   ├── WhyChooseUsParallax.jsx   # Section 9: Fixed background with 10 feature cards
│   │   │   ├── CallToActionBanner.jsx    # Section 10: Left text & right Quote button
│   │   │   ├── TestimonialsSection.jsx   # Section 11: 3 styled customer reviews
│   │   │   ├── FAQSection.jsx            # Section 12: 5 accordion-style expandable FAQs
│   │   │   ├── MainFooter.jsx            # Section 13: 4-column comprehensive footer
│   │   │   └── SubFooter.jsx             # Section 14: Dark bottom bar with copyright & legal
│   │   ├── App.jsx                       # Main application assembling sections in exact order
│   │   ├── index.css                     # Tailwind directives, fonts, and animation styles
│   │   └── main.jsx                      # React 19 / Vite root mount point
│   ├── index.html                        # HTML5 template with Google fonts & meta tags
│   ├── postcss.config.js                 # PostCSS setup
│   ├── tailwind.config.js                # Tailwind CSS configuration
│   ├── vite.config.js                    # Vite configuration
│   └── package.json                      # Frontend dependencies (React 19, Tailwind, Lucide)
├── package.json                          # Root repository scripts
└── README.md                             # Project documentation
```

---

## 📋 The 14 Frontend Sections (Exact Order)

1. **Top Header Bar (`TopHeaderBar.jsx`)**:
   - Clickable phone links: `+1-604-815-7754`, `+1-604-815-8898`
   - Clickable social icons for Facebook and Instagram
   - 24/7 emergency dispatch and location indicator

2. **Sticky Navbar (`StickyNavbar.jsx`)**:
   - Logo text: **Peakdoors**
   - Standard navigation links: Home, About Us, Contact Us, Suppliers
   - Dropdown 1: **Garage Door Installation**
     - Residential: *Traditional, Carriage House, Modern & Contemporary, Full view glass*
     - Commercial: *Sectional overhead, rolling steel, fire-rated*
   - Dropdown 2: **Services and Repair**
     - *Garage door repair, cable replacement, spring replacement, panel replacement, emergency repair*
   - Fully responsive with mobile drawer navigation

3. **Hero Section (`HeroSection.jsx`)**:
   - Full-width muted, auto-looping background video
   - Required overlay text in plain white:
     > **"Garage Door Repair and Installation for Residential & Commercial Needs"**
   - Quick CTA buttons for instant quote and 24/7 emergency phone dispatch

4. **Quote Form (`QuoteForm.jsx`)**:
   - Positioned overlapping the hero section with elevated shadow
   - Required fields: **Name**, **Phone**, **City**, **Message**, and **Submit** button
   - Connected directly to the Express backend (`POST /api/quotes`)
   - Includes real-time validation, loading spinner, and success/error feedback

5. **About Us (`AboutUs.jsx`)**:
   - 50/50 split layout featuring high-resolution garage door craftsmanship photography
   - Short description of Peakdoors
   - **"Read More About Peakdoors"** toggle button that expands inline to reveal full operational details

6. **Counters Section (`CountersSection.jsx`)**:
   - Animated number counters that trigger when scrolled into view:
     - **Satisfied Clients** (3,850+)
     - **Years of Experience** (18+)
     - **Completed Projects** (5,200+)

7. **Our Services Gallery (`OurServicesGallery.jsx`)**:
   - Grid showcasing 5 photo cards for specialized services:
     1. Garage Door Installation
     2. Torsion Spring Replacement
     3. Cable & Track Replacement
     4. Panel Replacement & Framing
     5. 24/7 Emergency Door Repair

8. **Installation Statement (`InstallationStatement.jsx`)**:
   - Section titled: **"We install professional garage doors installation:"**
   - Followed by **exactly 55 words** of descriptive text:
     > *"Engineered for maximum security and long-lasting durability, our precision-fitted garage doors safeguard your property through every season. Built with commercial-grade hardware, heavy-duty torsion springs, reinforced steel tracks, and high-tensile fasteners, every installation guarantees quiet, smooth operation. Trust our certified technicians to deliver dependable protection, exceptional craftsmanship, and superior performance for your residential or commercial space."*

9. **Why Choose Us (Parallax) (`WhyChooseUsParallax.jsx`)**:
   - Fixed background image (`bg-fixed`) that stays still when scrolling
   - Overlaid with 10 small feature cards:
     1. Quality services
     2. friendly team
     3. expert technicians
     4. 24/7 support
     5. free inspection
     6. 24/7 availability
     7. fast service
     8. Nationwide coverage
     9. Transparent Pricing
     10. Satisfied Guaranteed

10. **Call to Action Banner (`CallToActionBanner.jsx`)**:
    - Left side text: **"Ready to start your door project today? Request Your Quote Today"**
    - Right side: **"Request a Quote"** button that redirects to the contact form (`#quote-form`)

11. **Testimonials Section (`TestimonialsSection.jsx`)**:
    - 3 styled 5-star customer reviews from residential & commercial clients in Squamish and Whistler

12. **FAQ Section (`FAQSection.jsx`)**:
    - 5 accordion-style expandable FAQs with smooth toggle animations

13. **Main Footer (`MainFooter.jsx`) (4 Columns)**:
    - **Col 1 (About Us)**: *"Peakdoors delivers reliable, high-quality residential and commercial garage door solutions, including expert repairs, seamless installations, and exceptional customer service, all tailored to meet your specific needs."*
    - **Col 2 (Navigation)**: Home, About Us, Services & Repair, Suppliers, Gallery, Contact Us
    - **Col 3 (Our Services)**: Garage Door Repair, Cable Replacement, Panel Replacement, Emergency Repair, Spring Replacement
    - **Col 4 (Contact Us)**: `dhdoorco@gmail.com`, `#15 - 38936 Queens Way, Squamish, BC, V8B 0V2`, `+1-604-815-7754`, `+1-604-815-8898`

14. **Sub-footer (`SubFooter.jsx`)**:
    - Dark bottom bar:
      - Left: `2026 © Peakdoors | All Rights Reserved`
      - Right: `Privacy Policy | Terms & Conditions | Disclaimer`

---

## 🚀 Getting Started

### 1. Prerequisites
- **Node.js** (v18+)
- **MongoDB** (Local instance or MongoDB Atlas URI)

### 2. Backend Setup
```bash
cd backend
npm install
npm run dev
```
The Express backend starts on `http://localhost:5000`.

### 3. Frontend Setup
```bash
cd frontend
npm install
npm run dev
```
The React Vite frontend starts on `http://localhost:5173`.

---

## 📡 REST API Endpoints

| Method | Endpoint | Description |
|---|---|---|
| `POST` | `/api/quotes` | Submit a new quote request (`name`, `phone`, `city`, `message`) |
| `GET` | `/api/quotes` | Retrieve all submitted quotes |
| `GET` | `/api/quotes/:id` | Retrieve single quote by ID |
| `GET` | `/api/health` | Service health status check |
