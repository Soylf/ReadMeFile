<?php
header('Content-Type: application/json; charset=utf-8');
$pdo = new PDO('sqlite:D:\xammp\htdocs\ReadMeFile\database.sqlite');
$query = isset($_GET['q']) ? trim($_GET['q']) : '';

$sql = "
    SELECT id, title, img, alt, description
    FROM products
    WHERE title LIKE :search OR description LIKE :search
";

$sendSql = $pdo->prepare($sql);
$sendSql->execute([':search' => '%' . $query . '%']);
$results = $sendSql->fetchAll(PDO::FETCH_ASSOC);
echo json_encode($results, JSON_UNESCAPED_UNICODE);
?>