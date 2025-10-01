// Smooth scrolling for navigation links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const targetId = this.getAttribute('href');
        if (targetId === '#') return;
        
        const targetElement = document.querySelector(targetId);
        if (targetElement) {
            const headerHeight = document.querySelector('header').offsetHeight;
            const targetPosition = targetElement.getBoundingClientRect().top + window.pageYOffset - headerHeight - 20;
            
            window.scrollTo({
                top: targetPosition,
                behavior: 'smooth'
            });
            
            // Update active link
            document.querySelectorAll('nav a').forEach(link => link.classList.remove('active'));
            this.classList.add('active');
        }
    });
});

// Update active link on scroll
window.addEventListener('scroll', () => {
    const scrollPosition = window.scrollY + 100;
    
    document.querySelectorAll('section').forEach(section => {
        const sectionTop = section.offsetTop;
        const sectionHeight = section.offsetHeight;
        const sectionId = section.getAttribute('id');
        
        if (scrollPosition >= sectionTop && scrollPosition < sectionTop + sectionHeight) {
            document.querySelectorAll('nav a').forEach(link => {
                link.classList.remove('active');
                if (link.getAttribute('href') === `#${sectionId}`) {
                    link.classList.add('active');
                }
            });
        }
    });
});

// Form submission handling
const bookingForm = document.getElementById('booking-form');
if (bookingForm) {
    bookingForm.addEventListener('submit', function(e) {
        e.preventDefault();
        
        // Get form data
        const formData = {
            date: document.getElementById('date').value,
            timeSlot: document.getElementById('time-slot').value,
            devotees: document.getElementById('devotees').value
        };
        
        // Basic validation
        if (!formData.date || !formData.timeSlot || !formData.devotees) {
            alert('Please fill in all fields');
            return;
        }
        
        // Here you would typically send the data to a server
        console.log('Form submitted:', formData);
        
        // Show success message
        alert(`Darshan booked successfully!\nDate: ${formData.date}\nTime: ${formData.timeSlot}\nDevotees: ${formData.devotees}`);
        
        // Reset form
        this.reset();
    });
}

// Set minimum date to today for date input
const dateInput = document.getElementById('date');
if (dateInput) {
    const today = new Date();
    const maxDate = new Date();
    maxDate.setMonth(today.getMonth() + 3); // Allow booking up to 3 months in advance
    
    const formatDate = (date) => {
        const year = date.getFullYear();
        const month = String(date.getMonth() + 1).padStart(2, '0');
        const day = String(date.getDate()).padStart(2, '0');
        return `${year}-${month}-${day}`;
    };
    
    dateInput.min = formatDate(today);
    dateInput.max = formatDate(maxDate);
}

// Simulate real-time crowd updates (in a real app, this would come from a server)
function updateCrowdStatus() {
    const crowdLevels = ['low', 'medium', 'high'];
    const waitTimes = {
        low: '5-15 mins',
        medium: '20-40 mins',
        high: '45-60 mins'
    };
    
    const currentCrowd = crowdLevels[Math.floor(Math.random() * crowdLevels.length)];
    const nextCrowd = crowdLevels[Math.floor(Math.random() * crowdLevels.length)];
    
    const currentCrowdElement = document.querySelector('.crowd-level.high');
    const nextCrowdElement = document.querySelector('.crowd-level.medium');
    
    if (currentCrowdElement) {
        currentCrowdElement.textContent = currentCrowd.charAt(0).toUpperCase() + currentCrowd.slice(1);
        currentCrowdElement.className = `crowd-level ${currentCrowd}`;
        currentCrowdElement.nextElementSibling.textContent = `Wait Time: ~${waitTimes[currentCrowd]}`;
    }
    
    if (nextCrowdElement) {
        nextCrowdElement.textContent = nextCrowd.charAt(0).toUpperCase() + nextCrowd.slice(1);
        nextCrowdElement.className = `crowd-level ${nextCrowd}`;
        nextCrowdElement.nextElementSibling.textContent = `Projected Wait: ~${waitTimes[nextCrowd]}`;
    }
}

// Update crowd status every 2 minutes (120000 ms)
setInterval(updateCrowdStatus, 120000);

// Initial call to set the crowd status
updateCrowdStatus();

// Add animation on scroll
const animateOnScroll = () => {
    const elements = document.querySelectorAll('.status-card, .guideline, .booking-container');
    
    elements.forEach(element => {
        const elementPosition = element.getBoundingClientRect().top;
        const screenPosition = window.innerHeight / 1.3;
        
        if (elementPosition < screenPosition) {
            element.style.opacity = '1';
            element.style.transform = 'translateY(0)';
        }
    });
};

// Set initial styles for animation
document.addEventListener('DOMContentLoaded', () => {
    const elements = document.querySelectorAll('.status-card, .guideline, .booking-container');
    elements.forEach(element => {
        element.style.opacity = '0';
        element.style.transform = 'translateY(20px)';
        element.style.transition = 'opacity 0.5s ease, transform 0.5s ease';
    });
    
    // Initial check for elements in viewport
    animateOnScroll();
    
    // Add scroll event listener
    window.addEventListener('scroll', animateOnScroll);
    
    // Set current year in footer
    const currentYear = new Date().getFullYear();
    const yearElement = document.querySelector('.footer-bottom p');
    if (yearElement) {
        yearElement.textContent = yearElement.textContent.replace('2025', currentYear);
    }
});

// Chatbot functionality
const chatbotToggle = document.getElementById('chatbot-toggle');
const chatbotWidget = document.getElementById('chatbot-widget');
const chatbotClose = document.getElementById('chatbot-close');
const chatbotSend = document.getElementById('chatbot-send');
const chatbotInput = document.getElementById('chatbot-input-field');
const chatbotMessages = document.getElementById('chatbot-messages');

