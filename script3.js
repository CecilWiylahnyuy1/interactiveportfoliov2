function toggleAbout() {
    const section = document.getElementById("moreAbout");

    if (section.style.display === "none") {
        section.style.display = "block";
    } else {
        section.style.display = "none";
    }
}
const settingsBtn = document.getElementById('settingsBtn');
const settingsPanel = document.getElementById('settingsPanel');
const themeToggle = document.getElementById('themeToggle');

// --- Toggle settings panel open/closed ---
settingsBtn.addEventListener('click', (e) => {
  e.stopPropagation();
  const isOpen = !settingsPanel.classList.contains('hidden');
  settingsPanel.classList.toggle('hidden');
  settingsBtn.setAttribute('aria-expanded', String(!isOpen));
});

// Close panel when clicking outside it
document.addEventListener('click', (e) => {
  if (!settingsPanel.contains(e.target) && e.target !== settingsBtn) {
    settingsPanel.classList.add('hidden');
    settingsBtn.setAttribute('aria-expanded', 'false');
  }
});

// Close panel on Escape key
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') {
    settingsPanel.classList.add('hidden');
    settingsBtn.setAttribute('aria-expanded', 'false');
  }
});

// --- Dark/light mode logic ---
function applyTheme(isDark) {
  document.body.classList.toggle('dark-mode', isDark);
  themeToggle.textContent = isDark ? '☀️ Light mode' : '🌙 Dark mode';
  themeToggle.setAttribute('aria-pressed', String(isDark));
  localStorage.setItem('theme', isDark ? 'dark' : 'light');
}

themeToggle.addEventListener('click', () => {
  const isDark = !document.body.classList.contains('dark-mode');
  applyTheme(isDark);
});

// On load, respect saved preference
const savedTheme = localStorage.getItem('theme');
applyTheme(savedTheme === 'dark');