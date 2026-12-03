<?php
declare(strict_types=1);

header('Content-Type: application/json; charset=UTF-8');

if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    http_response_code(405);
    echo json_encode(['ok' => false, 'error' => 'Method not allowed']);
    exit;
}

$raw = file_get_contents('php://input');
$data = json_decode($raw ?: '', true);
if (!is_array($data)) {
    $data = $_POST;
}

// Honeypot check for automated spam bots
$honeypot = trim((string)($data['website'] ?? ''));
if ($honeypot !== '') {
    echo json_encode(['ok' => true, 'message' => 'Thank you for your inquiry.']);
    exit;
}

$cleanHeader = static function (string $value): string {
    return trim(str_replace(["\r", "\n", "%0a", "%0d"], '', $value));
};

$name = $cleanHeader((string)($data['name'] ?? ''));
$company = $cleanHeader((string)($data['company'] ?? ''));
$email = $cleanHeader((string)($data['email'] ?? ''));
$phone = $cleanHeader((string)($data['phone'] ?? ''));
$molecule = $cleanHeader((string)($data['moleculeClass'] ?? 'Not specified'));
$service = $cleanHeader((string)($data['inquiryType'] ?? 'General Biologics Inquiry'));
$requestType = $cleanHeader((string)($data['requestType'] ?? 'Study Inquiry'));
$preferredDate = $cleanHeader((string)($data['preferredDate'] ?? ''));
$preferredTime = $cleanHeader((string)($data['preferredTime'] ?? ''));
$meetingMode = $cleanHeader((string)($data['meetingMode'] ?? ''));
$message = trim((string)($data['message'] ?? ''));

if ($name === '' || $email === '' || $message === '') {
    http_response_code(400);
    echo json_encode(['ok' => false, 'error' => 'Name, valid work email, and details are required.']);
    exit;
}

if (!filter_var($email, FILTER_VALIDATE_EMAIL)) {
    http_response_code(400);
    echo json_encode(['ok' => false, 'error' => 'Please provide a valid work email address.']);
    exit;
}

$to = 'info@ikesiabiologics.com';
$subject = "Ikesia Biologics {$requestType}: {$service} ({$name})";

$bodyLines = [
    "New {$requestType} received from Ikesia Biologics website:",
    "",
    "Name: {$name}",
    "Organization: " . ($company !== '' ? $company : 'Not provided'),
    "Work Email: {$email}",
    "Phone: " . ($phone !== '' ? $phone : 'Not provided'),
    "Molecule Category: {$molecule}",
    "Topic / Service Area: {$service}",
];

if ($preferredDate !== '' || $preferredTime !== '' || $meetingMode !== '') {
    $bodyLines[] = "Preferred Date: " . ($preferredDate !== '' ? $preferredDate : 'Not specified');
    $bodyLines[] = "Preferred Time: " . ($preferredTime !== '' ? $preferredTime : 'Not specified');
    $bodyLines[] = "Meeting Mode: " . ($meetingMode !== '' ? $meetingMode : 'Online Video Consultation');
}

$bodyLines[] = "";
$bodyLines[] = "Agenda / Requirements:";
$bodyLines[] = $message;
$bodyLines[] = "";
$bodyLines[] = "---";
$bodyLines[] = "Sent from https://ikesiabiologics.com";

$body = implode("\r\n", $bodyLines);

$headers = [
    'MIME-Version: 1.0',
    'Content-Type: text/plain; charset=UTF-8',
    'From: Ikesia Biologics Website <info@ikesiabiologics.com>',
    "Reply-To: {$name} <{$email}>",
    'X-Mailer: PHP/' . phpversion()
];

$sent = @mail($to, $subject, $body, implode("\r\n", $headers));

if (!$sent) {
    http_response_code(500);
    echo json_encode([
        'ok' => false,
        'error' => 'Server mail delivery failed. Please email info@ikesiabiologics.com directly.'
    ]);
    exit;
}

echo json_encode([
    'ok' => true,
    'message' => "Your {$requestType} has been sent to info@ikesiabiologics.com."
]);
