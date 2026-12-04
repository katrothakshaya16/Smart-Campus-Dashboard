
const themeButton = document.getElementById("theme-toggle");

themeButton.addEventListener("click", function () {

    // Check the current theme
    const currentTheme = document.body.getAttribute("data-theme");

    // Switch between light and dark mode
    if (currentTheme === "dark") {

        document.body.setAttribute("data-theme", "light");
        themeButton.textContent = "🌙 Dark Mode";

    } else {

        document.body.setAttribute("data-theme", "dark");
        themeButton.textContent = "☀️ Light Mode";

    }

});

