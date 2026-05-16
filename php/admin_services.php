<?php
header('Content-Type: application/json');require 'db.php';
if($_SERVER['REQUEST_METHOD']==='GET'){$stmt=$pdo->query('SELECT * FROM services ORDER BY category,title');echo json_encode($stmt->fetchAll(PDO::FETCH_ASSOC));exit;}
if($_SERVER['REQUEST_METHOD']==='POST'){
  $d=json_decode(file_get_contents('php://input'),true);
  if(!trim($d['title']??'')||!($d['price']??0)||!($d['duration']??0)){echo json_encode(['success'=>false,'error'=>'Заполните все поля']);exit;}
  $stmt=$pdo->prepare('INSERT INTO services (title,category,price,duration) VALUES (?,?,?,?)');
  $stmt->execute([trim($d['title']),trim($d['category']??''),floatval($d['price']),intval($d['duration'])]);
  echo json_encode(['success'=>true]);exit;
}
if($_SERVER['REQUEST_METHOD']==='DELETE'){
  $d=json_decode(file_get_contents('php://input'),true);
  $stmt=$pdo->prepare('DELETE FROM services WHERE id=?');$stmt->execute([intval($d['id'])]);
  echo json_encode(['success'=>true]);exit;
}
?>
