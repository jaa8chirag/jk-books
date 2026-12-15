<?php
// Receives the enquiry form (JSON) and emails it to the operations inbox.
header('Content-Type: application/json; charset=utf-8');

const TO   = 'operations@jkbooks.co.in';
const FROM = 'operations@jkbooks.co.in'; // must be an address on this domain for good delivery

if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    http_response_code(405);
    echo json_encode(['ok' => false, 'error' => 'Method not allowed']);
    exit;
}

$data = json_decode(file_get_contents('php://input'), true);
if (!is_array($data)) {
    http_response_code(400);
    echo json_encode(['ok' => false, 'error' => 'Bad request']);
    exit;
}

// Honeypot: real users never fill this hidden field.
if (!empty($data['website'])) {
    echo json_encode(['ok' => true]);
    exit;
}

// Strip CR/LF so nothing can inject extra mail headers.
function clean($v, $max) {
    $v = is_string($v) ? trim($v) : '';
    return mb_substr(str_replace(["\r", "\n"], ' ', $v), 0, $max);
}

$name    = clean($data['name'] ?? '', 100);
$email   = clean($data['email'] ?? '', 150);
$phone   = clean($data['phone'] ?? '', 30);
$type    = clean($data['type'] ?? '', 60);
$message = mb_substr(trim((string)($data['message'] ?? '')), 0, 5000);
$titles  = is_array($data['titles'] ?? null) ? array_slice($data['titles'], 0, 100) : [];

if ($name === '' || $message === '' || !filter_var($email, FILTER_VALIDATE_EMAIL)) {
    http_response_code(422);
    echo json_encode(['ok' => false, 'error' => 'Please fill in name, a valid email and message.']);
    exit;
}

$body  = "New enquiry from the J.K. Books website\n\n";
$body .= "Name:  $name\nEmail: $email\nPhone: $phone\nType:  $type\n\n";
if ($titles) {
    $body .= "Selected titles:\n";
    foreach ($titles as $t) { $body .= ' - ' . clean($t, 300) . "\n"; }
    $body .= "\n";
}
$body .= "Message:\n$message\n";

$headers = [
    'From: J.K. Books Website <' . FROM . '>',
    'Reply-To: ' . $name . ' <' . $email . '>',
    'Content-Type: text/plain; charset=UTF-8',
];
$subject = '=?UTF-8?B?' . base64_encode("Website enquiry: $type - $name") . '?=';

$sent = mail(TO, $subject, $body, implode("\r\n", $headers), '-f' . FROM);

if (!$sent) {
    http_response_code(500);
    echo json_encode(['ok' => false, 'error' => 'Could not send right now. Please email us directly.']);
    exit;
}
echo json_encode(['ok' => true]);
