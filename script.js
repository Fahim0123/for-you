const yesBtn = document.getElementById('yesBtn');
const noBtn = document.getElementById('noBtn');
const result = document.getElementById('result');
const heartContainer = document.getElementById('heartContainer');

let heartInterval;

// ===== YES BUTTON CLICK =====
yesBtn.addEventListener('click', () => {
    result.style.display = 'block';
    startHearts();

    // Hide No button smoothly
    noBtn.style.transition = 'opacity 0.5s ease, transform 0.5s ease';
    noBtn.style.opacity = '0';
    noBtn.style.transform = 'scale(0.5)';
    setTimeout(() => {
        noBtn.style.display = 'none';
    }, 500); // hide completely after fade-out
});

// ===== NO BUTTON ESCAPE (full-screen mobile friendly) =====
function moveNoBtn() {
    const btnWidth = noBtn.offsetWidth;
    const btnHeight = noBtn.offsetHeight;

    // Random position within full viewport
    const x = Math.random() * (window.innerWidth - btnWidth);
    const y = Math.random() * (window.innerHeight - btnHeight);

    noBtn.style.position = 'absolute';
    noBtn.style.left = `${x}px`;
    noBtn.style.top = `${y}px`;
    noBtn.style.transition = 'all 0.3s ease';
}

// Mouse hover (desktop)
noBtn.addEventListener('mouseenter', moveNoBtn);

// Touch (mobile)
noBtn.addEventListener('touchstart', moveNoBtn);

// ===== HEARTS ANIMATION =====
function startHearts() {
    heartInterval = setInterval(() => {
        const heart = document.createElement('div');
        heart.classList.add('heart');
        heart.style.left = Math.random() * window.innerWidth + 'px';

        // Random scale & rotation
        const scale = (Math.random() * 0.5) + 0.75; // 0.75 to 1.25
        const rotate = Math.random() * 360;
        heart.style.transform = `rotate(${rotate}deg) scale(${scale})`;

        heartContainer.appendChild(heart);

        // Remove heart after animation
        setTimeout(() => heart.remove(), 2500);
    }, 200);

    // Stop hearts after 10 seconds
    setTimeout(() => clearInterval(heartInterval), 10000);
}
