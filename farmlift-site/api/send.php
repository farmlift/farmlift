<?php
// api/send.php — Farm Lift International form handler (self-hosted, no monthly quota)
// Receives JSON POST from apply.html, verification.html, offer-response.html.
// Delivers every submission to farmliftinternational@gmail.com via SMTP.
// Stores a JSONL backup OUTSIDE the web root. Optional Cloudflare Turnstile verify.
// Env vars (set in cPanel / .htaccess / server config):
//   SMTP_HOST, SMTP_PORT, SMTP_USER, SMTP_PASS, FROM_EMAIL, FROM_NAME
//   TURNSTILE_SECRET (optional; leave empty to skip CAPTCHA)
//   ADMIN_EMAIL (default farmliftinternational@gmail.com)

header('Content-Type: application/json; charset=UTF-8');

// ---------- Security headers (also enforced by .htaccess / host) ----------
header('X-Content-Type-Options: nosniff');
header('X-Frame-Options: DENY');
header('Referrer-Policy: strict-origin-when-cross-origin');

// ---------- CORS ----------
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

// ---------- Parse payload ----------
$raw = file_get_contents('php://input');
$data = json_decode($raw, true);
if (!is_array($data)) {
    http_response_code(400);
    exit(json_encode(['success' => false, 'message' => 'Invalid JSON payload']));
}

// ---------- Honeypot: bots fill hidden fields. Silently accept, send nothing. ----------
if (!empty($data['_honey'])) {
    exit(json_encode(['success' => true]));
}

// ---------- Optional Turnstile verification ----------
$turnstileSecret = getenv('TURNSTILE_SECRET') ?: '';
$turnstileToken  = $data['_turnstile'] ?: '';
if ($turnstileSecret && !$turnstileToken) {
    http_response_code(400);
    exit(json_encode(['success' => false, 'message' => 'CAPTCHA required']));
}
if ($turnstileSecret && $turnstileToken) {
    $verify = @file_get_contents('https://challenges.cloudflare.com/turnstile/v0/siteverify?' . http_build_query([
        'secret' => $turnstileSecret,
        'response' => $turnstileToken,
        'remoteip' => $_SERVER['REMOTE_ADDR'] ?: '',
    ]));
    $verifyJson = json_decode($verify, true);
    if (!$verifyJson || !isset($verifyJson['success']) || $verifyJson['success'] !== true) {
        http_response_code(400);
        exit(json_encode(['success' => false, 'message' => 'CAPTCHA verification failed']));
    }
}

// ---------- Rate limiting: max 5 submissions per 10 minutes per IP ----------
// Data directory MUST be outside the web root in production. Set DATA_DIR env var
// (e.g. /home/user/farmlift-data) to protect submissions.jsonl. Default is a sibling
// of api/ with a .htaccess that denies direct access.
$ip = $_SERVER['REMOTE_ADDR'] ?: 'unknown';
$dataRoot = getenv('DATA_DIR') ?: (__DIR__ . '/../farmlift-data');
$rateDir = $dataRoot;
if (!is_dir($rateDir) && !@mkdir($rateDir, 0750, true)) {
    // fall back to api-local if we cannot create outside web root
    $rateDir = __DIR__;
}
$rateFile = $rateDir . '/rate_' . md5($ip) . '.json';
$now = time();
$window = 600; // 10 minutes
$limit = 5;
$hits = [];
if (is_file($rateFile)) {
    $cached = json_decode(file_get_contents($rateFile), true);
    if (is_array($cached)) {
        foreach ($cached as $ts) {
            if ($now - $ts < $window) {
                $hits[] = (int)$ts;
            }
        }
    }
}
if (count($hits) >= $limit) {
    http_response_code(429);
    exit(json_encode(['success' => false, 'message' => 'Too many submissions. Please try again later.']));
}
$hits[] = $now;
@file_put_contents($rateFile, json_encode($hits));

// ---------- Build email ----------
$to = getenv('ADMIN_EMAIL') ?: 'farmliftinternational@gmail.com';
$subject = isset($data['_subject']) && is_string($data['_subject'])
    ? strip_tags($data['_subject']) : 'Farm Lift submission';
$replyTo = isset($data['_replyto']) && is_string($data['_replyto']) && filter_var($data['_replyto'], FILTER_VALIDATE_EMAIL)
    ? $data['_replyto'] : '';

$skip = ['_honey', '_subject', '_replyto', '_turnstile'];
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

