// Musik control
const lagu = document.getElementById('lagu');
const tombol = document.getElementById('tombolMusik');
const heartsContainer = document.getElementById('heartsContainer');

let isPlaying = false;

// Toggle play/pause
tombol.addEventListener('click', function() {
    if (!isPlaying) {
        lagu.play().then(() => {
            isPlaying = true;
            tombol.innerHTML = "⏸️ Pause Lagu";
            tombol.style.background = "linear-gradient(135deg, #888888, #666666)";
            // START LOVE ANIMATION bila lagu play!
            createLoveAnimation();
        }).catch(() => {
            alert('Klik lagi untuk play lagu ❤️');
        });
    } else {
        lagu.pause();
        isPlaying = false;
        tombol.innerHTML = "🎵 Putar Lagu";
        tombol.style.background = "linear-gradient(135deg, #ff758c, #d6336c)";
    }
});

// LOVE HEARTS ANIMATION
function createLoveAnimation() {
    if (!isPlaying) return;
    
    for (let i = 0; i < 5; i++) {
        setTimeout(() => createHeart(), i * 300);
    }
    // Loop animation setiap 3 saat
    setTimeout(() => {
        if (isPlaying) createLoveAnimation();
    }, 3000);
}

function createHeart() {
    const heart = document.createElement('div');
    heart.innerHTML = ['💖', '💕', '💗', '💝', '❤️'][Math.floor(Math.random() * 5)];
    heart.className = 'heart';
    
    // Random position
    heart.style.left = Math.random() * 100 + '%';
    heart.style.animationDuration = (Math.random() * 3 + 2) + 's';
    heart.style.fontSize = (Math.random() * 10 + 15) + 'px';
    
    heartsContainer.appendChild(heart);
    
    // Remove after animation
    setTimeout(() => {
        heart.remove();
    }, 4000);
}

// Reset bila lagu end
lagu.addEventListener('ended', function() {
    isPlaying = false;
    tombol.innerHTML = "🎵 Putar Lagu";
    tombol.style.background = "linear-gradient(135deg, #ff758c, #d6336c)";
});