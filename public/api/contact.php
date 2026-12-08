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
$experience = $cleanHeader((string)($data['experience'] ?? ''));
$location = $cleanHeader((string)($data['location'] ?? ''));
$message = trim((string)($data['message'] ?? ''));

if ($name === '' || $email === '' || $message === '') {
    http_response_code(400);
    echo json_encode(['ok' => false, 'error' => 'Name, valid email, and details are required.']);
    exit;
}

if (!filter_var($email, FILTER_VALIDATE_EMAIL)) {
    http_response_code(400);
    echo json_encode(['ok' => false, 'error' => 'Please provide a valid email address.']);
    exit;
}

$attachment = null;
if (isset($_FILES['resume']) && $_FILES['resume']['error'] !== UPLOAD_ERR_NO_FILE) {
    $file = $_FILES['resume'];
    if ($file['error'] !== UPLOAD_ERR_OK) {
        http_response_code(400);
        echo json_encode(['ok' => false, 'error' => 'Resume file upload failed. Please try again.']);
        exit;
    }

    if ((int)$file['size'] > 5 * 1024 * 1024) {
        http_response_code(400);
        echo json_encode(['ok' => false, 'error' => 'Resume file size must be 5 MB or smaller.']);
        exit;
    }

    $rawFilename = basename((string)$file['name']);
    $ext = strtolower(pathinfo($rawFilename, PATHINFO_EXTENSION));
    if (!in_array($ext, ['pdf', 'doc', 'docx'], true)) {
        http_response_code(400);
        echo json_encode(['ok' => false, 'error' => 'Only PDF, DOC, and DOCX resume files are allowed.']);
        exit;
    }

    $fileContent = @file_get_contents((string)$file['tmp_name']);
    if ($fileContent === false) {
        http_response_code(400);
        echo json_encode(['ok' => false, 'error' => 'Could not read uploaded resume file.']);
        exit;
    }

    $safeFilename = preg_replace('/[^A-Za-z0-9._-]/', '_', $rawFilename) ?: "resume.{$ext}";
    $mimeMap = [
        'pdf' => 'application/pdf',
        'doc' => 'application/msword',
        'docx' => 'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
    ];
    $attachment = [
        'name' => $safeFilename,
        'mime' => $mimeMap[$ext] ?? 'application/octet-stream',
        'data' => chunk_split(base64_encode($fileContent)),
    ];
}

$to = 'info@ikesiabiologics.com';
$subject = "Ikesia Biologics {$requestType}: {$service} ({$name})";

$bodyLines = [
    "New {$requestType} received from Ikesia Biologics website:",
    "",
    "Name: {$name}",
];

if ($company !== '') {
    $bodyLines[] = "Organization: {$company}";
}
$bodyLines[] = "Email: {$email}";
$bodyLines[] = "Phone: " . ($phone !== '' ? $phone : 'Not provided');

if ($requestType !== 'Career Application') {
    $bodyLines[] = "Molecule Category: {$molecule}";
    $bodyLines[] = "Topic / Service Area: {$service}";
} else {
    $bodyLines[] = "Applied Role / Division: {$service}";
    if ($experience !== '') {
        $bodyLines[] = "Qualification & Experience: {$experience}";
    }
    if ($location !== '') {
        $bodyLines[] = "Current City & Notice Period: {$location}";
    }
    if ($attachment !== null) {
        $bodyLines[] = "Attached Resume: {$attachment['name']}";
    }
}

if ($preferredDate !== '' || $preferredTime !== '' || $meetingMode !== '') {
    $bodyLines[] = "Preferred Date: " . ($preferredDate !== '' ? $preferredDate : 'Not specified');
    $bodyLines[] = "Preferred Time: " . ($preferredTime !== '' ? $preferredTime : 'Not specified');
    $bodyLines[] = "Meeting Mode: " . ($meetingMode !== '' ? $meetingMode : 'Online Video Consultation');
}

$bodyLines[] = "";
$bodyLines[] = $requestType === 'Career Application' ? "Cover Note / Skills:" : "Agenda / Requirements:";
$bodyLines[] = $message;
$bodyLines[] = "";
$bodyLines[] = "---";
$bodyLines[] = "Sent from https://ikesiabiologics.com";

$textBody = implode("\r\n", $bodyLines);

$headers = [
    'MIME-Version: 1.0',
    'From: Ikesia Biologics Website <info@ikesiabiologics.com>',
    "Reply-To: {$name} <{$email}>",
    'X-Mailer: PHP/' . phpversion(),
];

if ($attachment !== null) {
    $boundary = '----=_Ikesia_' . md5((string)microtime(true));
    $headers[] = "Content-Type: multipart/mixed; boundary=\"{$boundary}\"";

    $mailBody = "--{$boundary}\r\n"
        . "Content-Type: text/plain; charset=UTF-8\r\n"
        . "Content-Transfer-Encoding: 8bit\r\n\r\n"
        . $textBody . "\r\n\r\n"
        . "--{$boundary}\r\n"
        . "Content-Type: {$attachment['mime']}; name=\"{$attachment['name']}\"\r\n"
        . "Content-Transfer-Encoding: base64\r\n"
        . "Content-Disposition: attachment; filename=\"{$attachment['name']}\"\r\n\r\n"
        . $attachment['data'] . "\r\n"
        . "--{$boundary}--";
} else {
    $headers[] = 'Content-Type: text/plain; charset=UTF-8';
    $mailBody = $textBody;
}

$sent = @mail($to, $subject, $mailBody, implode("\r\n", $headers));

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
