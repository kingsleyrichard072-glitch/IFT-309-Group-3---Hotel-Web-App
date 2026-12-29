<?php
require 'config.php';

// 1. If someone opens this file directly in the browser, send them back to the form
if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    header("Location: bookings.html");
    exit;
}

// 2. Read values matching your HTML name="" attributes
$firstName     = trim($_POST['firstName'] ?? '');
$lastName      = trim($_POST['lastName'] ?? '');
$email         = trim($_POST['email'] ?? '');
$phone         = trim($_POST['phone'] ?? '');
$arrivalDate   = $_POST['arrivalDate'] ?? '';
$departureDate = $_POST['departureDate'] ?? '';
$roomType      = $_POST['roomType'] ?? '';
$guestsRaw     = $_POST['guests'] ?? '';
$guests        = ($guestsRaw !== '') ? (int)$guestsRaw : null;
$consent       = isset($_POST['consent']) ? 1 : 0;

// 3. Simple required check
if ($firstName === '' || $lastName === '' || $email === '' || !$arrivalDate || !$departureDate) {
    die("Please fill in all required fields.");
}

// 4. Insert into database (9 columns -> 9 question marks)
$stmt = $conn->prepare(
    "INSERT INTO bookings
     (firstName, lastName, email, phone, arrivalDate, departureDate, roomType, guests, consent)
     VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)"
);

if (!$stmt) {
    die("Prepare failed: " . $conn->error);
}

// 7 strings, then 2 integers (guests, consent)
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

// 5. Actually run the insert
if (!$stmt->execute()) {
    die("Execute failed: " . $stmt->error);
}

$stmt->close();
$conn->close();

// 6. Redirect ONLY AFTER the insert succeeds
header("Location: thank_you.html");
exit;
?>