<?php
// api/send.php — Farm Lift International form handler (self-hosted, no monthly quota)
// Receives JSON POST from apply.html, verification.html, offer-response.html.
// Delivers every submission to farmliftinternational@gmail.com and keeps a CSV backup.

header('Content-Type: application/json; charset=UTF-8');

// Restrict CORS to your own domain in production. '*' is fine for testing/static hosts.
$allowedOrigin = isset($_SERVER['HTTP_ORIGIN']) ? $_SERVER['HTTP_ORIGIN'] : '*';
header("Access-Control-Allow-Origin: $allowedOrigin");
header('Access-Control-Allow-Methods: POST, OPTIONS');
header('Access-Control-Allow-Headers: Content-Type');

if ($_SERVER['REQUEST_METHOD'] === 'OPTIONS') {
    http_response_code(204);
    exit;
}

if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    http_response_code(405);
    exit(json_encode(['success' => false, 'message' => 'Method not allowed']));
}

$raw = file_get_contents('php://input');
$data = json_decode($raw, true);
if (!is_array($data)) {
    http_response_code(400);
    exit(json_encode(['success' => false, 'message' => 'Invalid JSON payload']));
}

// Honeypot: bots fill hidden fields. Silently accept so they go away, but send nothing.
if (!empty($data['_honey'])) {
    exit(json_encode(['success' => true]));
}

$to = 'farmliftinternational@gmail.com';
$subject = isset($data['_subject']) && is_string($data['_subject'])
    ? strip_tags($data['_subject']) : 'Farm Lift submission';
$replyTo = isset($data['_replyto']) && is_string($data['_replyto']) && filter_var($data['_replyto'], FILTER_VALIDATE_EMAIL)
    ? $data['_replyto'] : '';

// Build readable plain-text body from every field except control fields.
$skip = ['_honey', '_subject', '_replyto'];
$lines = [];
foreach ($data as $key => $value) {
    if (in_array($key, $skip, true)) continue;
    if (is_scalar($value)) {
        $lines[] = $key . ': ' . $value;
    } elseif (is_array($value) || is_object($value)) {
        $lines[] = $key . ': ' . json_encode($value, JSON_UNESCAPED_UNICODE);
    } elseif ($value === null) {
        $lines[] = $key . ': ';
    }
}
$body = implode("\n", $lines);

// CSV backup (one row per submission): timestamp, subject, body
$csvPath = __DIR__ . '/submissions.csv';
$row = [date('c'), $subject, $body];
if (($fp = @fopen($csvPath, 'a')) !== false) {
    fputcsv($fp, $row);
    fclose($fp);
}

// Send email. From address should be a domain you control; adjust as needed.
$from = 'Farm Lift Website <no-reply@farmliftinternational.com>';
$headers = "From: $from\r\n";
if ($replyTo) {
    $headers .= "Reply-To: $replyTo\r\n";
}
$headers .= "Content-Type: text/plain; charset=UTF-8\r\n";
$headers .= "X-Mailer: Farm Lift Site/1.0\r\n";

$ok = @mail($to, $subject, $body, $headers);

http_response_code($ok ? 200 : 500);
exit(json_encode(['success' => (bool)$ok]));
