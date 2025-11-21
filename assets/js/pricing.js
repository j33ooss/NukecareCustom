// KONFIGURACJA CEN – TUTAJ ZMIENIASZ CENY I DODAJESZ NOWE USŁUGI
// --------------------------------------------------------------

const ncPricingConfig = {
    carSizes: [
        { id: "small",   label: "Małe / miejskie",       short: "małe auto" },
        { id: "compact", label: "Kompakt / hatchback",   short: "kompakt" },
        { id: "sedan",   label: "Sedan / kombi",         short: "sedan / kombi" },
        { id: "suv",     label: "SUV / duże auto",       short: "SUV / duże" }
    ],

    services: [
        {
            id: "detailing-ext",
            category: "Detailing",
            name: "Detailing zewnętrzny",
            note: "Mycie, dekontaminacja, odświeżenie lakieru",
            prices: {
                small:   350,
                compact: 400,
                sedan:   450,
                suv:     500
            }
        },
        {
            id: "detailing-int",
            category: "Detailing",
            name: "Detailing wnętrza",
            note: "Pranie, plastiki, skóry – pakiet wnętrza",
            prices: {
                small:   350,
                compact: 380,
                sedan:   420,
                suv:     460
            }
        },
        {
            id: "correction-1step",
            category: "Korekta lakieru",
            name: "Korekta lakieru – 1 etap",
            note: "Usunięcie części rysek i zmatowień",
            prices: {
                small:   900,
                compact: 1000,
                sedan:   1100,
                suv:     1200
            }
        },
        {
            id: "correction-2step",
            category: "Korekta lakieru",
            name: "Korekta lakieru – 2 etapy",
            note: "Dokładniejsza korekta dla wymagających",
            prices: {
                small:   1300,
                compact: 1500,
                sedan:   1700,
                suv:     1900
            }
        },
        {
            id: "ceramic-standard",
            category: "Powłoki",
            name: "Powłoka ceramiczna – standard",
            note: "Ochrona lakieru na ok. 2–3 lata (orientacyjnie)",
            prices: {
                small:   1200,
                compact: 1400,
                sedan:   1600,
                suv:     1800
            }
        },
        {
            id: "ceramic-premium",
            category: "Powłoki",
            name: "Powłoka ceramiczna – premium",
            note: "Mocniejsza powłoka, większa trwałość",
            prices: {
                small:   1600,
                compact: 1800,
                sedan:   2100,
                suv:     2400
            }
        },
        {
            id: "ppf-front",
            category: "Folie PPF",
            name: "PPF – full front",
            note: "Zderzak, maska, błotniki, lusterka",
            prices: {
                small:   2200,
                compact: 2600,
                sedan:   3000,
                suv:     3400
            }
        },
        {
            id: "ppf-elements",
            category: "Folie PPF",
            name: "PPF – newralgiczne elementy",
            note: "Np. próg załadunkowy, wnęki klamek",
            prices: {
                small:   400,
                compact: 450,
                sedan:   500,
                suv:     550
            }
        },
        {
            id: "wrap-color",
            category: "Oklejanie",
            name: "Zmiana koloru (wrap całościowy)",
            note: "Cena orientacyjna – zależna od folii i bryły auta",
            prices: {
                small:   3500,
                compact: 4200,
                sedan:   5200,
                suv:     6500
            }
        },
        {
            id: "wrap-details",
            category: "Oklejanie",
            name: "Detale stylistyczne / akcenty",
            note: "Listwy, dach, lusterka, pasy itp.",
            prices: {
                small:   400,
                compact: 500,
                sedan:   600,
                suv:     700
            }
        },
        {
            id: "tint-standard",
            category: "Szyby",
            name: "Przyciemnianie szyb – tył",
            note: "Folie z atestem, tył auta",
            prices: {
                small:   400,
                compact: 450,
                sedan:   500,
                suv:     600
            }
        },
        {
            id: "tint-full",
            category: "Szyby",
            name: "Przyciemnianie szyb – pełen zakres",
            note: "Wg dopuszczalnych przepisami konfiguracji",
            prices: {
                small:   600,
                compact: 700,
                sedan:   800,
                suv:     900
            }
        },
        {
            id: "optical-tuning",
            category: "Tuning optyczny",
            name: "Tuning optyczny / dodatki",
            note: "Splittery, lotki, emblematy – cena wstępna",
            prices: {
                small:   500,
                compact: 600,
                sedan:   700,
                suv:     900
            }
        }
    ]
};

