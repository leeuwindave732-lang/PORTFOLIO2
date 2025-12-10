const phrases = ["Web Developer", "Creative Designer", "Comscie Student", "UI/UX Designer"];
const typingSpan = document.getElementById("typing");

let phraseIndex = 0;
let letterIndex = 0;
let isDeleting = false;
let typingSpeed = 150;

function type() {
    const currentPhrase = phrases[phraseIndex];
    if (isDeleting) {
        typingSpan.textContent = currentPhrase.substring(0, letterIndex--);
    } else {
        typingSpan.textContent = currentPhrase.substring(0, letterIndex++);
    }

    if (!isDeleting && letterIndex === currentPhrase.length + 1) {
        isDeleting = true;
        setTimeout(type, 1000);
    } else if (isDeleting && letterIndex === 0) {
        isDeleting = false;
        phraseIndex = (phraseIndex + 1) % phrases.length;
        setTimeout(type, 500);
    } else {
        setTimeout(type, typingSpeed);
    }
}

type();


document.addEventListener('DOMContentLoaded', function () {
    const typingElement = document.getElementById('typingtext');
    const text = typingElement.innerHTML.trim();
    typingElement.innerHTML = '';
    let index = 0;
    function typeWriter() {
        if (index < text.length) {
            typingElement.innerHTML = text.substring(0, index + 1);
            index++;
            setTimeout(typeWriter, 20);
        } else {
            typingElement.style.setProperty('--cursor-opacity', '0');
        }
    }
    typeWriter();
});

const swordLines = [
"-═══════ι▬ლ",
"CONQUER THE LANGUAGES"
];

const swordElement = document.getElementById('sword');
let lineIndex = 0;
let charIndex = 0;

function typeSword() {
    if (lineIndex < swordLines.length) {
        const line = swordLines[lineIndex];
        if (charIndex < line.length) {
            swordElement.textContent += line[charIndex];
            charIndex++;
            setTimeout(typeSword, 200);
        } else {
            swordElement.textContent += '\n';
            charIndex = 0;
            lineIndex++;
            setTimeout(typeSword, 200);
        }
    }
}

typeSword();


AOS.init({
    duration: 2000,
    easing: 'ease-in-out',
    once: true,
    mirror: false
});