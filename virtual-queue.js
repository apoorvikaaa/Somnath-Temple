// Virtual Queue Form Submission
const virtualQueueForm = document.getElementById('virtual-queue-form');

if (virtualQueueForm) {
    virtualQueueForm.addEventListener('submit', function(e) {
        e.preventDefault();
        
        const formData = {
            name: document.getElementById('visitor-name').value,
            phone: document.getElementById('visitor-phone').value,
            email: document.getElementById('visitor-email').value,
            date: document.getElementById('visit-date').value,
            timeSlot: document.getElementById('time-slot').value,
            numVisitors: document.getElementById('num-visitors').value,
            priority: document.getElementById('priority-booking').checked,
            wheelchair: document.getElementById('wheelchair-access').checked
        };
        
        // Generate booking ID
        const bookingId = 'SMT' + Date.now().toString().slice(-8);
        
        // Simulate QR code generation
        const qrCodeData = {
            bookingId: bookingId,
            name: formData.name,
            date: formData.date,
            timeSlot: formData.timeSlot,
            visitors: formData.numVisitors
        };
        
        // Show success message
        alert(`✅ Booking Successful!\n\nBooking ID: ${bookingId}\nName: ${formData.name}\nDate: ${formData.date}\nTime Slot: ${formData.timeSlot}\nVisitors: ${formData.numVisitors}\n\nQR Code has been sent to your mobile number: ${formData.phone}\n\nPlease arrive 15 minutes before your slot time.`);
        
        // Reset form
        this.reset();
        
        // In real implementation, this would send data to server
        console.log('Booking Data:', qrCodeData);
    });
}

// Check booking status
const bookingCheckBtn = document.querySelector('.booking-check-form .cta-button');
if (bookingCheckBtn) {
    bookingCheckBtn.addEventListener('click', function() {
        const bookingId = document.getElementById('booking-id').value;
        
        if (!bookingId) {
            alert('Please enter a Booking ID or Mobile Number');
            return;
        }
        
        // Simulate booking lookup
        alert(`📋 Booking Status\n\nBooking ID: ${bookingId}\nStatus: Confirmed\nDate: ${new Date().toLocaleDateString()}\nTime Slot: 08:00 AM - 10:00 AM\nQueue Position: 23\n\nEstimated Entry Time: 8:45 AM`);
    });
}

// Update slot availability in real-time
function updateSlotAvailability() {
    const slots = document.querySelectorAll('.slot-item');
    slots.forEach(slot => {
        const fill = slot.querySelector('.slot-fill');
        const currentWidth = parseInt(fill.style.width);
        
        // Simulate random changes
        const change = Math.floor(Math.random() * 10) - 5;
        const newWidth = Math.max(0, Math.min(100, currentWidth + change));
        
        fill.style.width = newWidth + '%';
        
        // Update class based on width
        slot.classList.remove('available', 'limited', 'full');
        if (newWidth < 70) {
            slot.classList.add('available');
        } else if (newWidth < 95) {
            slot.classList.add('limited');
        } else {
            slot.classList.add('full');
        }
    });
}

// Update every 30 seconds
setInterval(updateSlotAvailability, 30000);

// Priority booking checkbox handler
const priorityCheckbox = document.getElementById('priority-booking');
if (priorityCheckbox) {
    priorityCheckbox.addEventListener('change', function() {
        if (this.checked) {
            alert('ℹ️ Priority Booking\n\nYou will be placed in the priority queue with reduced wait time.\n\nPlease carry valid ID proof for verification.');
        }
    });
}

// Wheelchair access checkbox handler
const wheelchairCheckbox = document.getElementById('wheelchair-access');
if (wheelchairCheckbox) {
    wheelchairCheckbox.addEventListener('change', function() {
        if (this.checked) {
            alert('♿ Wheelchair Access\n\nWheelchair-friendly route will be assigned.\n\nAssistance will be available at the entrance.');
        }
    });
}
