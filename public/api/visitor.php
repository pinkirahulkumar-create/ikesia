<?php
header("Content-Type: application/json; charset=UTF-8");
header("Access-Control-Allow-Origin: *");
header("Access-Control-Allow-Methods: GET, POST, OPTIONS");
header("Access-Control-Allow-Headers: Content-Type");

if ($_SERVER["REQUEST_METHOD"] === "OPTIONS") {
    http_response_code(200);
    exit;
}

$dataFile = __DIR__ . "/visitors_log.json";

function getClientIp() {
    if (!empty($_SERVER["HTTP_CF_CONNECTING_IP"])) {
        return trim($_SERVER["HTTP_CF_CONNECTING_IP"]);
    }
    if (!empty($_SERVER["HTTP_X_FORWARDED_FOR"])) {
        $parts = explode(",", $_SERVER["HTTP_X_FORWARDED_FOR"]);
        return trim($parts[0]);
    }
    return $_SERVER["REMOTE_ADDR"] ?? "Unknown";
}

function lookupPlace($ip, $existingLogs) {
    if ($ip === "Unknown" || $ip === "127.0.0.1" || $ip === "::1") {
        return "Localhost";
    }
    foreach ($existingLogs as $entry) {
        if (($entry["ip"] ?? "") === $ip && !empty($entry["place"]) && $entry["place"] !== "Unknown") {
            return $entry["place"];
        }
    }
    $ctx = stream_context_create(["http" => ["timeout" => 2]]);
    $raw = @file_get_contents("http://ip-api.com/json/" . urlencode($ip) . "?fields=status,country,regionName,city", false, $ctx);
    if ($raw) {
        $geo = json_decode($raw, true);
        if (is_array($geo) && ($geo["status"] ?? "") === "success") {
            $parts = array_filter([
                $geo["city"] ?? "",
                $geo["regionName"] ?? "",
                $geo["country"] ?? "",
            ]);
            if (!empty($parts)) {
                return implode(", ", $parts);
            }
        }
    }
    return "Unknown";
}

$data = [
    "total" => 0,
    "unique_ips" => [],
    "daily" => [],
    "logs" => [],
];

if (file_exists($dataFile)) {
    $decoded = json_decode(file_get_contents($dataFile), true);
    if (is_array($decoded)) {
        $data = array_merge($data, $decoded);
    }
}

date_default_timezone_set("Asia/Kolkata");
$today = date("Y-m-d");

if ($_SERVER["REQUEST_METHOD"] === "POST") {
    $input = json_decode(file_get_contents("php://input"), true);
    $page = is_array($input) && !empty($input["page"]) ? substr(strip_tags($input["page"]), 0, 120) : "/";
    $ip = getClientIp();
    $place = lookupPlace($ip, $data["logs"]);

    $data["total"] = (int)$data["total"] + 1;
    if (!in_array($ip, $data["unique_ips"], true)) {
        $data["unique_ips"][] = $ip;
    }
    $data["daily"][$today] = (int)($data["daily"][$today] ?? 0) + 1;

    array_unshift($data["logs"], [
        "ip" => $ip,
        "place" => $place,
        "page" => $page,
        "time" => date("d M Y, h:i A"),
    ]);
    $data["logs"] = array_slice($data["logs"], 0, 100);

    file_put_contents($dataFile, json_encode($data, JSON_PRETTY_PRINT), LOCK_EX);

    echo json_encode(["ok" => true, "total" => $data["total"]]);
    exit;
}

echo json_encode([
    "total" => (int)$data["total"],
    "unique" => count($data["unique_ips"]),
    "today" => (int)($data["daily"][$today] ?? 0),
    "logs" => $data["logs"],
]);
