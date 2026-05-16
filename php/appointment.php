<?php
header('Content-Type: application/json');
session_start();require 'db.php';
if(empty($_SESSION['user_id'])){echo json_encode(['success'=>false,'error'=>'Не авторизован']);exit;}
$userId=$_SESSION['user_id'];

if($_SERVER['REQUEST_METHOD']==='GET'){
  $stmt=$pdo->prepare('SELECT a.*,s.title,s.price,s.duration,d.name as doctor_name FROM appointments a JOIN services s ON s.id=a.service_id JOIN doctors d ON d.id=a.doctor_id WHERE a.user_id=? ORDER BY a.created DESC');
  $stmt->execute([$userId]);echo json_encode($stmt->fetchAll(PDO::FETCH_ASSOC));exit;
}

if($_SERVER['REQUEST_METHOD']==='POST'){
  $data=json_decode(file_get_contents('php://input'),true);
  $serviceId=intval($data['service_id']??0);$doctorId=intval($data['doctor_id']??0);
  $petName=trim($data['pet_name']??'');$petType=trim($data['pet_type']??'');
  $petBreed=trim($data['pet_breed']??'');$petAge=intval($data['pet_age']??0);
  $date=trim($data['date']??'');$time=trim($data['time']??'');$complaint=trim($data['complaint']??'');
  if(!$serviceId||!$doctorId||!$petName||!$petType||!$petAge||!$date||!$time){echo json_encode(['success'=>false,'error'=>'Заполните все поля']);exit;}
  $dt=new DateTime($date.' '.$time);if($dt<new DateTime()){echo json_encode(['success'=>false,'error'=>'Нельзя записаться в прошлое']);exit;}
  $stmt=$pdo->prepare('INSERT INTO appointments (user_id,doctor_id,service_id,pet_name,pet_type,pet_breed,pet_age,appt_date,appt_time,complaint) VALUES (?,?,?,?,?,?,?,?,?,?)');
  $stmt->execute([$userId,$doctorId,$serviceId,$petName,$petType,$petBreed,$petAge,$date,$time,$complaint]);
  echo json_encode(['success'=>true]);exit;
}

if($_SERVER['REQUEST_METHOD']==='PATCH'){
  $data=json_decode(file_get_contents('php://input'),true);$id=intval($data['id']??0);
  $stmt=$pdo->prepare('UPDATE appointments SET status="Отменена" WHERE id=? AND user_id=?');
  $stmt->execute([$id,$userId]);echo json_encode(['success'=>true]);exit;
}
?>
