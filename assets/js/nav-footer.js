document.addEventListener("DOMContentLoaded", () => {
    // NAVBAR
    const navbarContainer = document.getElementById("nc-navbar");

    if (navbarContainer) {
        fetch("partials/navbar.html")
            .then(response => response.text())
            .then(html => {
                navbarContainer.innerHTML = html;

                // Burger menu po wstrzyknięciu
                const navToggle = navbarContainer.querySelector(".nc-nav-toggle");
                const header = navbarContainer.querySelector(".nc-header");

                if (navToggle && header) {
                    navToggle.addEventListener("click", () => {
                        header.classList.toggle("nc-nav-open");
                    });
                }
            })
            .catch(err => {
                console.error("Błąd wczytywania navbar.html:", err);
            });
    }

    // FOOTER
    const footerContainer = document.getElementById("nc-footer");

    if (footerContainer) {
        fetch("partials/footer.html")
            .then(response => response.text())
            .then(html => {
                footerContainer.innerHTML = html;

                // Ustaw rok w stopce (element jest dopiero po wstrzyknięciu)
                const yearSpan = footerContainer.querySelector("#nc-year");
                if (yearSpan) {
                    yearSpan.textContent = new Date().getFullYear();
                }
            })
            .catch(err => {
                console.error("Błąd wczytywania footer.html:", err);
            });
    }
});
