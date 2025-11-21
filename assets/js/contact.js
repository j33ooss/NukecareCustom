document.addEventListener("DOMContentLoaded", () => {
    const params = new URLSearchParams(window.location.search);
    const calc = params.get("calc");
    if (!calc) return;

    const textarea = document.getElementById("message");
    if (!textarea) return;

    const prefix =
        "Pakiet wygenerowany w kalkulatorze NukeCare:\n" +
        calc +
        "\n\nDodatkowe informacje ode mnie:\n";

    if (!textarea.value.trim()) {
        textarea.value = prefix;
    } else {
        textarea.value = prefix + textarea.value;
    }

    // lekka animacja podświetlenia pola po uzupełnieniu
    textarea.classList.add("nc-highlight");
    setTimeout(() => {
        textarea.classList.remove("nc-highlight");
    }, 1200);
});
