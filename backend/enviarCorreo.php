<?php
header("Content-Type: application/json; charset=UTF-8");

use PHPMailer\PHPMailer\PHPMailer;
use PHPMailer\PHPMailer\Exception;

require 'PHPMailer/src/Exception.php';
require 'PHPMailer/src/PHPMailer.php';
require 'PHPMailer/src/SMTP.php';

$response = [
    "sent" => false,
    "received" => [],
    "error" => null
];

try {

    // Recuperar POST seguro
    $empresa   = isset($_POST['empresa'])   ? trim($_POST['empresa'])   : "";
    $telefono  = isset($_POST['telefono'])  ? trim($_POST['telefono'])  : "";
    $correo    = isset($_POST['correo'])    ? trim($_POST['correo'])    : "";
    $ubicacion = isset($_POST['ubicacion']) ? trim($_POST['ubicacion']) : "";
    $servicio  = isset($_POST['servicio'])  ? trim($_POST['servicio'])  : "";

    // Guardar en respuesta para debug
    $response["received"] = [
        "empresa"   => $empresa,
        "telefono"  => $telefono,
        "correo"    => $correo,
        "ubicacion" => $ubicacion,
        "servicio"  => $servicio
    ];

    // Nuevo PHPMailer
    $mail = new PHPMailer(true);

    // SMTP
    $mail->isSMTP();
    $mail->Host       = 'smtp.gmail.com';
    $mail->SMTPAuth   = true;
    $mail->Username   = 'cventuraro1842@gmail.com';
    $mail->Password   = 'gilc ldow lnyp omkv';
    $mail->SMTPSecure = PHPMailer::ENCRYPTION_STARTTLS;
    $mail->Port       = 587;

    $mail->setFrom('cventuraro1842@gmail.com', 'Chatbot MPC');
    $mail->addAddress('cventuraro1842@gmail.com');

    $mail->isHTML(true);
    $mail->CharSet="UTF-8";
    $mail->Subject = "Nueva solicitud de visita técnica";

    $mail->Body = "
        <h2>Datos enviados desde el chatbot</h2>
        <p><strong>Nombre / Empresa:</strong> $empresa</p>
        <p><strong>Teléfono:</strong> $telefono</p>
        <p><strong>Correo:</strong> $correo</p>
        <p><strong>Ubicación:</strong> $ubicacion</p>
        <p><strong>Servicio requerido:</strong> $servicio</p>
        <br><br>
        <p>Este mensaje fue generado automáticamente por el Chatbot MPC.</p>
    ";

    $mail->send();
    $response["sent"] = true;

} catch (Exception $e) {

    $response["error"] = $mail->ErrorInfo;
}

echo json_encode($response);
exit;