// PRESETY – jakie usługi mają być zaznaczone w Stage 1 / 2 / Full Nuke
const ncPricingPresets = {
    stage1: {
        label: "Stage 1 – Odświeżenie",
        services: ["detailing-ext", "detailing-int"]
    },
    stage2: {
        label: "Stage 2 – Korekta + ochrona",
        services: ["detailing-ext", "correction-1step", "ceramic-standard"]
    },
    fullnuke: {
        label: "Full Nuke – Kompletny pakiet",
        services: ["detailing-ext", "detailing-int", "correction-2step", "ceramic-premium", "ppf-front", "tint-full"]
    }
};

// --------------------------------------------------------------
// LOGIKA KALKULATORA
// --------------------------------------------------------------

document.addEventListener("DOMContentLoaded", () => {
    const calculatorRoot = document.getElementById("nc-pricing-calculator");
    if (!calculatorRoot) return;

    const sizeButtonsContainer = document.getElementById("nc-pricing-size-buttons");
    const servicesListContainer = document.getElementById("nc-pricing-services-list");
    const summaryCarEl = document.getElementById("nc-pricing-summary-car");
    const summaryCountEl = document.getElementById("nc-pricing-summary-count");
    const summaryTotalEl = document.getElementById("nc-pricing-summary-total");
    const contactBtn = document.getElementById("nc-pricing-contact-btn");
    const resetBtn = document.getElementById("nc-pricing-reset-btn");

    let currentSizeId = ncPricingConfig.carSizes[0]?.id || "small";

    // Tworzenie przycisków typu auta
    function renderCarSizes() {
        if (!sizeButtonsContainer) return;
        sizeButtonsContainer.innerHTML = "";

        ncPricingConfig.carSizes.forEach((size, index) => {
            const btn = document.createElement("button");
            btn.type = "button";
            btn.className = "nc-pricing-size-btn";
            btn.textContent = size.label;
            btn.dataset.sizeId = size.id;

            if (index === 0) {
                btn.classList.add("is-active");
            }

            btn.addEventListener("click", () => {
                currentSizeId = size.id;
                // zaznacz aktywny
                sizeButtonsContainer.querySelectorAll(".nc-pricing-size-btn").forEach(b => {
                    b.classList.toggle("is-active", b === btn);
                });
                updateSummary();
                updateServicePrices();
            });

            sizeButtonsContainer.appendChild(btn);
        });

        updateSummary();
    }

    // Tworzenie listy usług
    function renderServices() {
        if (!servicesListContainer) return;
        servicesListContainer.innerHTML = "";

        // pogrupujemy usługi po category
        const servicesByCategory = {};
        ncPricingConfig.services.forEach(service => {
            if (!servicesByCategory[service.category]) {
                servicesByCategory[service.category] = [];
            }
            servicesByCategory[service.category].push(service);
        });

        Object.keys(servicesByCategory).forEach(category => {
            const categoryLabel = document.createElement("div");
            categoryLabel.textContent = category;
            categoryLabel.style.fontSize = "0.8rem";
            categoryLabel.style.textTransform = "uppercase";
            categoryLabel.style.letterSpacing = "0.14em";
            categoryLabel.style.margin = "0.8rem 0 0.3rem";
            categoryLabel.style.color = "var(--nc-text-muted)";
            servicesListContainer.appendChild(categoryLabel);

            servicesByCategory[category].forEach(service => {
                const item = document.createElement("label");
                item.className = "nc-pricing-service-item";

                const main = document.createElement("div");
                main.className = "nc-pricing-service-main";

                const nameRow = document.createElement("div");
                nameRow.className = "nc-pricing-service-checkbox";

                const checkbox = document.createElement("input");
                checkbox.type = "checkbox";
                checkbox.value = service.id;

                checkbox.addEventListener("change", () => {
                    updateSummary();
                });

                const nameSpan = document.createElement("span");
                nameSpan.className = "nc-pricing-service-name";
                nameSpan.textContent = service.name;

                nameRow.appendChild(checkbox);
                nameRow.appendChild(nameSpan);

                const note = document.createElement("div");
                note.className = "nc-pricing-service-note";
                note.textContent = service.note;

                main.appendChild(nameRow);
                main.appendChild(note);

                const price = document.createElement("div");
                price.className = "nc-pricing-service-price";
                price.dataset.serviceId = service.id;

                item.appendChild(main);
                item.appendChild(price);

                servicesListContainer.appendChild(item);
            });
        });

        updateServicePrices();
    }

    function formatPrice(value) {
        if (isNaN(value) || !isFinite(value)) return "0 zł";
        return value.toLocaleString("pl-PL", { maximumFractionDigits: 0 }) + " zł";
    }

    function updateServicePrices() {
        const pricesEls = servicesListContainer.querySelectorAll(".nc-pricing-service-price");
        pricesEls.forEach(el => {
            const id = el.dataset.serviceId;
            const service = ncPricingConfig.services.find(s => s.id === id);
            if (!service) return;
            const price = service.prices[currentSizeId];
            el.textContent = formatPrice(price);
        });
    }

    function getSelectedSummary() {
        const size = ncPricingConfig.carSizes.find(s => s.id === currentSizeId);
        const carLabel = size ? size.label : "";

        const checkedServices = servicesListContainer.querySelectorAll("input[type='checkbox']:checked");
        const selectedServices = [];
        let total = 0;

        checkedServices.forEach(cb => {
            const service = ncPricingConfig.services.find(s => s.id === cb.value);
            if (!service) return;
            const priceForSize = service.prices[currentSizeId];
            if (typeof priceForSize === "number") {
                total += priceForSize;
            }
            selectedServices.push({
                id: service.id,
                name: service.name,
                category: service.category,
                price: priceForSize
            });
        });

        return { carLabel, selectedServices, total };
    }

    function updateSummary() {
    const { carLabel, selectedServices, total } = getSelectedSummary();

    if (summaryCarEl) {
        summaryCarEl.textContent = carLabel || "Małe / miejskie";
    }

    if (summaryCountEl) {
        summaryCountEl.textContent = String(selectedServices.length);
    }

    if (summaryTotalEl) {
        // ustaw nową wartość
        summaryTotalEl.textContent = formatPrice(total);

        // restart animacji pulsu
        summaryTotalEl.classList.remove("nc-price-pulse");
        // „force reflow”, żeby animacja mogła się odpalić ponownie
        // eslint-disable-next-line no-unused-expressions
        summaryTotalEl.offsetWidth;
        summaryTotalEl.classList.add("nc-price-pulse");
    }

    // mikro-glitch całego kalkulatora przy przeliczeniu
    if (calculatorRoot) {
        calculatorRoot.classList.remove("nc-glitch-once");
        // krótki timeout, żeby klasa się przełączyła
        setTimeout(() => {
            calculatorRoot.classList.add("nc-glitch-once");
            setTimeout(() => {
                calculatorRoot.classList.remove("nc-glitch-once");
            }, 260);
        }, 0);
    }
}


    // Budowanie tekstu do przekazania do formularza kontaktowego
    function buildCalcDescription() {
        const { carLabel, selectedServices, total } = getSelectedSummary();

        let lines = [];
        lines.push(`Typ auta: ${carLabel || "nie wybrano"}`);

        if (selectedServices.length > 0) {
            lines.push("Wybrane usługi:");
            selectedServices.forEach(s => {
                const priceTxt = typeof s.price === "number" ? formatPrice(s.price) : "–";
                lines.push(`- [${s.category}] ${s.name} – ${priceTxt}`);
            });
        } else {
            lines.push("Wybrane usługi: (nic nie zaznaczono w kalkulatorze)");
        }

        lines.push(`Suma orientacyjna: ${formatPrice(total)}`);
        return lines.join("\n");
    }

    // PRESETY (Stage 1 / Stage 2 / Full Nuke)
    function applyPreset(presetKey) {
        const preset = ncPricingPresets[presetKey];
        if (!preset) return;

        // odznacz wszystko
        servicesListContainer.querySelectorAll("input[type='checkbox']").forEach(cb => {
            cb.checked = false;
        });

        // zaznacz, co trzeba
        servicesListContainer.querySelectorAll("input[type='checkbox']").forEach(cb => {
            if (preset.services.includes(cb.value)) {
                cb.checked = true;
            }
        });

        updateSummary();
    }

    // Reset kalkulatora
    function resetCalculator() {
        // rozmiar auta -> pierwszy
        currentSizeId = ncPricingConfig.carSizes[0]?.id || "small";
        sizeButtonsContainer.querySelectorAll(".nc-pricing-size-btn").forEach(btn => {
            btn.classList.toggle("is-active", btn.dataset.sizeId === currentSizeId);
        });

        // odznacz wszystkie usługi
        servicesListContainer.querySelectorAll("input[type='checkbox']").forEach(cb => {
            cb.checked = false;
        });

        updateSummary();
        updateServicePrices();
    }

    // Start
    renderCarSizes();
    renderServices();

    // Obsługa presetów
    document.querySelectorAll(".nc-pricing-preset-btn").forEach(btn => {
        btn.addEventListener("click", () => {
            const key = btn.dataset.preset;
            applyPreset(key);
        });
    });

    // Obsługa resetu
    if (resetBtn) {
        resetBtn.addEventListener("click", () => {
            resetCalculator();
        });
    }

    // Obsługa przycisku "Wyślij zapytanie z tym pakietem"
    if (contactBtn) {
        contactBtn.addEventListener("click", () => {
            const desc = buildCalcDescription();
            const encoded = encodeURIComponent(desc);
            // przekierowanie na kontakt.html z parametrem calc=
            window.location.href = `kontakt.html?calc=${encoded}`;
        });
    }
});
