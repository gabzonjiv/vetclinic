<?php
header('Content-Type: application/json');require 'db.php';
$stmt=$pdo->query('SELECT login,fio,phone,email,role FROM users ORDER BY id');
echo json_encode($stmt->fetchAll(PDO::FETCH_ASSOC));
?>
