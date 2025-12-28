/* ================= GLOBAL THEME CONTROLLER ================= */

/* Apply saved theme on page load */
(function () {
    const savedTheme = localStorage.getItem("theme");

    if (savedTheme === "dark") {
        document.body.classList.add("dark");
    } 
    else if (savedTheme === "light") {
        document.body.classList.add("light");
    }
})();

/* Change theme (called from settings.html) */
function setTheme(mode) {
    document.body.classList.remove("dark", "light");

    if (mode === "dark") {
        document.body.classList.add("dark");
    } 
    else if (mode === "light") {
        document.body.classList.add("light");
    }

    localStorage.setItem("theme", mode);
}
