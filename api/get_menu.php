<?php
header("Access-Control-Allow-Origin: *");
header("Content-Type: application/json; charset=UTF-8");

$file = 'menu_data.json';

// Перевіряємо, чи існує файл
if (file_exists($file)) {
    $content = file_get_contents($file);
    // Якщо файл порожній, віддаємо пустий масив
    echo $content ?: "[]";
} else {
    // Якщо файлу ще немає, повертаємо порожній масив
    echo json_encode([]);
}
?>