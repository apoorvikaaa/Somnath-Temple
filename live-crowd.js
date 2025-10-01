// Live Crowd Monitoring JavaScript

// Update last update time
function updateLastUpdateTime() {
    const lastUpdateElement = document.getElementById('last-update');
    if (lastUpdateElement) {
        const now = new Date();
        lastUpdateElement.textContent = now.toLocaleTimeString();
    }
}

// Update every minute
setInterval(updateLastUpdateTime, 60000);

// Simulate real-time crowd updates
function updateCrowdData() {
    // Update area cards
    const areaCards = document.querySelectorAll('.area-card');
    areaCards.forEach(card => {
        const capacityFill = card.querySelector('.capacity-fill');
        const statValues = card.querySelectorAll('.stat-value');
        
        if (capacityFill) {
            const currentWidth = parseInt(capacityFill.style.width);
            const change = Math.floor(Math.random() * 10) - 5;
            const newWidth = Math.max(20, Math.min(100, currentWidth + change));
            capacityFill.style.width = newWidth + '%';
            
            // Update capacity percentage
            if (statValues[0]) {
                statValues[0].textContent = newWidth + '%';
            }
            
            // Update header color based on capacity
            const header = card.querySelector('.area-header');
            header.classList.remove('low', 'medium', 'high');
            if (newWidth < 50) {
                header.classList.add('low');
                capacityFill.classList.remove('medium', 'high');
                capacityFill.classList.add('low');
            } else if (newWidth < 75) {
                header.classList.add('medium');
                capacityFill.classList.remove('low', 'high');
                capacityFill.classList.add('medium');
            } else {
                header.classList.add('high');
                capacityFill.classList.remove('low', 'medium');
                capacityFill.classList.add('high');
            }
        }
    });
    
    updateLastUpdateTime();
}

// Update every 2 minutes
setInterval(updateCrowdData, 120000);

// Initialize Charts
if (typeof Chart !== 'undefined') {
    // Hourly forecast chart
    const hourlyChartCanvas = document.getElementById('hourlyChart');
    if (hourlyChartCanvas) {
        hourlyChartCanvas.style.height = '200px';
        const ctx = hourlyChartCanvas.getContext('2d');
        new Chart(ctx, {
            type: 'line',
            data: {
                labels: ['Now', '30min', '1hr', '1.5hr', '2hr'],
                datasets: [{
                    label: 'Crowd Level',
                    data: [85, 78, 70, 65, 58],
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
    
    // Daily trend chart
    const dailyChartCanvas = document.getElementById('dailyChart');
    if (dailyChartCanvas) {
        dailyChartCanvas.style.height = '200px';
        const ctx = dailyChartCanvas.getContext('2d');
        new Chart(ctx, {
            type: 'bar',
            data: {
                labels: ['6AM', '8AM', '10AM', '12PM', '2PM', '4PM', '6PM', '8PM'],
                datasets: [{
                    label: 'Crowd Level',
                    data: [45, 65, 90, 85, 50, 60, 95, 75],
                    backgroundColor: function(context) {
                        const value = context.parsed.y;
                        if (value < 50) return 'rgba(40, 167, 69, 0.8)';
                        if (value < 75) return 'rgba(255, 193, 7, 0.8)';
                        return 'rgba(220, 53, 69, 0.8)';
                    }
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

// Heatmap area interactions
document.querySelectorAll('.heatmap-area').forEach(area => {
    area.addEventListener('click', function() {
        const facilityName = this.getAttribute('data-area');
        const densityBadge = this.querySelector('.density-badge');
        const density = densityBadge ? densityBadge.textContent : 'Unknown';
        
        alert(`📍 ${facilityName}\n\nCurrent Density: ${density}\n\nClick on area cards below for detailed statistics.`);
    });
});

// Traffic map button
const trafficMapBtn = document.querySelector('.traffic-info .cta-button');
if (trafficMapBtn) {
    trafficMapBtn.addEventListener('click', function() {
        alert('🗺️ Traffic Map\n\nOpening live traffic map...\n\nThis would integrate with Google Maps or local traffic systems in production.');
    });
}

// Parking navigation buttons
document.querySelectorAll('.parking-zone .cta-button').forEach(btn => {
    btn.addEventListener('click', function() {
        const zoneName = this.closest('.parking-zone').querySelector('h3').textContent;
        alert(`🚗 Navigation to ${zoneName}\n\nStarting GPS navigation...\n\nThis would integrate with navigation apps in production.`);
    });
});

// Map marker tooltips
document.querySelectorAll('.map-marker').forEach(marker => {
    marker.addEventListener('mouseenter', function() {
        const facility = this.getAttribute('data-facility');
        this.setAttribute('title', facility);
    });
});

// Auto-refresh indicator
let refreshCounter = 0;
setInterval(() => {
    refreshCounter++;
    const indicator = document.querySelector('.live-indicator');
    if (indicator && refreshCounter % 2 === 0) {
        indicator.style.opacity = '0.8';
        setTimeout(() => {
            indicator.style.opacity = '1';
        }, 200);
    }
}, 1000);
