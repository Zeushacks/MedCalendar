document.addEventListener("DOMContentLoaded", () => {
  const settingsBtn = document.getElementById("settingsBtn");
  const settingsPanel = document.getElementById("settingsPanel");
  const themeSelect = document.getElementById("themeSelect");
  const userName = document.getElementById("userName");
  const birthday = document.getElementById("birthday");
  const saveBtn = document.getElementById("saveSettings");

  function applyTheme() {
    const theme = localStorage.getItem("theme") || "auto";

    if (theme === "dark") {
      document.body.classList.add("dark");
    } else if (theme === "light") {
      document.body.classList.remove("dark");
    } else {
      const hour = new Date().getHours();
      document.body.classList.toggle("dark", hour >= 18 || hour < 6);
    }
  }

  // Load saved values
  themeSelect.value = localStorage.getItem("theme") || "auto";
  userName.value = localStorage.getItem("name") || "";
  birthday.value = localStorage.getItem("birthday") || "";

  applyTheme();

  // Toggle panel
  settingsBtn.addEventListener("click", () => {
    settingsPanel.classList.toggle("collapsed");
  });

  // Save settings
  saveBtn.addEventListener("click", () => {
    localStorage.setItem("theme", themeSelect.value);
    localStorage.setItem("name", userName.value);
    localStorage.setItem("birthday", birthday.value);

    applyTheme();
    alert("Settings saved!");
  });
});