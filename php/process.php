<?php
header('Content-Type: application/json');

if ($_SERVER['REQUEST_METHOD'] == 'POST') {
    $action = $_POST['action'];

    if ($action == 'calculate_price') {
        $charge = (int)$_POST['charge'];
        $unit_price = 5; // $5 per percentage point needed
        
        // Calculate: If they have 80%, they pay for 20%.
        $needed = 100 - $charge;
        $total_price = $needed * $unit_price;

        echo json_encode([
            "price" => $total_price,
            "needed" => $needed,
            "status" => "success"
        ]);
        exit;
    }
}
?>