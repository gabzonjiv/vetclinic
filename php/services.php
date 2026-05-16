<?php
header('Content-Type: application/json');
require 'db.php';
$search=trim($_GET['search']??'');$cat=trim($_GET['category']??'');
$where=['1=1'];$params=[];
if($search){$where[]='title LIKE ?';$params[]="%$search%";}
if($cat){$where[]='category=?';$params[]=$cat;}
$stmt=$pdo->prepare('SELECT * FROM services WHERE '.implode(' AND ',$where).' ORDER BY category,title');
$stmt->execute($params);echo json_encode($stmt->fetchAll(PDO::FETCH_ASSOC));
?>
