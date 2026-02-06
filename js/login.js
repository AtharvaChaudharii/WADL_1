// Login functionality
function switchTab(type) {
    const tabs = document.querySelectorAll('.tab-btn');
    tabs.forEach(tab => tab.classList.remove('active'));
    event.target.classList.add('active');
    document.getElementById('loginType').value = type;
    hideAlert();
}

function showAlert(message, type) {
    const alertBox = document.getElementById('alertBox');
    alertBox.textContent = message;
    alertBox.className = 'alert ' + type;
    alertBox.style.display = 'block';
}

function hideAlert() {
    document.getElementById('alertBox').style.display = 'none';
}

document.addEventListener('DOMContentLoaded', function() {
    document.getElementById('loginForm').addEventListener('submit', function(e) {
        e.preventDefault();
        
        const username = document.getElementById('username').value;
        const password = document.getElementById('password').value;
        const loginType = document.getElementById('loginType').value;

        // Client-side authentication (works without PHP)
        const users = {
            'user': { password: 'password123', type: 'user' },
            'admin': { password: 'admin123', type: 'admin' }
        };

        if (users[username] && 
            users[username].password === password && 
            users[username].type === loginType) {
            
            showAlert('✅ Login successful! Redirecting...', 'success');
            
            // Store session info in localStorage
            localStorage.setItem('loggedIn', 'true');
            localStorage.setItem('userType', loginType);
            localStorage.setItem('username', username);
            
            // Redirect based on user type
            setTimeout(() => {
                if (loginType === 'admin') {
                    window.location.href = 'admin_panel.html';
                } else {
                    window.location.href = 'user_dashboard.html';
                }
            }, 1000);
        } else {
            showAlert('❌ Invalid credentials. Please try again.', 'error');
        }
    });

    // Clear form on page load
    document.getElementById('loginForm').reset();
    hideAlert();
});
