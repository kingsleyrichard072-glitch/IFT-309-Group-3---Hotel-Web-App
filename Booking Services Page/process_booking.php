<?php
require 'config.php';

// If someone opens this file directly in the browser, send them back to the form
if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    header("Location: booking.html");
    exit;
}

// Read values matching your HTML name="" attributes
$firstName     = trim($_POST['firstName'] ?? '');
$lastName      = trim($_POST['lastName'] ?? '');
$email         = trim($_POST['email'] ?? '');
$phone         = trim($_POST['phone'] ?? '');
$arrivalDate   = $_POST['arrivalDate'] ?? null;
$departureDate = $_POST['departureDate'] ?? null;
$roomType      = $_POST['roomType'] ?? null;
$guestsRaw     = $_POST['guests'] ?? '';
$guests        = ($guestsRaw !== '') ? (int)$guestsRaw : null;
$consent       = isset($_POST['consent']) ? 1 : 0;

// Simple required check
if ($firstName === '' || $lastName === '' || $email === '' || !$arrivalDate || !$departureDate) {
    die("Please fill in all required fields.");
}

$stmt = $conn->prepare(
    "INSERT INTO bookings
     (firstName, lastName, email, phone, arrivalDate, departureDate, roomType, guests, consent)
     VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)"
);

if (!$stmt) {
    die("Prepare failed: " . $conn->error);
}

$stmt->bind_param(
    "sssssssii",
    $firstName,
    $lastName,
    $email,
    $phone,
    $arrivalDate,
    $departureDate,
    $roomType,
    $guests,
    $consent
);

if (!$stmt->execute()) {
    die("Execute failed: " . $stmt->error);
}

$stmt->close();
$conn->close();

// Redirect to your thank you page
header("Location: thank_you.html");
exit;
?>