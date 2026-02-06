// Index page - Auto redirect logic
window.onload = function() {
    const loggedIn = localStorage.getItem('loggedIn');
    const userType = localStorage.getItem('userType');

    if (loggedIn === 'true') {
        // Redirect to appropriate dashboard
        if (userType === 'admin') {
            window.location.href = 'admin_panel.html';
        } else {
            window.location.href = 'user_dashboard.html';
        }
    } else {
        // Redirect to login
        window.location.href = 'login.html';
    }
};
