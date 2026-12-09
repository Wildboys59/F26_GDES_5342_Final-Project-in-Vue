javascript
document.addEventListener("DOMContentLoaded", () => {
    const tabButtons = document.querySelectorAll(".tab-btn");
    const sections = document.querySelectorAll(".settings-section");
    const form = document.getElementById("settings-form");
    const statusEl = document.getElementById("save-status");
    const themeSelect = document.getElementById("themeSelect");

    // 1. Tab Switching
    tabButtons.forEach((btn) => {
        btn.addEventListener("click", () => {
            const targetId = btn.dataset.target;

            tabButtons.forEach((b) => b.classList.remove("active"));
            sections.forEach((sec) => sec.classList.remove("active"));

            btn.classList.add("active");
            document.getElementById(targetId).classList.add("active");
        });
    });

    // 2. Apply Theme Helper
    const applyTheme = (theme) => {
        document.body.classList.toggle("dark-theme", theme === "dark");
    };

    // Preview theme immediately on dropdown change
    themeSelect.addEventListener("change", (e) => applyTheme(e.target.value));

    // 3. Load Saved Settings from localStorage
    const loadSettings = () => {
        const saved = JSON.parse(localStorage.getItem("appSettings"));
        if (!saved) return;

        form.displayName.value = saved.displayName || "";
        form.email.value = saved.email || "";
        form.emailAlerts.checked = Boolean(saved.emailAlerts);
        form.pushAlerts.checked = Boolean(saved.pushAlerts);
        form.theme.value = saved.theme || "light";

        applyTheme(form.theme.value);
    };

    // 4. Save Settings on Submit
    form.addEventListener("submit", (e) => {
        e.preventDefault();

        const data = {
            displayName: form.displayName.value.trim(),
            email: form.email.value.trim(),
            emailAlerts: form.emailAlerts.checked,
            pushAlerts: form.pushAlerts.checked,
            theme: form.theme.value,
        };

        localStorage.setItem("appSettings", JSON.stringify(data));
        applyTheme(data.theme);

        statusEl.textContent = "Settings saved!";
        setTimeout(() => {
            statusEl.textContent = "";
        }, 2500);
    });

    loadSettings();
});