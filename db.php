<?php
// db.php - database connection
$host = "localhost";
$user = "root";
$pass = ""; // default XAMPP MySQL password is empty
$dbname = "university_portal";

// Create connection
$conn = new mysqli($host, $user, $pass, $dbname);

// Check connection
if ($conn->connect_error) {
    // Return JSON error
    header("Content-Type: application/json");
    echo json_encode([
        "status" => "error",
        "message" => "Database connection failed: " . $conn->connect_error
    ]);
    exit;
}
$conn->set_charset("utf8mb4");
?>
