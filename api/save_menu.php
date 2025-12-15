<?php
// Дозволяємо доступ (CORS)
header("Access-Control-Allow-Origin: *");
header("Access-Control-Allow-Methods: POST");
header("Content-Type: application/json; charset=UTF-8");

// Отримуємо сирі дані POST
$json = file_get_contents('php://input');
$data = json_decode($json, true);

// Перевірка, чи дані валідні
if (is_array($data)) {
    // Зберігаємо у файл menu_data.json
    if (file_put_contents('menu_data.json', json_encode($data, JSON_PRETTY_PRINT))) {
        http_response_code(200);
        echo json_encode(["message" => "Дані успішно збережено на сервері."]);
    } else {
        http_response_code(500);
        echo json_encode(["message" => "Помилка запису файлу. Перевірте права доступу."]);
    }
} else {
    http_response_code(400);
    echo json_encode(["message" => "Некоректні дані."]);
}
?>