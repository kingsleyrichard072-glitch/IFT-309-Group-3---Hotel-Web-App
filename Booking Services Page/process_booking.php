<?php
require 'config.php';

$firstName  = $_POST['firstName']  ?? '';
$lastName   = $_POST['lastName']   ?? '';
$email      = $_POST['email']      ?? '';
$phone      = $_POST['phone']      ?? '';
$arrival    = $_POST['arrivalDate'] ?? '';
$departure  = $_POST['departureDate'] ?? '';
$roomType   = $_POST['roomType']   ?? '';
$guestsRaw  = trim($_POST['guests'] ?? '');
$guests     = $guestsRaw === '' ? null : (int)$guestsRaw;
$consent    = isset($_POST['consent']) ? 1 : 0;

$stmt = $conn->prepare(
  "INSERT INTO bookings
   (first_name, last_name, email, phone, arrival_date, departure_date, room_type, guests, consent)
   VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)"
);

$stmt->bind_param(
  "sssssssii",
  $firstName, $lastName, $email, $phone,
  $arrival, $departure, $roomType, $guests, $consent
);

$stmt->execute();

header("Location: thank_you.html");
exit;
?>