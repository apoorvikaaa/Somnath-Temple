# Somnath Temple - Smart Crowd Management System

A comprehensive web-based crowd management system for Somnath Temple with advanced features for pilgrims, temple administration, and emergency services.

## 🌟 Features

### 1. Pilgrim-Facing Features (User Side)

#### Digital Darshan & Virtual Queue System
- Online darshan slot booking with QR-code enabled entry
- Estimated waiting time before arrival
- Priority booking options for elderly and differently-abled visitors
- SMS and email notifications with QR codes

#### Real-Time Crowd Updates
- Live crowd density maps with color-coded areas (green = free, red = crowded)
- Waiting time forecasts at entry gates, sanctum, food areas, and parking
- AI-powered crowd predictions based on historical data

#### Multilingual Support
- Website available in English, Hindi, and Gujarati
- Easy language switching from any page

#### Pilgrim Guidance & Navigation
- Interactive temple map with all facilities
- Locations for toilets, water, medical aid, shoe stands, prasadam counters
- Wheelchair-friendly navigation routes

#### Travel & Parking Assistance
- Live parking availability across multiple zones
- Smart parking guidance with nearest available slots
- Free shuttle bus service information
- Real-time traffic updates

#### Emergency Alerts & Notifications
- SOS button for immediate emergency assistance
- Emergency contacts for medical, security, fire, and police
- Push notifications for crowd surges and weather warnings

#### Inclusivity Tools
- Wheelchair-friendly navigation routes
- Separate booking/queue for senior citizens & differently-abled
- Priority entry system

### 2. Temple Administration Dashboard

#### AI/ML Crowd Prediction Models
- Forecast daily/weekly crowd inflow using historical data
- Holiday calendar integration
- Early warning system for crowd surges

#### Smart Queue & Ticket Analytics
- Track ticket bookings, cancellations, slot utilization
- Real-time visitor entry/exit flow monitoring
- Queue management controls

#### IoT & Surveillance Integration
- Live CCTV feed monitoring (4 cameras)
- AI-powered crowd density heatmaps
- Alerts when areas exceed safe capacity

#### Staff & Resource Management
- Real-time staff deployment tracking
- Security personnel, volunteers, medical staff, cleaning staff management
- Quick deployment controls

#### Analytics & Insights
- Visitor trend analysis (7-day view)
- Peak hours analysis
- Booking source breakdown
- 24-hour crowd predictions

### 3. Emergency & Safety Module

#### SOS System
- One-click emergency assistance
- Medical emergency alerts
- Security help requests
- Lost person reporting
- Fire/evacuation protocols

#### Emergency Contacts
- Temple Security: +91-2876-233200
- Medical: +91-2876-233201
- Police: 100
- Ambulance: 108

### 4. Additional Features

#### Live Darshan Streaming
- Watch live temple rituals online
- Daily aarti timings display
- Online donation system

#### Multilingual Chatbot
- 24/7 automated assistance
- Answers queries about timings, facilities, routes, rituals
- Quick reply options for common questions

## 🚀 Getting Started

### Prerequisites
- Modern web browser (Chrome, Firefox, Safari, Edge)
- Internet connection for external libraries (Font Awesome, Chart.js)

### Installation

1. Clone or download the repository
2. Open `index.html` in your web browser
3. No server setup required - runs entirely in the browser

### File Structure

```
windsurf-project-2/
├── index.html              # Main landing page
├── virtual-queue.html      # Virtual queue booking system
├── live-crowd.html         # Live crowd monitoring
├── admin-dashboard.html    # Admin control panel
├── devotee-login.html      # Devotee login page
├── devotee-register.html   # Devotee registration page
├── admin-login.html        # Admin login page
├── styles.css              # Complete styling (2400+ lines)
├── script.js               # Main JavaScript functionality
├── virtual-queue.js        # Virtual queue specific JS
├── live-crowd.js           # Live crowd monitoring JS
├── admin-dashboard.js      # Admin dashboard JS
├── auth.js                 # Authentication functionality
├── translations.js         # Multilingual translations
└── README.md              # This file
```

