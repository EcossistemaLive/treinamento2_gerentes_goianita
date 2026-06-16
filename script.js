// State variables
let currentSlide = 0;
const slides = document.querySelectorAll('.slide');
const totalSlides = slides.length; // Includes welcome slide (0) and 6 content slides (1-6)
const progress = document.getElementById('slide-progress');
const currentNumEl = document.getElementById('current-slide-num');
const totalNumEl = document.getElementById('total-slide-num');
const headerTitle = document.getElementById('header-module-title');
const dropdownNav = document.getElementById('dropdown-nav');
const menuBtn = document.getElementById('menu-btn');

// Slide module titles matching slide indexes
const moduleTitles = [
    "Casas Goianita - Treinamento de Gerentes de Loja",
    "Módulo 1: Rotinas Operacionais & Indicadores",
    "Módulo 2: Gestão de Pessoas & Liderança",
    "Módulo 3: Vendas, Orçamentos & Trocas",
    "Módulo 4: Estoque de Elite & Auditoria (5S)",
    "Módulo 5: Frente de Caixa & Segurança Operacional",
    "Módulo 6: Atendimento Omnichannel & Expedição"
];

// Initialize counter display
totalNumEl.innerText = totalSlides - 1; // Content slides count (6)

// Go to specific slide
function goToSlide(index) {
    if (index < 0 || index >= totalSlides) return;
    
    // Deactivate current slide
    slides[currentSlide].classList.remove('active');
    
    // Activate new slide
    currentSlide = index;
    slides[currentSlide].classList.add('active');
    
    // Update progress bar (0% for welcome slide, then based on module progress)
    if (currentSlide === 0) {
        progress.style.width = '0%';
        currentNumEl.innerText = '0';
        headerTitle.innerText = moduleTitles[0];
    } else {
        const percent = ((currentSlide) / (totalSlides - 1)) * 100;
        progress.style.width = `${percent}%`;
        currentNumEl.innerText = currentSlide;
        headerTitle.innerText = moduleTitles[currentSlide];
    }
    
    // Close dropdown menu if open
    dropdownNav.classList.remove('show');
}

// Navigation helpers
function nextSlide() {
    if (currentSlide < totalSlides - 1) {
        goToSlide(currentSlide + 1);
    }
}

function prevSlide() {
    if (currentSlide > 0) {
        goToSlide(currentSlide - 1);
    }
}

// Keyboard Navigation
document.addEventListener('keydown', (e) => {
    if (e.key === 'ArrowRight' || e.key === ' ') {
        e.preventDefault();
        nextSlide();
    } else if (e.key === 'ArrowLeft') {
        e.preventDefault();
        prevSlide();
    }
});

// Dropdown Navigation Menu
menuBtn.addEventListener('click', (e) => {
    e.stopPropagation();
    dropdownNav.classList.toggle('show');
});

// Close dropdown when clicking outside
document.addEventListener('click', () => {
    dropdownNav.classList.remove('show');
});

// Tab Switcher Logic
document.querySelectorAll('.tab-btn').forEach(btn => {
    btn.addEventListener('click', function() {
        const slide = this.closest('.slide');
        const tabId = this.getAttribute('data-tab');
        
        // Deactivate all tab buttons in this slide
        slide.querySelectorAll('.tab-btn').forEach(b => b.classList.remove('active'));
        // Deactivate all tab contents in this slide
        slide.querySelectorAll('.tab-content').forEach(c => c.classList.remove('active'));
        
        // Activate current tab button
        this.classList.add('active');
        // Activate target tab content
        slide.querySelector(`#${tabId}`).classList.add('active');
    });
});

// Initialize on page load
goToSlide(0);
