<?php
header('Content-Type: application/json');
require 'db.php';
$stmt=$pdo->query('SELECT * FROM doctors ORDER BY name');
echo json_encode($stmt->fetchAll(PDO::FETCH_ASSOC));
?>