// ---------- JSONL backup OUTSIDE web root ----------
$storageFile = $rateDir . '/submissions.jsonl';
$record = [
    'ts' => date('c'),
    'ip' => $ip,
    'subject' => $subject,
    'data' => $data,
];
if (($fp = @fopen($storageFile, 'a')) !== false) {
    fwrite($fp, json_encode($record, JSON_UNESCAPED_UNICODE) . "\n");
    fclose($fp);
}

// ---------- Send via SMTP (self-contained, no PHPMailer dependency) ----------
$smtpHost   = getenv('SMTP_HOST');
$smtpPort   = getenv('SMTP_PORT') ?: 587;
$smtpUser   = getenv('SMTP_USER');
$smtpPass   = getenv('SMTP_PASS');
$fromEmail  = getenv('FROM_EMAIL') ?: 'no-reply@farmliftinternational.com';
$fromName   = getenv('FROM_NAME') ?: 'Farm Lift Website';

$ok = false;
if ($smtpHost && $smtpUser && $smtpPass) {
    $ok = smtpSend($smtpHost, (int)$smtpPort, $smtpUser, $smtpPass,
        $fromEmail, $fromName, $to, $subject, $body, $replyTo);
} else {
    // SMTP is required; the legacy mail function is intentionally not used (lands in Gmail spam).
    http_response_code(500);
    exit(json_encode(['success' => false, 'message' => 'SMTP not configured. Set SMTP_HOST, SMTP_USER, SMTP_PASS.']));
}

http_response_code($ok ? 200 : 500);
exit(json_encode(['success' => (bool)$ok]));

// ---------- Self-contained SMTP client ----------
function smtpSend($host, $port, $user, $pass, $from, $fromName, $to, $subject, $body, $replyTo = '') {
    $tls = $port === 465;
    $smtp = @fsockopen($tls ? 'tls://' . $host : $host, $port, $errno, $errstr, 20);
    if (!$smtp) {
        return false;
    }
    stream_set_timeout($smtp, 20);
    $resp = fgets($smtp, 512);
    if (!preg_match('/^2/', $resp)) { fclose($smtp); return false; }

    if (!$tls) {
        fputs($smtp, "EHLO " . gethostname() . "\r\n");
        $resp = fgets($smtp, 512);
        if (!preg_match('/^2/', $resp)) { fclose($smtp); return false; }
        if (strpos($resp, 'STARTTLS') !== false) {
            fputs($smtp, "STARTTLS\r\n");
            $resp = fgets($smtp, 512);
            if (!preg_match('/^2/', $resp)) { fclose($smtp); return false; }
            if (!stream_socket_enable_crypto($smtp, true, STREAM_CRYPTO_METHOD_TLS_CLIENT)) {
                fclose($smtp); return false;
            }
            fputs($smtp, "EHLO " . gethostname() . "\r\n");
            $resp = fgets($smtp, 512);
        }
    }

    fputs($smtp, "AUTH LOGIN\r\n");
    $resp = fgets($smtp, 512);
    if (!preg_match('/^3/', $resp)) { fclose($smtp); return false; }
    fputs($smtp, base64_encode($user) . "\r\n");
    $resp = fgets($smtp, 512);
    if (!preg_match('/^3/', $resp)) { fclose($smtp); return false; }
    fputs($smtp, base64_encode($pass) . "\r\n");
    $resp = fgets($smtp, 512);
    if (!preg_match('/^2/', $resp)) { fclose($smtp); return false; }

    fputs($smtp, "MAIL FROM: <$from>\r\n");
    $resp = fgets($smtp, 512);
    if (!preg_match('/^2/', $resp)) { fclose($smtp); return false; }
    fputs($smtp, "RCPT TO: <$to>\r\n");
    $resp = fgets($smtp, 512);
    if (!preg_match('/^2/', $resp)) { fclose($smtp); return false; }

    fputs($smtp, "DATA\r\n");
    $resp = fgets($smtp, 512);
    if (!preg_match('/^3/', $resp)) { fclose($smtp); return false; }

    $headers = "From: $fromName <$from>\r\n";
    if ($replyTo) $headers .= "Reply-To: $replyTo\r\n";
    $headers .= "MIME-Version: 1.0\r\n";
    $headers .= "Content-Type: text/plain; charset=UTF-8\r\n";
    $headers .= "X-Mailer: Farm Lift Site/1.0\r\n";

    $msg = $headers . "\r\n" . $body . "\r\n.\r\n";
    fputs($smtp, $msg);
    $resp = fgets($smtp, 512);
    $success = preg_match('/^2/', $resp);

    fputs($smtp, "QUIT\r\n");
    fclose($smtp);
    return $success;
}
