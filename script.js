const themeToggle = document.getElementById("theme-toggle");
const themeIcon = document.getElementById("theme-icon");
const root = document.documentElement;

const systemTheme = window.matchMedia(
    "(prefers-color-scheme: dark)"
);

// Update the theme and toggle icon
function setTheme(theme) {

    root.dataset.theme = theme;

    if (theme === "dark") {
        themeIcon.textContent = "☀";
        themeToggle.setAttribute(
            "aria-label", "Switch to light mode"
        );
        themeToggle.title = "Switch to light mode";
    } else {
        themeIcon.textContent = "☾";
        themeToggle.setAttribute(
            "aria-label", "Switch to dark mode"
        );
        themeToggle.title = "Switch to dark mode";
    }

}

// Get saved theme preference
function getSavedTheme() {
    try {
        return localStorage.getItem("theme");
    } catch (error) {
        return null;
    }
}

// Set initial theme
const initialTheme = getSavedTheme() ||
    (systemTheme.matches ? "dark" : "light");

setTheme(initialTheme);

// Toggle between light and dark modes
themeToggle.addEventListener("click", () => {

    const newTheme =
        root.dataset.theme === "dark" ? "light" : "dark";

    setTheme(newTheme);

    try {
        localStorage.setItem("theme", newTheme);
    } catch (error) {
        // Theme still works without persistent storage.
    }

});

// Follow system preference if no theme is explicitly saved
systemTheme.addEventListener("change", (event) => {

    if (!getSavedTheme()) {
        setTheme(event.matches ? "dark" : "light");
    }

});

// Automatically update footer year
document.getElementById("year").textContent =
    new Date().getFullYear();