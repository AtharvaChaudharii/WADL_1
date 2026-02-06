// User Dashboard functionality

// Check authentication
window.onload = function() {
    const loggedIn = localStorage.getItem('loggedIn');
    const userType = localStorage.getItem('userType');
    const username = localStorage.getItem('username');

    if (!loggedIn || userType !== 'user') {
        alert('Please login to access this page.');
        window.location.href = 'login.html';
        return;
    }

    document.getElementById('userName').textContent = username || 'User';
};

function logout() {
    if (confirm('Are you sure you want to logout?')) {
        localStorage.removeItem('loggedIn');
        localStorage.removeItem('userType');
        localStorage.removeItem('username');
        window.location.href = 'login.html';
    }
}

// Real-time price calculation with jQuery
$('#bCharge').on('input', function() {
    let charge = $(this).val();
    if(charge !== "" && charge >= 0 && charge <= 100) {
        // Try PHP first, then fallback to client-side calculation
        $.ajax({
            url: '../php/process.php',
            type: 'POST',
            data: { action: 'calculate_price', charge: charge },
            dataType: 'json',
            success: function(res) {
                $('#priceDisplay').show();
                $('#amt').text('$' + res.price);
                $('#chargeNote').text('You are paying for ' + res.needed + '% energy.');
            },
            error: function() {
                // Client-side fallback calculation
                const chargeNeeded = 100 - parseInt(charge);
                const pricePerPercent = 1.50;
                const totalPrice = (chargeNeeded * pricePerPercent).toFixed(2);
                
                $('#priceDisplay').show();
                $('#amt').text('$' + totalPrice);
                $('#chargeNote').text('You are paying for ' + chargeNeeded + '% energy.');
            }
        });
    } else {
        $('#priceDisplay').hide();
    }
});

$('#btnSubmit').click(function() {
    const name = $('#uName').val();
    const id = $('#bId').val();
    const charge = $('#bCharge').val();
    const price = $('#amt').text();
    
    if (!name || !id || !charge) {
        alert("⚠️ Please fill in all fields!");
        return;
    }
    
    if (!price || price === '$0.00') {
        alert("⚠️ Please enter your current battery charge to see the price!");
        return;
    }
    
    const request = {
        name: name,
        id: id,
        charge: charge,
        price: price,
        status: 'Battery Released',  // Automatically released upon payment
        time: new Date().toLocaleString()
    };
    
    let orders = JSON.parse(localStorage.getItem('swapOrders')) || [];
    orders.push(request);
    localStorage.setItem('swapOrders', JSON.stringify(orders));
    
    alert("✅ Payment Successful! Battery Released!\n\n" + 
          "Amount Paid: " + price + "\n" +
          "Battery ID: " + id + "\n\n" +
          "Drive to the nearest station to collect your fully charged battery.");
    
    // Clear form
    $('#uName').val('');
    $('#bId').val('');
    $('#bCharge').val('');
    $('#priceDisplay').hide();
});
