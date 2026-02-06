<?php
session_start();
header('Content-Type: application/json');

// Demo credentials (In production, use database with hashed passwords)
$users = [
    'user' => [
        'password' => 'password123',
        'type' => 'user',
        'name' => 'Demo User'
    ],
    'admin' => [
        'password' => 'admin123',
        'type' => 'admin',
        'name' => 'Administrator'
    ]
];

// Handle login
if (isset($_POST['action']) && $_POST['action'] === 'login') {
    $username = $_POST['username'] ?? '';
    $password = $_POST['password'] ?? '';
    $type = $_POST['type'] ?? 'user';

    // Validate credentials
    if (isset($users[$username]) && 
        $users[$username]['password'] === $password && 
        $users[$username]['type'] === $type) {
        
        // Set session variables
        $_SESSION['logged_in'] = true;
        $_SESSION['username'] = $username;
        $_SESSION['user_type'] = $type;
        $_SESSION['name'] = $users[$username]['name'];
        
        echo json_encode([
            'success' => true,
            'message' => 'Login successful',
            'user_type' => $type,
            'username' => $username
        ]);
    } else {
        echo json_encode([
            'success' => false,
            'message' => 'Invalid username or password'
        ]);
    }
    exit;
}

// Handle logout
if (isset($_POST['action']) && $_POST['action'] === 'logout') {
    session_destroy();
    echo json_encode(['success' => true, 'message' => 'Logged out successfully']);
    exit;
}

// Check authentication status
if (isset($_POST['action']) && $_POST['action'] === 'check_auth') {
    if (isset($_SESSION['logged_in']) && $_SESSION['logged_in'] === true) {
        echo json_encode([
            'authenticated' => true,
            'user_type' => $_SESSION['user_type'],
            'username' => $_SESSION['username']
        ]);
    } else {
        echo json_encode(['authenticated' => false]);
    }
    exit;
}

// If no action specified
echo json_encode(['success' => false, 'message' => 'No action specified']);
?>
