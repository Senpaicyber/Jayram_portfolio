<?php
// Optional endpoint for PHP hosts. GitHub Pages does not execute PHP.
declare(strict_types=1);
ini_set('display_errors', '0');
header('Content-Type: text/plain; charset=UTF-8');
header('Cache-Control: no-store');
header('X-Content-Type-Options: nosniff');

function respond(int $status, string $message): void {
    http_response_code($status);
    echo $message;
    exit;
}
if (($_SERVER['REQUEST_METHOD'] ?? '') !== 'POST') {
    header('Allow: POST');
    respond(405, 'Method not allowed.');
}
if ((int)($_SERVER['CONTENT_LENGTH'] ?? 0) > 16384) {
    respond(413, 'Request too large.');
}
foreach (['name', 'email', 'message'] as $field) {
    if (!isset($_POST[$field]) || !is_string($_POST[$field])) {
        respond(400, 'Invalid fields.');
    }
}
$name = trim($_POST['name']);
$email = trim($_POST['email']);
$message = trim($_POST['message']);
if ($name === '' || strlen($name) > 100 || preg_match('/[\r\n]/', $name)
    || strlen($email) > 254 || !filter_var($email, FILTER_VALIDATE_EMAIL)
    || preg_match('/[\r\n]/', $email) || $message === '' || strlen($message) > 3000) {
    respond(400, 'Invalid fields.');
}
// Store counters outside the web root. Fail closed if storage is unavailable.
// REMOTE_ADDR is the peer address. Configure trusted proxies at the host.
$path = sys_get_temp_dir() . DIRECTORY_SEPARATOR . 'jayram-contact-' . hash('sha256', __DIR__) . '.json';
$handle = @fopen($path, 'c+');
if (!$handle || !flock($handle, LOCK_EX)) {
    respond(503, 'Service unavailable.');
}
$raw = stream_get_contents($handle);
$entries = json_decode($raw ?: '{}', true);
if (!is_array($entries)) {
    flock($handle, LOCK_UN);
    fclose($handle);
    respond(503, 'Service unavailable.');
}
$now = time();
$entries = array_filter($entries, static function ($value) use ($now) {
    return is_array($value) && isset($value['until'], $value['count']) && $value['until'] > $now;
});
$key = hash('sha256', $_SERVER['REMOTE_ADDR'] ?? 'unknown');
$entry = $entries[$key] ?? ['until' => $now + 600, 'count' => 0];
if ($entry['count'] >= 5 || (count($entries) >= 10000 && !isset($entries[$key]))) {
    flock($handle, LOCK_UN);
    fclose($handle);
    header('Retry-After: 600');
    respond(429, 'Too many requests. Please try again later.');
}
$entry['count']++;
$entries[$key] = $entry;
$data = json_encode($entries);
rewind($handle);
$written = $data !== false && ftruncate($handle, 0) && fwrite($handle, $data) === strlen($data) && fflush($handle);
flock($handle, LOCK_UN);
fclose($handle);
if (!$written) {
    respond(503, 'Service unavailable.');
}
// Set CONTACT_SENDER to an address authorized by the mail server.
$sender = getenv('CONTACT_SENDER') ?: '';
if (!filter_var($sender, FILTER_VALIDATE_EMAIL) || preg_match('/[\r\n]/', $sender)) {
    respond(503, 'Contact service is not configured.');
}
$body = "Name: " . $name . "\nEmail: " . $email . "\n\n" . $message;
$headers = ['From' => $sender, 'Reply-To' => $email, 'Content-Type' => 'text/plain; charset=UTF-8'];
if (!@mail('jaymagar74@gmail.com', 'Portfolio contact', $body, $headers)) {
    respond(503, 'Unable to send message.');
}
respond(200, 'OK');
