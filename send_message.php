<?php
// 1. تحديد إعدادات السيرفر
$servername = "localhost";
$username = "root";
$password = "";
$dbname = "my_portfolio_db";

// فتح الاتصال بقاعدة البيانات
$conn = new mysqli($servername, $username, $password, $dbname);

// التأكد من أن الاتصال يعمل بدون مشاكل
if ($conn->connect_error) {
    echo json_encode(["status" => "error", "message" => "فشل الاتصال بقاعدة البيانات"]);
    exit;
}

// 2. استقبال البيانات القادمة من الجافاسكريبت (JSON)
$data = json_decode(file_get_contents("php://input"), true);

$name = isset($data['name']) ? trim($data['name']) : '';
$email = isset($data['email']) ? trim($data['email']) : '';
$message = isset($data['message']) ? trim($data['message']) : '';

// التأكد من أن الخانات ليست فارغة
if (empty($name) || empty($email) || empty($message)) {
    echo json_encode(["status" => "error", "message" => "برجاء ملء جميع الحقول المطلوبة"]);
    exit;
}

// 3. تجهيز وحماية أمر الإدخال من الـ SQL Injection
$stmt = $conn->prepare("INSERT INTO contact_messages (name, email, message) VALUES (?, ?, ?)");
$stmt->bind_param("sss", $name, $email, $message);

// التنفيذ وإرسال النتيجة للمتصفح
if ($stmt->execute()) {
    echo json_encode(["status" => "success", "message" => "تم استلام رسالتك بنجاح، شكراً لتواصلك!"]);
} else {
    echo json_encode(["status" => "error", "message" => "نأسف، حدث خطأ أثناء حفظ البيانات"]);
}

// إغلاق الاتصال
$stmt->close();
$conn->close();
?>