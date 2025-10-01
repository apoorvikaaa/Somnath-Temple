// Authentication JavaScript

// Toggle password visibility
function togglePassword(inputId) {
    const input = document.getElementById(inputId);
    const button = input.parentElement.querySelector('.toggle-password');
    const icon = button.querySelector('i');
    
    if (input.type === 'password') {
        input.type = 'text';
        icon.classList.remove('fa-eye');
        icon.classList.add('fa-eye-slash');
    } else {
        input.type = 'password';
        icon.classList.remove('fa-eye-slash');
        icon.classList.add('fa-eye');
    }
}

// Devotee Login Form
const devoteeLoginForm = document.getElementById('devotee-login-form');
if (devoteeLoginForm) {
    devoteeLoginForm.addEventListener('submit', function(e) {
        e.preventDefault();
        
        const email = document.getElementById('email').value;
        const password = document.getElementById('password').value;
        
        // Simulate login
        console.log('Devotee Login:', { email, password });
        
        // Store user session
        localStorage.setItem('userType', 'devotee');
        localStorage.setItem('userEmail', email);
        localStorage.setItem('isLoggedIn', 'true');
        
        alert(`✅ Login Successful!\n\nWelcome back, ${email}!\n\nRedirecting to dashboard...`);
        
        // Redirect to main page
        setTimeout(() => {
            window.location.href = 'index.html';
        }, 1500);
    });
}

// Devotee Register Form
const devoteeRegisterForm = document.getElementById('devotee-register-form');
if (devoteeRegisterForm) {
    devoteeRegisterForm.addEventListener('submit', function(e) {
        e.preventDefault();
        
        const firstName = document.getElementById('first-name').value;
        const lastName = document.getElementById('last-name').value;
        const email = document.getElementById('reg-email').value;
        const mobile = document.getElementById('mobile').value;
        const password = document.getElementById('reg-password').value;
        const confirmPassword = document.getElementById('confirm-password').value;
        const state = document.getElementById('state').value;
        const isPriority = document.getElementById('priority-user').checked;
        
        // Validate passwords match
        if (password !== confirmPassword) {
            alert('❌ Passwords do not match!');
            return;
        }
        
        // Validate password strength
        if (password.length < 8) {
            alert('❌ Password must be at least 8 characters long!');
            return;
        }
        
        const userData = {
            firstName,
            lastName,
            email,
            mobile,
            state,
            isPriority,
            registeredAt: new Date().toISOString()
        };
        
        console.log('Registration Data:', userData);
        
        // Store user data
        localStorage.setItem('userType', 'devotee');
        localStorage.setItem('userEmail', email);
        localStorage.setItem('userName', `${firstName} ${lastName}`);
        localStorage.setItem('isPriorityUser', isPriority);
        localStorage.setItem('isLoggedIn', 'true');
        
        alert(`✅ Registration Successful!\n\nWelcome, ${firstName} ${lastName}!\n\nYour account has been created successfully.\n\nRedirecting to login...`);
        
        // Redirect to login page
        setTimeout(() => {
            window.location.href = 'devotee-login.html';
        }, 2000);
    });
}

// Admin Login Form
const adminLoginForm = document.getElementById('admin-login-form');
if (adminLoginForm) {
    adminLoginForm.addEventListener('submit', function(e) {
        e.preventDefault();
        
        const adminId = document.getElementById('admin-id').value;
        const password = document.getElementById('admin-password').value;
        const otp = document.getElementById('otp').value;
        
        // Demo credentials
        const validAdminId = 'admin123';
        const validPassword = 'admin@123';
        
        if (adminId === validAdminId && password === validPassword) {
            // Store admin session
            localStorage.setItem('userType', 'admin');
            localStorage.setItem('adminId', adminId);
            localStorage.setItem('isLoggedIn', 'true');
            
            alert(`✅ Admin Login Successful!\n\nWelcome, Administrator!\n\nRedirecting to dashboard...`);
            
            // Redirect to admin dashboard
            setTimeout(() => {
                window.location.href = 'admin-dashboard.html';
            }, 1500);
        } else {
            alert('❌ Invalid Admin ID or Password!\n\nPlease check your credentials and try again.');
        }
    });
}

// Send OTP Button
const sendOtpBtn = document.getElementById('send-otp-btn');
if (sendOtpBtn) {
    sendOtpBtn.addEventListener('click', function() {
        const adminId = document.getElementById('admin-id').value;
        
        if (!adminId) {
            alert('Please enter your Admin ID first');
            return;
        }
        
        // Simulate OTP sending
        const otp = Math.floor(100000 + Math.random() * 900000);
        console.log('Generated OTP:', otp);
        
        alert(`📱 OTP Sent!\n\nA 6-digit OTP has been sent to your registered mobile number.\n\nDemo OTP: ${otp}`);
        
        this.textContent = 'Resend OTP';
        this.disabled = true;
        
        // Enable button after 30 seconds
        setTimeout(() => {
            this.disabled = false;
        }, 30000);
    });
}

// Social Login Buttons
document.querySelectorAll('.social-btn').forEach(btn => {
    btn.addEventListener('click', function() {
        const provider = this.classList.contains('google') ? 'Google' : 'Facebook';
        alert(`🔐 ${provider} Authentication\n\nThis would integrate with ${provider} OAuth in production.\n\nFor demo purposes, this feature is not implemented.`);
    });
});

// Check if user is already logged in
document.addEventListener('DOMContentLoaded', () => {
    const isLoggedIn = localStorage.getItem('isLoggedIn');
    const userType = localStorage.getItem('userType');
    
    // If on login/register page and already logged in, redirect
    if (isLoggedIn === 'true') {
        const currentPage = window.location.pathname.split('/').pop();
        
        if (currentPage.includes('login') || currentPage.includes('register')) {
            if (userType === 'admin') {
                window.location.href = 'admin-dashboard.html';
            } else {
                window.location.href = 'index.html';
            }
        }
    }
});

// Logout function (can be called from other pages)
function logout() {
    localStorage.removeItem('isLoggedIn');
    localStorage.removeItem('userType');
    localStorage.removeItem('userEmail');
    localStorage.removeItem('userName');
    localStorage.removeItem('adminId');
    localStorage.removeItem('isPriorityUser');
    
    alert('✅ Logged out successfully!');
    window.location.href = 'index.html';
}
