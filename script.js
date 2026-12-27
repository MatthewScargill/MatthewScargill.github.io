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


/* ========================================
   AUTOMATIC CODE BLOCK FRAMES
======================================== */

document.addEventListener("DOMContentLoaded", () => {

    const codeBlocks = document.querySelectorAll(
        ".project-page pre"
    );

    codeBlocks.forEach((pre) => {

        const code = pre.querySelector("code");

        if (!code || pre.closest(".code-block")) {
            return;
        }

        // Determine the programming language

        const languageClass = Array.from(code.classList)
            .find(cls => cls.startsWith("language-"));

        const language = languageClass
            ? languageClass.replace("language-", "")
            : "Code";

        const languageNames = {
            julia: "Julia",
            python: "Python",
            bash: "Terminal",
            shell: "Terminal",
            javascript: "JavaScript",
            html: "HTML",
            css: "CSS",
            latex: "LaTeX",
            text: "Plain Text"
        };

        const languageName =
            languageNames[language] || language;


        // Create the outer frame

        const wrapper = document.createElement("div");

        wrapper.className = "code-block";


        // Create the coloured header

        const header = document.createElement("div");

        header.className = "code-header";


        // Create the language label

        const label = document.createElement("span");

        label.className = "code-language";

        label.innerHTML =
            '<i class="fa-solid fa-code" aria-hidden="true"></i>';

        label.append(
            document.createTextNode(languageName)
        );


        // Create the copy button

        const button = document.createElement("button");

        button.className = "copy-button";
        button.type = "button";

        button.setAttribute("aria-label", "Copy code");

        button.innerHTML = `
            <i class="fa-regular fa-copy"
               aria-hidden="true"></i>
            <span>Copy code</span>
        `;


        // Copy code to clipboard

        let resetTimer;

        button.addEventListener("click", async () => {

            clearTimeout(resetTimer);

            try {

                await navigator.clipboard.writeText(
                    code.textContent
                );

                button.innerHTML = `
                    <i class="fa-solid fa-check"
                       aria-hidden="true"></i>
                    <span>Copied!</span>
                `;

            } catch (error) {

                button.textContent = "Copy failed";

            }

            resetTimer = setTimeout(() => {

                button.innerHTML = `
                    <i class="fa-regular fa-copy"
                       aria-hidden="true"></i>
                    <span>Copy code</span>
                `;

            }, 2000);

        });


        // Assemble the code block

        header.appendChild(label);
        header.appendChild(button);

        pre.parentNode.insertBefore(wrapper, pre);

        wrapper.appendChild(header);
        wrapper.appendChild(pre);

    });

});
