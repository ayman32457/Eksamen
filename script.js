// Ruller ned til delen vi trykker på i menyen
function scrollToSection(id) {
    const section = document.getElementById(id);

    // Sjekker at delen finnes før vi prøver å rulle
    if (section) {
        section.scrollIntoView({
            behavior: "smooth"
        });
    }
}

// Finner knappen som bytter mellom mørk og lys modus
const themeButton = document.getElementById("theme-toggle");

// Henter temaet som brukeren valgte sist
const savedTheme = localStorage.getItem("theme");

// Slår på mørk modus hvis det var lagret fra før
if (savedTheme === "dark") {
    document.body.classList.add("dark-mode");
}

updateThemeButton();

// Bytter tema når brukeren trykker på knappen
themeButton.addEventListener("click", function () {
    document.body.classList.toggle("dark-mode");

    const isDarkMode = document.body.classList.contains("dark-mode");

    // Lagrer valget slik at temaet er likt neste gang siden åpnes
    localStorage.setItem("theme", isDarkMode ? "dark" : "light");

    updateThemeButton();
});

// Oppdaterer teksten på knappen slik at den viser riktig valg
function updateThemeButton() {
    const isDarkMode = document.body.classList.contains("dark-mode");

    themeButton.textContent = isDarkMode ? "Lys modus" : "Mørk modus";
    themeButton.setAttribute("aria-pressed", isDarkMode);
}
