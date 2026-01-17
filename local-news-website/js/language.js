const langBtn = document.getElementById("langBtn");

function updateText(lang) {
  document.querySelectorAll("[data-en]").forEach(el => {
    el.textContent = el.dataset[lang];
  });
}

function toggleLang() {
  currentLang = currentLang === "en" ? "mr" : "en";
  localStorage.setItem("lang", currentLang);
  updateText(currentLang);
  loadNews();
  langBtn.textContent = currentLang === "en" ? "मराठी" : "English";
}

langBtn.addEventListener("click", toggleLang);

updateText(currentLang);
langBtn.textContent = currentLang === "en" ? "मराठी" : "English";
