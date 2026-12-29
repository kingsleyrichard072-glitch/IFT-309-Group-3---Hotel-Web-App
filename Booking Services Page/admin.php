<?php
require 'config.php';

$result = $conn->query("SELECT * FROM bookings ORDER BY created_at DESC");
?>
<!DOCTYPE html>
<html>
<head>
  <title>Bookings Admin</title>
  <style>
    body { font-family: system-ui, sans-serif; padding: 2rem; }
    table { border-collapse: collapse; width: 100%; }
    th, td { border: 1px solid #ccc; padding: 8px; text-align: left; }
    th { background: #f3f4f6; }
  </style>
</head>
<body>
  <h1>Booking Enquiries</h1>
  <table>
    <tr>
      <th>ID</th><th>Name</th><th>Email</th><th>Phone</th>
      <th>Arrival</th><th>Departure</th><th>Room</th><th>Guests</th>
    </tr>
    <?php while ($row = $result->fetch_assoc()): ?>
      <tr>
        <td><?= $row['id'] ?></td>
        <td><?= htmlspecialchars($row['firstName'] . ' ' . $row['lastName']) ?></td>
        <td><?= htmlspecialchars($row['email']) ?></td>
        <td><?= htmlspecialchars($row['phone']) ?></td>
        <td><?= $row['arrivalDate'] ?></td>
        <td><?= $row['departureDate'] ?></td>
        <td><?= htmlspecialchars($row['roomType']) ?></td>
        <td><?= $row['guests'] ?></td>
      </tr>
    <?php endwhile; ?>
  </table>
</body>
</html>