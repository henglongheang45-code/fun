// FISH TANK BUBBLES - EXACTLY AS YOUR CODE
const containerEl = document.querySelector("#fish-tank");
const BUBBLES_NUM = 100;
const BUBBLES_WIDTH_MIN = 1;
const BUBBLES_WIDTH_MAX = 3;
const BUBBLES_MAX_POP = 95;
const BUBBLES_SPEED_MIN = 1000;
const BUBBLES_SPEED_MAX = 4000;
const XPOSITIONS = [20, 35, 50, 65, 80];
const HORIZONTAL_MOVEMENT_RANGE = 20; 
const BUBBLES_DELAY = 100;
let generatedBubbles = 0;

function generateBubble() {
    const bubble = document.createElement("div");
    bubble.className = "bubble";

    const radius = generateRandom(BUBBLES_WIDTH_MIN, BUBBLES_WIDTH_MAX);
    bubble.style.width = `${radius}0px`;
    bubble.style.height = `${radius}0px`;

    const randomIndex = generateRandom(0, XPOSITIONS.length);
    const x = XPOSITIONS[randomIndex];
    bubble.style.left = `${x}%`;

    const horizontalMovement = generateRandom(-HORIZONTAL_MOVEMENT_RANGE, HORIZONTAL_MOVEMENT_RANGE);
    bubble.style.setProperty("--horizontal-movement", horizontalMovement);

    const floatDuration = generateRandom(BUBBLES_SPEED_MIN, BUBBLES_SPEED_MAX);
    const bubblesHeight = containerEl.offsetHeight - 130;
    const popDistance = generateRandom((bubblesHeight-30), bubblesHeight);
    bubble.style.animationDuration = `${floatDuration}ms`;
    bubble.style.setProperty("--pop", `${popDistance}px`);

    bubble.addEventListener("animationend", () => {
        if (containerEl.contains(bubble)) {
            containerEl.removeChild(bubble);
        }
        generatedBubbles--;
        if (generatedBubbles < BUBBLES_NUM) {
            generateBubble();
        }
    });

    containerEl.append(bubble);
    generatedBubbles++;
}

for (let i = 0; i < BUBBLES_NUM; i++) {
    setTimeout(generateBubble, i * BUBBLES_DELAY);
}

function generateRandom(min = 0, max = 100) {
    let difference = max - min;
    let rand = Math.random();
    rand = Math.floor(rand * difference);
    rand = rand + min;
    return rand;
}

// YOUR EXISTING LOGO CODE
const pupils = document.querySelectorAll('.pupil');
const eyes = document.querySelectorAll('.eye');

document.addEventListener('mousemove', (e) => {
    eyes.forEach((eye, index) => {
        const rect = eye.getBoundingClientRect();
        const eyeCenterX = rect.left + rect.width / 2;
        const eyeCenterY = rect.top + rect.height / 2;
        
        const angle = Math.atan2(e.clientY - eyeCenterY, e.clientX - eyeCenterX);
        
        const maxDistance = 12;
        const distance = Math.min(
            maxDistance,
            Math.hypot(e.clientX - eyeCenterX, e.clientY - eyeCenterY) / 10
        );
        
        const pupilX = Math.cos(angle) * distance;
        const pupilY = Math.sin(angle) * distance;
        
        pupils[index].style.transform = `translate(calc(-50% + ${pupilX}px), calc(-50% + ${pupilY}px))`;
    });
    
    const x = (window.innerWidth / 2 - e.pageX) / 25;
    const y = (window.innerHeight / 2 - e.pageY) / 25;
    
    const logo = document.querySelector('.logo-wrapper');
    const orbits = document.querySelectorAll('.orbit');
    
    logo.style.transform = `translate(${x}px, ${y}px)`;
    orbits.forEach((orbit, index) => {
        const factor = (index + 1) * 0.5;
        orbit.style.transform = `translate(calc(-50% + ${x * factor}px), calc(-50% + ${y * factor}px))`;
    });
});

const particlesContainer = document.getElementById('particles');
const particleCount = 30;

for (let i = 0; i < particleCount; i++) {
    const particle = document.createElement('div');
    particle.className = 'particle';
    particle.style.left = Math.random() * 100 + '%';
    particle.style.top = Math.random() * 100 + '%';
    particle.style.animationDelay = Math.random() * 15 + 's';
    particle.style.animationDuration = (Math.random() * 20 + 15) + 's';
    const size = Math.random() * 4 + 2;
    particle.style.width = size + 'px';
    particle.style.height = size + 'px';
    particle.style.opacity = Math.random() * 0.7 + 0.3;
    particlesContainer.appendChild(particle);
}

const logoWrapper = document.getElementById('logo-wrapper');
const mouth = document.getElementById('mouth');
let isSmiling = false;

logoWrapper.addEventListener('click', () => {
    isSmiling = !isSmiling;
    if (isSmiling) {
        mouth.classList.add('smiling');
    } else {
        mouth.classList.remove('smiling');
    }
});