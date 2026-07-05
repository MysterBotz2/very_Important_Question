const modal = document.getElementById('modal');
const yesBtn = document.getElementById('yesBtn');
const noBtn = document.getElementById('noBtn');
const closeModalBtn = document.getElementById('closeModalBtn');
const bgMusic = document.getElementById('bgMusic');

let heartInterval; // Store the interval tracking loop

// 1. Click "Yes" -> Open Modal, Play Music, Start Hearts
yesBtn.addEventListener('click', () => {
    modal.showModal();
    
    // Play audio safely
    bgMusic.play().catch(error => {
        console.log("Audio playback failed or file is missing:", error);
    });

    // Spawn a new heart every 200 milliseconds
    if (!heartInterval) {
        heartInterval = setInterval(createHeart, 200);
    }
});

// 2. Click "Close" -> Close Modal, Stop Music & Hearts
closeModalBtn.addEventListener('click', () => {
    modal.close();
    
    // Pause music and rewind it to the beginning
    bgMusic.pause();
    bgMusic.currentTime = 0;

    // Stop spawning new hearts
    clearInterval(heartInterval);
    heartInterval = null;
});

// 3. Heart Factory Generator Function
function createHeart() {
    const heart = document.createElement('div');
    heart.classList.add('heart');
    
    // Pick a random heart style variant
    const heartTypes = ['💖', '💝', '❤️', '💕', '💙'];
    heart.innerHTML = heartTypes[Math.floor(Math.random() * heartTypes.length)];
    
    // Distribute randomly across the screen width
    heart.style.left = Math.random() * 100 + "vw";
    
    // Randomize scale size and sway vectors using CSS variable manipulation
    const scale = Math.random() * 0.8 + 0.6;
    const swayX = (Math.random() - 0.5) * 200 + "px"; // Sways left or right up to 100px
    
    heart.style.setProperty('--scale', scale);
    heart.style.setProperty('--sway-x', swayX);
    
    // Alternate travel speeds so they look organic
    heart.style.animationDuration = Math.random() * 2 + 3 + "s"; 
    
    document.body.appendChild(heart);
    
    // Automatically trash elements from the DOM after their animation expires
    setTimeout(() => {
        heart.remove();
    }, 5000);
}

// 4. Clean Runaway "No" Button Logic (Unchanged)
function moveButton(e) {
    if (e && e.type === 'touchstart') {
        e.preventDefault();
    }

    if (noBtn.style.position !== 'absolute') {
        const rect = noBtn.getBoundingClientRect();
        noBtn.style.left = `${rect.left}px`;
        noBtn.style.top = `${rect.top}px`;
        noBtn.style.position = 'absolute';
        noBtn.style.margin = '0';
    }

    const currentLeft = parseFloat(noBtn.style.left);
    const currentTop = parseFloat(noBtn.style.top);
    const glideDistance = 140;

    const directionX = currentLeft > window.innerWidth / 2 ? -1 : 1;
    const directionY = currentTop > window.innerHeight / 2 ? -1 : 1;

    const nextX = currentLeft + (directionX * glideDistance) + (Math.random() - 0.5) * 40;
    const nextY = currentTop + (directionY * glideDistance) + (Math.random() - 0.5) * 40;

    const padding = 30;
    const maxW = window.innerWidth - noBtn.offsetWidth - padding;
    const maxH = window.innerHeight - noBtn.offsetHeight - padding;

    noBtn.style.left = `${Math.max(padding, Math.min(nextX, maxW))}px`;
    noBtn.style.top = `${Math.max(padding, Math.min(nextY, maxH))}px`;
}

noBtn.addEventListener('mouseover', moveButton);
noBtn.addEventListener('touchstart', moveButton, { passive: false });