<?php
// Prosty, bezpieczniejszy handler formularza kontaktowego NukeCare

// Zezwalamy tylko na POST
if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    header('Location: kontakt.html');
    exit;
}

// Honeypot anty-spam – jeśli pole wypełnione, traktujemy jako bota
$honeypot = $_POST['website'] ?? '';
if (!empty($honeypot)) {
    // Można rzucić 204, żeby nie zdradzać nic botom
    http_response_code(204);
    exit;
}

// Pobranie i przycięcie danych
$name    = trim($_POST['name']    ?? '');
$email   = trim($_POST['email']   ?? '');
$phone   = trim($_POST['phone']   ?? '');
$service = trim($_POST['service'] ?? '');
$message = trim($_POST['message'] ?? '');
$rodo    = isset($_POST['rodo']);

$errors = [];

// Walidacja
if ($name === '' || mb_strlen($name) < 2 || mb_strlen($name) > 100) {
    $errors[] = "Podaj poprawne imię i nazwisko.";
}

if (!filter_var($email, FILTER_VALIDATE_EMAIL)) {
    $errors[] = "Podaj poprawny adres e-mail.";
}

// Telefon opcjonalny – jeśli podany, sprawdzimy długość
if ($phone !== '' && (mb_strlen($phone) < 5 || mb_strlen($phone) > 30)) {
    $errors[] = "Podaj poprawny numer telefonu (albo zostaw puste).";
}

if ($message === '' || mb_strlen($message) < 10 || mb_strlen($message) > 2000) {
    $errors[] = "Napisz kilka zdań w polu wiadomości (min. 10 znaków).";
}

if (!$rodo) {
    $errors[] = "Musisz wyrazić zgodę na kontakt w sprawie zapytania.";
}

// Jeśli są błędy – pokazujemy prostą stronę z informacją
if (!empty($errors)) {
    ?>
    <!DOCTYPE html>
    <html lang="pl">
    <head>
        <meta charset="UTF-8">
        <title>Błąd wysyłki – NukeCare</title>
        <link rel="stylesheet" href="assets/css/style.css">
    </head>
    <body>
    <div class="nc-page">
        <div class="nc-noise"></div>
        <div id="nc-navbar"></div>

        <main class="nc-section">
            <div class="nc-container">
                <header class="nc-section-header">
                    <p class="nc-section-kicker">FORMULARZ KONTAKTOWY</p>
                    <h2>Coś poszło nie tak</h2>
                    <p class="nc-section-sub">
                        Sprawdź poniższe komunikaty i wróć do formularza, żeby poprawić dane.
                    </p>
                </header>

                <div style="margin-top:2rem; background:rgba(10,10,22,0.96); border-radius:18px; padding:1.6rem 1.4rem; border:1px solid rgba(255,0,0,0.35);">
                    <ul style="margin:0; padding-left:1.2rem; color:#ff9a9a; font-size:0.9rem;">
                        <?php foreach ($errors as $error): ?>
                            <li><?php echo htmlspecialchars($error, ENT_QUOTES, 'UTF-8'); ?></li>
                        <?php endforeach; ?>
                    </ul>
                    <div style="margin-top:1.2rem;">
                        <a href="kontakt.html" class="nc-btn nc-btn--primary">Wróć do formularza</a>
                    </div>
                </div>
            </div>
        </main>

        <div id="nc-footer"></div>
    </div>
    <script src="assets/js/nav-footer.js"></script>
    <script src="assets/js/main.js"></script>
    </body>
    </html>
    <?php
    exit;
}

// Jeśli walidacja przeszła – przygotowujemy mail

// Usuwamy znaki nowej linii z maila (zabezpieczenie przed header injection)
$emailSafe = str_replace(["\r", "\n"], '', $email);

// Docelowy adres – tu ustawiasz swój
$to = 'nukecaredmp@gmail.com';

// Temat wiadomości
$subject = 'Nowe zapytanie z formularza NukeCare';

// Składamy treść maila
$bodyLines = [
    "Nowe zapytanie z formularza kontaktowego NukeCare:",
    "",
    "Imię i nazwisko: " . $name,
    "E-mail: " . $email,
    "Telefon: " . ($phone !== '' ? $phone : '(nie podano)'),
    "Zakres usługi: " . ($service !== '' ? $service : '(nie wybrano)'),
    "",
    "Wiadomość:",
    $message,
    "",
    "---",
    "Wiadomość wysłana z formularza na stronie NukeCare."
];

$body = implode("\n", $bodyLines);

// Bezpieczne nagłówki
$headers = [];
$headers[] = 'From: NukeCare <no-reply@nukecare.pl>'; // można zostawić no-reply
$headers[] = 'Reply-To: ' . $emailSafe;
$headers[] = 'Content-Type: text/plain; charset=UTF-8';

$sent = @mail($to, $subject, $body, implode("\r\n", $headers));

// Strona z podziękowaniem
?>
<!DOCTYPE html>
<html lang="pl">
<head>
    <meta charset="UTF-8">
    <title>Dziękujemy za wiadomość – NukeCare</title>
    <link rel="stylesheet" href="assets/css/style.css">
</head>
<body>
<div class="nc-page">
    <div class="nc-noise"></div>
    <div id="nc-navbar"></div>

    <main class="nc-section">
        <div class="nc-container">
            <header class="nc-section-header">
                <p class="nc-section-kicker">FORMULARZ KONTAKTOWY</p>
                <?php if ($sent): ?>
                    <h2>Wiadomość została wysłana</h2>
                    <p class="nc-section-sub">
                        Dzięki za kontakt! Odpowiemy tak szybko, jak to możliwe – zwykle w godzinach pracy studia.
                    </p>
                <?php else: ?>
                    <h2>Nie udało się wysłać wiadomości</h2>
                    <p class="nc-section-sub" style="color:#ff9a9a;">
                        Coś poszło nie tak po stronie serwera pocztowego. Spróbuj ponownie później
                        lub napisz bezpośrednio na <strong>nukecaredmp@gmail.com</strong> albo zadzwoń pod numer
                        <strong>789 411 414</strong>.
                    </p>
                <?php endif; ?>
            </header>

            <div style="margin-top:2rem;">
                <a href="index.html" class="nc-btn nc-btn--primary">Wróć na stronę główną</a>
                <a href="kontakt.html" class="nc-btn nc-btn--ghost" style="margin-left:0.6rem;">Wróć do formularza</a>
            </div>
        </div>
    </main>

    <div id="nc-footer"></div>
</div>

<script src="assets/js/nav-footer.js"></script>
<script src="assets/js/main.js"></script>
</body>
</html>
