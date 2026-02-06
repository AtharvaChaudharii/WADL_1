// Admin Panel functionality

// Check authentication
window.onload = function() {
    const loggedIn = localStorage.getItem('loggedIn');
    const userType = localStorage.getItem('userType');
    const username = localStorage.getItem('username');

    if (!loggedIn || userType !== 'admin') {
        alert('Access denied! Admin login required.');
        window.location.href = 'login.html';
        return;
    }

    document.getElementById('adminName').textContent = username || 'Admin';
    loadData();
};

function logout() {
    if (confirm('Are you sure you want to logout?')) {
        localStorage.removeItem('loggedIn');
        localStorage.removeItem('userType');
        localStorage.removeItem('username');
        window.location.href = 'login.html';
    }
}

function loadData() {
    const orders = JSON.parse(localStorage.getItem('swapOrders')) || [];
    const tbody = document.querySelector('#adminTable tbody');
    tbody.innerHTML = "";

    if (orders.length === 0) {
        tbody.innerHTML = `
            <tr>
                <td colspan="6" style="text-align: center; color: #666; padding: 40px;">
                    No swap requests yet
                </td>
            </tr>
        `;
        return;
    }

    orders.forEach((order, index) => {
        const statusClass = order.status === 'Battery Released' ? 'status-released' : 'status-tag';
        tbody.innerHTML += `
            <tr>
                <td>${order.name}</td>
                <td>${order.id}</td>
                <td>${order.charge}%</td>
                <td><strong>${order.price}</strong></td>
                <td class="${statusClass}">${order.status}</td>
                <td style="font-size: 0.85rem; color: #666;">${order.time || 'N/A'}</td>
            </tr>
        `;
    });
}
