document.addEventListener('DOMContentLoaded', () => {
  const presenteImg = document.querySelector("#presente");
  const abertaImg = document.querySelector(".aberta");
  const gatinhoImg = document.querySelector(".gatinho");
  const title = document.querySelector(".title");
  const balaos = document.querySelector(".balaos");

  function detectLanguage() {
    return navigator.language.toLowerCase();
  }

  function pickLanguage(translations, lang) {
    const short = lang.split("-")[0];
    const match = Object.keys(translations).find((key) => key.split("-")[0] === short);
    return translations[lang] || translations[match] || translations["pt-br"];
  }

  async function loadTranslations(lang) {
    try {
      const response = await fetch('resources/language/translations.json');
      const translations = await response.json();
      const langTranslations = pickLanguage(translations, lang);
      const globals = translations["globals"];
      return { ...langTranslations, globals };
    } catch (error) {
      console.error("Error loading the translation file:", error);
      return await loadFallbackTranslations(lang);
    }
  }

  async function loadFallbackTranslations(lang) {
    try {
      const response = await fetch('resources/language/translations.json');
      const translations = await response.json();
      const langTranslations = pickLanguage(translations, lang);
      console.error(langTranslations.errors.loadTranslations);
      return langTranslations;
    } catch (error) {
      console.error("Fallback error occurred:", error);
    }
  }

  function applyTranslations(translations) {
    title.querySelector('h1').textContent = translations.presente.title;
  }

  function abrir() {
    presenteImg.classList.add('disable');
    abertaImg.classList.remove('disable');
    gatinhoImg.classList.remove('disable');
    title.classList.remove('disable');
    balaos.classList.remove('disable');

    setTimeout(() => {
      yt();
    }, 7000);
  }

  function yt() {
    location.href = "https://www.youtube.com/watch?v=rs6Y4kZ8qtw";
  }

  presenteImg.addEventListener('click', abrir);

  const userLang = detectLanguage();
  loadTranslations(userLang).then(applyTranslations);
});