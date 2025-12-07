<?php
// send_mail.php - simple mail handler (sanity checks)
// WARNING: This is a basic example. For production use, validate/sanitize input and use SMTP/PHPMailer.

header('Content-Type: text/plain; charset=utf-8');

$adminTo = 'sachamaldobruni@gmail.com';

// Read POST
$form_type = $_POST['form_type'] ?? 'formulaire';
$nom = $_POST['nom'] ?? '';
$email = $_POST['email'] ?? '';
$college = $_POST['college'] ?? '';
$message = $_POST['message'] ?? '';
$poste = $_POST['poste'] ?? '';

$subject = "Académie Jules Ferry - Nouvelle demande : " . $form_type;
$body = "Type de formulaire: $form_type\n\n";
$body .= "Nom: $nom\nEmail: $email\n";
if ($college) $body .= "Collège: $college\n";
if ($poste) $body .= "Poste demandé: $poste\n";
$body .= "\nMessage:\n$message\n\n--\nEnvoi automatique Académie Jules Ferry";

$headers = "From: no-reply@academiejulesferry.local\r\n";
$headers .= "Reply-To: $email\r\n";

$ok = mail($adminTo, $subject, $body, $headers);

if ($ok) {
    echo "OK";
} else {
    http_response_code(500);
    echo "ERREUR";
}
?>
