
// Translations (exact copy from your i18n)
const messages = {
    "en": {
    "menu": "Menu",
    "previous": "Previous",
    "next": "Next",
    "title": "Summer 2020",
    "button": "Shop now",
    "ribbon": "White loose dress",
    "collection": "Summer Collection 2020",
    "ref": "Ref. 6687/787"
    },
    "fr": {
    "menu": "Menu",
    "previous": "Précédent",
    "next": "Suivant",
    "title": "Été 2020",
    "button": "Acheter maintenant",
    "ribbon": "Robe blanche ample",
    "collection": "Collection Été 2020",
    "ref": "Réf. 6687/787"
    }
};

function t(locale, key) {
    const message = messages[locale]?.[key] ?? messages["en"][key];
    if (!message) {
    throw new Error(`Missing translation for key "${key}" in locale "${locale}"`);
    }
    return message;
}

// State
let activeSlide = 0;
let isTransitioning = false;
let currentLanguage = 'en';
let autoAdvanceInterval;
const TOTAL_SLIDES = 3;

// Elements
const carousel = document.getElementById('carousel');
const images = carousel.querySelectorAll('img');
const prevBtn = document.getElementById('prevBtn');
const nextBtn = document.getElementById('nextBtn');
const indicatorsContainer = document.getElementById('indicators');
const progressFill = document.getElementById('progressFill');
const langSelectorMobile = document.getElementById('langSelectorMobile');
const langSelectorDesktop = document.getElementById('langSelectorDesktop');

// Text elements
const menuText = document.getElementById('menuText');
const collectionText = document.getElementById('collectionText');
const mainTitle = document.getElementById('mainTitle');
const mobileBtn = document.getElementById('mobileBtn');
const ctaBtn = document.getElementById('ctaBtn');
const refText = document.getElementById('refText');
const ribbonText = document.getElementById('ribbonText');

// Initialize indicators
function initIndicators() {
    for (let i = 0; i < TOTAL_SLIDES; i++) {
    const indicator = document.createElement('button');
    indicator.className = 'indicator';
    if (i === 0) indicator.classList.add('active');
    indicator.setAttribute('aria-label', `Go to slide ${i + 1}`);
    indicator.addEventListener('click', () => goToSlide(i));
    indicatorsContainer.appendChild(indicator);
    }
}

// Update UI
function updateUI() {
    images.forEach((img, index) => {
    img.classList.toggle('active', index === activeSlide);
    });

    // Update indicators
    const indicators = indicatorsContainer.querySelectorAll('.indicator');
    indicators.forEach((indicator, index) => {
    indicator.classList.toggle('active', index === activeSlide);
    });

    // Update progress bar
    const progress = ((activeSlide + 1) / TOTAL_SLIDES) * 100;
    progressFill.style.width = `${progress}%`;
}

// Go to slide
function goToSlide(index) {
    if (isTransitioning) return;

    isTransitioning = true;
    let newSlide = index;

    if (newSlide < 0) {
    newSlide = TOTAL_SLIDES - 1;
    } else if (newSlide >= TOTAL_SLIDES) {
    newSlide = 0;
    }

    activeSlide = newSlide;
    updateUI();

    setTimeout(() => {
    isTransitioning = false;
    }, 500);

    resetAutoAdvance();
}

// Auto-advance
function startAutoAdvance() {
    autoAdvanceInterval = setInterval(() => {
    goToSlide(activeSlide + 1);
    }, 5000);
}

function resetAutoAdvance() {
    clearInterval(autoAdvanceInterval);
    startAutoAdvance();
}

// Update language
function updateLanguage(lang) {
    currentLanguage = lang;

    menuText.textContent = t(lang, 'menu');
    collectionText.textContent = t(lang, 'collection');
    prevBtn.textContent = t(lang, 'previous');
    nextBtn.textContent = t(lang, 'next');
    mainTitle.textContent = t(lang, 'title');
    mobileBtn.textContent = t(lang, 'button');
    ctaBtn.textContent = t(lang, 'button');
    refText.textContent = t(lang, 'ref');
    ribbonText.textContent = t(lang, 'ribbon');

    // Update active state for language buttons
    updateLanguageButtons(lang);
}

// Update language buttons active state
function updateLanguageButtons(lang) {
    const allButtons = document.querySelectorAll('.language-button');
    allButtons.forEach(button => {
    if (button.getAttribute('data-lang') === lang) {
        button.classList.add('active');
    } else {
        button.classList.remove('active');
    }
    });
}

// Language selector handlers
function setupLanguageSelector(selector) {
    const buttons = selector.querySelectorAll('.language-button');
    buttons.forEach(button => {
    button.addEventListener('click', () => {
            const lang = button.getAttribute('data-lang');
            updateLanguage(lang);
        });
    });
}

// Event listeners
prevBtn.addEventListener('click', () => goToSlide(activeSlide - 1));
nextBtn.addEventListener('click', () => goToSlide(activeSlide + 1));

setupLanguageSelector(langSelectorMobile);
setupLanguageSelector(langSelectorDesktop);

// Initialize
initIndicators();
updateUI();
startAutoAdvance();
  