## 📱 Pages Overview

### 1. Home Page (`index.html`)
- Hero section with temple information
- Quick access feature cards
- Live crowd status overview
- Interactive temple facilities map
- Smart parking system
- Live darshan streaming
- Temple guidelines

### 2. Virtual Queue (`virtual-queue.html`)
- Online booking form
- Current queue status (General & Priority)
- Slot availability visualization
- How it works guide
- Booking status checker

### 3. Live Crowd Monitoring (`live-crowd.html`)
- Real-time crowd density heatmap
- Area-wise detailed statistics
- AI-powered crowd predictions
- Traffic and weather updates
- Active alerts system

### 4. Admin Dashboard (`admin-dashboard.html`)
- Key metrics overview
- Real-time monitoring panels
- Live CCTV feeds
- Queue management controls
- Staff deployment system
- Analytics and insights
- Incident management
- Quick action buttons

### 5. Devotee Login (`devotee-login.html`)
- Email/Mobile login
- Password authentication
- Remember me option
- Social login (Google, Facebook)
- Forgot password link
- Registration link

### 6. Devotee Registration (`devotee-register.html`)
- Full name and contact details
- Email and mobile verification
- Password creation with strength validation
- State selection
- Priority user option (senior/differently-abled)
- Terms & conditions acceptance
- Social registration options

### 7. Admin Login (`admin-login.html`)
- Secure admin ID authentication
- Password protection
- Two-factor authentication (OTP)
- Remember device option
- Security monitoring notice
- System administrator contact

## 🎨 Design Features

- **Responsive Design**: Works seamlessly on desktop, tablet, and mobile
- **Modern UI**: Clean, intuitive interface with smooth animations
- **Color-Coded System**: 
  - Green: Low crowd/available
  - Yellow: Medium crowd/limited
  - Red: High crowd/full
- **Accessibility**: WCAG compliant with keyboard navigation support

## 🔧 Technology Stack

- **HTML5**: Semantic markup
- **CSS3**: Modern styling with Flexbox and Grid
- **JavaScript (ES6+)**: Interactive functionality
- **Chart.js**: Data visualization
- **Font Awesome**: Icon library
- **Google Fonts**: Poppins font family

## 🌐 Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)
- Mobile browsers (iOS Safari, Chrome Mobile)

## 🔐 Security Features

- Form validation
- Secure booking ID generation
- Emergency alert system
- Admin authentication (to be implemented with backend)

## 📊 Key Metrics Tracked

- Daily visitor count
- Average wait time
- Current capacity utilization
- Virtual booking statistics
- Peak hour analysis
- Parking availability
- Staff deployment efficiency

## 🚦 Future Enhancements

### Phase 2 (Backend Integration)
- Real database integration
- Actual QR code generation
- SMS/Email gateway integration
- Payment gateway for donations
- User authentication system

### Phase 3 (Advanced Features)
- Mobile app (iOS & Android)
- AR/VR temple navigation
- Drone integration for aerial monitoring
- IoT sensor integration
- Machine learning for better predictions
- Integration with city traffic systems

### Phase 4 (Scalability)
- Cloud deployment (AWS/Azure/GCP)
- Multi-temple support
- API for third-party integrations
- Advanced analytics dashboard
- Automated reporting system

## 📞 Support

For technical support or queries:
- Email: info@somnathtemple.org
- Phone: +91-2876-233200

## 📄 License

© 2025 Shree Somnath Trust. All rights reserved.

## 🙏 Acknowledgments

- Shree Somnath Trust
- Temple Administration
- Security and Medical Staff
- All Volunteers

---

**Note**: This is a demonstration/prototype system. For production deployment, backend integration, database setup, and security hardening are required.