if (chatbotToggle) {
    chatbotToggle.addEventListener('click', () => {
        chatbotWidget.classList.toggle('active');
    });
}

if (chatbotClose) {
    chatbotClose.addEventListener('click', () => {
        chatbotWidget.classList.remove('active');
    });
}

// Quick reply buttons
document.querySelectorAll('.quick-reply').forEach(button => {
    button.addEventListener('click', function() {
        const query = this.textContent;
        handleChatbotQuery(query);
    });
});

// Send message
if (chatbotSend) {
    chatbotSend.addEventListener('click', sendChatMessage);
}

if (chatbotInput) {
    chatbotInput.addEventListener('keypress', (e) => {
        if (e.key === 'Enter') {
            sendChatMessage();
        }
    });
}

function sendChatMessage() {
    const message = chatbotInput.value.trim();
    if (message) {
        addChatMessage(message, 'user');
        chatbotInput.value = '';
        
        // Simulate bot response
        setTimeout(() => {
            handleChatbotQuery(message);
        }, 500);
    }
}

function addChatMessage(message, sender) {
    const messageDiv = document.createElement('div');
    messageDiv.className = sender === 'user' ? 'user-message' : 'bot-message';
    messageDiv.innerHTML = `<p>${message}</p>`;
    chatbotMessages.appendChild(messageDiv);
    chatbotMessages.scrollTop = chatbotMessages.scrollHeight;
}

function handleChatbotQuery(query) {
    const lowerQuery = query.toLowerCase();
    let response = '';
    
    if (lowerQuery.includes('timing') || lowerQuery.includes('time')) {
        response = 'Temple is open daily from 6:00 AM to 9:30 PM. Aarti timings: Morning 7 AM, Noon 12 PM, Evening 7 PM, Night 9:30 PM.';
    } else if (lowerQuery.includes('crowd') || lowerQuery.includes('status')) {
        response = 'Current crowd status is moderate. Best time to visit today is between 2 PM - 4 PM. Check our Live Crowd page for real-time updates.';
    } else if (lowerQuery.includes('parking')) {
        response = 'Zone A has 45 spots available, Zone B has 12 spots. Free shuttle service runs every 15 minutes from parking to temple entrance.';
    } else if (lowerQuery.includes('facilities') || lowerQuery.includes('facility')) {
        response = 'We have toilets, drinking water, medical aid, prasadam counters, wheelchair access, and mother & child rooms. Check the Facilities section for locations.';
    } else if (lowerQuery.includes('book') || lowerQuery.includes('queue')) {
        response = 'You can book your darshan slot through our Virtual Queue system. You\'ll receive a QR code via SMS for quick entry.';
    } else {
        response = 'I can help you with temple timings, crowd status, parking, facilities, and darshan booking. What would you like to know?';
    }
    
    addChatMessage(response, 'bot');
}

// SOS Modal functionality
const sosBtn = document.getElementById('sos-btn');
const sosModal = document.getElementById('sos-modal');
const modalClose = document.querySelector('.modal-close');

if (sosBtn) {
    sosBtn.addEventListener('click', () => {
        sosModal.classList.add('active');
    });
}

if (modalClose) {
    modalClose.addEventListener('click', () => {
        sosModal.classList.remove('active');
    });
}

if (sosModal) {
    sosModal.addEventListener('click', (e) => {
        if (e.target === sosModal) {
            sosModal.classList.remove('active');
        }
    });
}

// Emergency button handlers
document.querySelectorAll('.emergency-btn').forEach(btn => {
    btn.addEventListener('click', function() {
        const type = this.querySelector('span').textContent;
        alert(`Emergency alert sent: ${type}\nHelp is on the way!`);
        sosModal.classList.remove('active');
    });
});

// Language selector
const languageSelect = document.getElementById('language-select');
if (languageSelect) {
    languageSelect.addEventListener('change', function() {
        const lang = this.value;
        changeLanguage(lang);
    });
}

// Load translations if available
if (typeof changeLanguage !== 'function') {
    // Fallback if translations.js is not loaded
    window.changeLanguage = function(lang) {
        localStorage.setItem('preferredLanguage', lang);
        console.log('Language changed to:', lang);
        alert(`Language changed to: ${lang === 'en' ? 'English' : lang === 'hi' ? 'Hindi' : 'Gujarati'}\n\nPage will reload to apply changes.`);
        location.reload();
    };
}

// Mobile menu toggle
const mobileMenuToggle = document.getElementById('mobile-menu-toggle');
const navLinks = document.querySelector('.nav-links');

if (mobileMenuToggle) {
    mobileMenuToggle.addEventListener('click', () => {
        navLinks.classList.toggle('active');
    });
}

// Initialize Chart.js for crowd prediction
const crowdChartCanvas = document.getElementById('crowdChart');
if (crowdChartCanvas && typeof Chart !== 'undefined') {
    crowdChartCanvas.style.height = '250px';
    const ctx = crowdChartCanvas.getContext('2d');
    new Chart(ctx, {
        type: 'line',
        data: {
            labels: ['Now', '1hr', '2hr', '3hr', '4hr', '5hr', '6hr'],
            datasets: [{
                label: 'Predicted Crowd Level',
                data: [85, 78, 65, 45, 38, 52, 70],
                borderColor: 'rgb(212, 175, 55)',
                backgroundColor: 'rgba(212, 175, 55, 0.1)',
                tension: 0.4
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: {
                legend: {
                    display: false
                }
            },
            scales: {
                y: {
                    beginAtZero: true,
                    max: 100,
                    ticks: {
                        callback: function(value) {
                            return value + '%';
                        }
                    }
                }
            }
        }
    });
}
