// Admin Dashboard JavaScript

// Initialize all charts
if (typeof Chart !== 'undefined') {
    // Visitor Trend Chart
    const visitorTrendCanvas = document.getElementById('visitorTrendChart');
    if (visitorTrendCanvas) {
        visitorTrendCanvas.style.height = '250px';
        new Chart(visitorTrendCanvas.getContext('2d'), {
            type: 'line',
            data: {
                labels: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'],
                datasets: [{
                    label: 'Visitors',
                    data: [2100, 2300, 2500, 2200, 2400, 3200, 2847],
                    borderColor: 'rgb(212, 175, 55)',
                    backgroundColor: 'rgba(212, 175, 55, 0.1)',
                    tension: 0.4,
                    fill: true
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                plugins: {
                    legend: {
                        display: false
                    }
                }
            }
        });
    }
    
    // Peak Hours Chart
    const peakHoursCanvas = document.getElementById('peakHoursChart');
    if (peakHoursCanvas) {
        peakHoursCanvas.style.height = '250px';
        new Chart(peakHoursCanvas.getContext('2d'), {
            type: 'bar',
            data: {
                labels: ['6AM', '8AM', '10AM', '12PM', '2PM', '4PM', '6PM', '8PM'],
                datasets: [{
                    label: 'Visitors per Hour',
                    data: [180, 250, 420, 380, 220, 280, 450, 350],
                    backgroundColor: 'rgba(212, 175, 55, 0.8)'
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                plugins: {
                    legend: {
                        display: false
                    }
                }
            }
        });
    }
    
    // Booking Source Chart
    const bookingSourceCanvas = document.getElementById('bookingSourceChart');
    if (bookingSourceCanvas) {
        bookingSourceCanvas.style.height = '250px';
        new Chart(bookingSourceCanvas.getContext('2d'), {
            type: 'doughnut',
            data: {
                labels: ['Website', 'Mobile App', 'Walk-in', 'Phone'],
                datasets: [{
                    data: [45, 30, 20, 5],
                    backgroundColor: [
                        'rgba(212, 175, 55, 0.8)',
                        'rgba(26, 43, 74, 0.8)',
                        'rgba(40, 167, 69, 0.8)',
                        'rgba(220, 53, 69, 0.8)'
                    ]
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false
            }
        });
    }
    
    // Prediction Chart
    const predictionCanvas = document.getElementById('predictionChart');
    if (predictionCanvas) {
        predictionCanvas.style.height = '250px';
        new Chart(predictionCanvas.getContext('2d'), {
            type: 'line',
            data: {
                labels: ['Now', '3hr', '6hr', '9hr', '12hr', '15hr', '18hr', '21hr', '24hr'],
                datasets: [{
                    label: 'Predicted Crowd',
                    data: [72, 65, 58, 45, 40, 55, 78, 85, 60],
                    borderColor: 'rgb(220, 53, 69)',
                    backgroundColor: 'rgba(220, 53, 69, 0.1)',
                    tension: 0.4,
                    fill: true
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
}

// Monitor card action buttons
document.querySelectorAll('.monitor-card .action-btn').forEach(btn => {
    btn.addEventListener('click', function() {
        const cardTitle = this.closest('.monitor-card').querySelector('h3').textContent;
        const action = this.textContent;
        
        if (action === 'Deploy Staff') {
            if (confirm(`Deploy additional staff to ${cardTitle}?`)) {
                alert(`✅ Staff deployment initiated for ${cardTitle}\n\n2 security personnel and 1 volunteer are being dispatched.`);
            }
        } else {
            alert(`📊 Detailed view for ${cardTitle}\n\nThis would show comprehensive statistics and controls.`);
        }
    });
});

// Queue control buttons
document.querySelectorAll('.queue-stat .control-btn').forEach(btn => {
    btn.addEventListener('click', function() {
        const queueType = this.closest('.queue-stat').querySelector('h4').textContent;
        alert(`⚙️ Queue Flow Control\n\nAdjusting flow rate for ${queueType}\n\nThis would open detailed control panel.`);
    });
});

// Staff deployment buttons
document.querySelectorAll('.staff-card .action-btn').forEach(btn => {
    btn.addEventListener('click', function() {
        const staffType = this.closest('.staff-card').querySelector('h4').textContent;
        alert(`👥 Deploy ${staffType}\n\nSelect deployment location:\n• Main Entrance\n• Sanctum Area\n• Parking Zones\n• Emergency Stations`);
    });
});

// Incident view buttons
document.querySelectorAll('.incident-item .view-btn').forEach(btn => {
    btn.addEventListener('click', function() {
        const incident = this.closest('.incident-item');
        const title = incident.querySelector('h4').textContent;
        const description = incident.querySelector('p').textContent;
        const time = incident.querySelector('small').textContent;
        
        alert(`📋 Incident Details\n\n${title}\n\n${description}\n\n${time}\n\nActions:\n• View Location\n• Contact Staff\n• Generate Report\n• Mark as Resolved`);
    });
});

// Quick action buttons
document.querySelectorAll('.quick-action-btn').forEach(btn => {
    btn.addEventListener('click', function() {
        const action = this.querySelector('span').textContent;
        
        switch(action) {
            case 'Broadcast Alert':
                if (confirm('Send alert to all visitors and staff?')) {
                    const message = prompt('Enter alert message:');
                    if (message) {
                        alert(`📢 Alert Broadcasted\n\n"${message}"\n\nSent to:\n• All visitors (SMS)\n• Staff (App notification)\n• Display boards`);
                    }
                }
                break;
            case 'Close Entry Gate':
                if (confirm('⚠️ Close main entry gate?\n\nThis will stop new entries until reopened.')) {
                    alert('🚫 Entry Gate Closed\n\nNew entries stopped.\nExisting visitors can continue darshan.');
                }
                break;
            case 'Activate Alternate Route':
                alert('🔄 Alternate Route Activated\n\nVisitors being redirected to side entrance.\nSignage updated automatically.');
                break;
            case 'Stop New Bookings':
                if (confirm('Stop accepting new virtual queue bookings?')) {
                    alert('⏸️ New Bookings Stopped\n\nVirtual queue booking temporarily disabled.\nExisting bookings remain valid.');
                }
                break;
            case 'Call Emergency Services':
                if (confirm('🚨 Call Emergency Services?\n\nThis will alert:\n• Police\n• Ambulance\n• Fire Department')) {
                    alert('📞 Emergency Services Alerted\n\nAll emergency services have been notified.\nETA: 5-8 minutes');
                }
                break;
            case 'Export Reports':
                alert('📊 Export Reports\n\nGenerating reports...\n\n• Daily Visitor Report\n• Crowd Analytics\n• Incident Log\n• Staff Performance\n\nFiles will be downloaded shortly.');
                break;
        }
    });
});

// CCTV feed controls
document.querySelectorAll('.feed-controls button').forEach(btn => {
    btn.addEventListener('click', function() {
        const feedName = this.closest('.cctv-feed').querySelector('p').textContent;
        const icon = this.querySelector('i');
        
        if (icon.classList.contains('fa-expand')) {
            alert(`🔍 Fullscreen View\n\n${feedName}\n\nOpening in fullscreen mode...`);
        } else if (icon.classList.contains('fa-camera')) {
            alert(`📸 Snapshot Captured\n\n${feedName}\n\nImage saved to incident reports.`);
        }
    });
});

// Sidebar navigation
document.querySelectorAll('.admin-nav a').forEach(link => {
    link.addEventListener('click', function(e) {
        if (this.getAttribute('href').startsWith('#')) {
            e.preventDefault();
            document.querySelectorAll('.admin-nav a').forEach(l => l.classList.remove('active'));
            this.classList.add('active');
            
            const section = this.textContent.trim();
            alert(`📑 Navigating to ${section}\n\nThis would load the ${section} panel.`);
        }
    });
});

// Real-time metric updates
function updateMetrics() {
    const metricValues = document.querySelectorAll('.metric-value');
    metricValues.forEach(value => {
        const currentValue = parseInt(value.textContent.replace(/[^0-9]/g, ''));
        const change = Math.floor(Math.random() * 20) - 10;
        const newValue = Math.max(0, currentValue + change);
        
        // Animate value change
        let start = currentValue;
        const end = newValue;
        const duration = 1000;
        const startTime = Date.now();
        
        const animate = () => {
            const now = Date.now();
            const progress = Math.min((now - startTime) / duration, 1);
            const current = Math.floor(start + (end - start) * progress);
            
            if (value.textContent.includes('mins')) {
                value.textContent = current + ' mins';
            } else if (value.textContent.includes('%')) {
                value.textContent = current + '%';
            } else {
                value.textContent = current.toLocaleString();
            }
            
            if (progress < 1) {
                requestAnimationFrame(animate);
            }
        };
        
        animate();
    });
}

// Update metrics every 30 seconds
setInterval(updateMetrics, 30000);

// Mobile sidebar toggle
const adminSidebar = document.querySelector('.admin-sidebar');
if (window.innerWidth <= 768) {
    const toggleBtn = document.createElement('button');
    toggleBtn.className = 'mobile-sidebar-toggle';
    toggleBtn.innerHTML = '<i class="fas fa-bars"></i>';
    toggleBtn.style.cssText = 'position: fixed; top: 20px; left: 20px; z-index: 1001; background: var(--primary-color); color: white; border: none; padding: 10px 15px; border-radius: 5px; cursor: pointer;';
    document.body.appendChild(toggleBtn);
    
    toggleBtn.addEventListener('click', () => {
        adminSidebar.classList.toggle('active');
    });
}

console.log('Admin Dashboard initialized successfully');
