// Générateur de couleurs aléatoires
const randomColorBtn = document.getElementById('randomColorBtn');
const colorDisplay = document.getElementById('colorDisplay');
const colorCode = document.getElementById('colorCode');

function getRandomColor() {
    const letters = '0123456789ABCDEF';
    let color = '#';
    for (let i = 0; i < 6; i++) {
        color += letters[Math.floor(Math.random() * 16)];
    }
    return color;
}

randomColorBtn.addEventListener('click', () => {
    const newColor = getRandomColor();
    colorDisplay.style.backgroundColor = newColor;
    colorCode.textContent = newColor;

    // Animation
    colorDisplay.style.transform = 'scale(0.95)';
    setTimeout(() => {
        colorDisplay.style.transform = 'scale(1)';
    }, 100);
});

// Compteur
let counter = 0;
const counterValue = document.getElementById('counterValue');
const incrementBtn = document.getElementById('incrementBtn');
const decrementBtn = document.getElementById('decrementBtn');
const resetBtn = document.getElementById('resetBtn');

function updateCounter() {
    counterValue.textContent = counter;

    // Animation
    counterValue.style.transform = 'scale(1.2)';
    setTimeout(() => {
        counterValue.style.transform = 'scale(1)';
    }, 150);
}

incrementBtn.addEventListener('click', () => {
    counter++;
    updateCounter();
});

decrementBtn.addEventListener('click', () => {
    counter--;
    updateCounter();
});

resetBtn.addEventListener('click', () => {
    counter = 0;
    updateCounter();
});

// Animation des cartes
const cards = document.querySelectorAll('.card');
cards.forEach(card => {
    card.addEventListener('click', () => {
        card.style.background = 'linear-gradient(135deg, #667eea30 0%, #764ba230 100%)';
        setTimeout(() => {
            card.style.background = 'linear-gradient(135deg, #667eea15 0%, #764ba215 100%)';
        }, 300);
    });
});

// Année actuelle dans le footer
document.getElementById('currentYear').textContent = new Date().getFullYear();

// Animation d'entrée au chargement
window.addEventListener('load', () => {
    const sections = document.querySelectorAll('section');
    sections.forEach((section, index) => {
        setTimeout(() => {
            section.style.opacity = '0';
            section.style.transform = 'translateY(20px)';
            section.style.transition = 'all 0.5s ease';

            setTimeout(() => {
                section.style.opacity = '1';
                section.style.transform = 'translateY(0)';
            }, 50);
        }, index * 100);
    });
});

console.log('🎨 Mini Projet HTML chargé avec succès !');
