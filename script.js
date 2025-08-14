document.addEventListener('DOMContentLoaded', function() {
    const btn = document.getElementById('celebrateBtn');
    const container = document.getElementById('fireworks');
    const song = document.getElementById('song');
    const pakColors = ['#01411C', '#FFFFFF','#8ABB6C', '#138808', '#3E5F44'];
    let fireworksActive = false;

    btn.addEventListener('click', function() {
        if (!fireworksActive) {
            fireworksActive = true;
            song.play();
            createFireworksShow();
            
            setTimeout(() => {
                fireworksActive = false;
            }, 10000);
        }
    });

    function createFireworksShow() {
        // Initial burst
        createBurst(10);
        
        // Continuous fireworks
        const interval = setInterval(() => {
            if (!fireworksActive) {
                clearInterval(interval);
                return;
            }
            createRandomFirework();
        }, 500);
    }

    function createBurst(count) {
        for (let i = 0; i < count; i++) {
            setTimeout(() => {
                createFirework(
                    10 + Math.random() * 80,
                    10 + Math.random() * 40,
                    30 + Math.random() * 50
                );
            }, i * 200);
        }
    }

    function createRandomFirework() {
        createFirework(
            Math.random() * 100,
            Math.random() * 50,
            20 + Math.random() * 40
        );
    }

    function createFirework(x, y, particleCount) {
        // Launch trail
        const trail = document.createElement('div');
        trail.className = 'firework-trail';
        trail.style.left = `${x}vw`;
        trail.style.bottom = '0';
        container.appendChild(trail);

        // Animate launch
        const trailDuration = 0.8 + Math.random() * 0.7;
        trail.style.transition = `all ${trailDuration}s ease-out`;
        
        setTimeout(() => {
            trail.style.bottom = `${y}vh`;
            trail.style.opacity = '0';
        }, 10);

        // Explosion at peak
        setTimeout(() => {
            trail.remove();
            createExplosion(x, y, particleCount);
        }, trailDuration * 1000);
    }

    function createExplosion(x, y, particleCount) {
        const color = pakColors[Math.floor(Math.random() * pakColors.length)];
        
        for (let i = 0; i < particleCount; i++) {
            createParticle(x, y, color);
        }
    }

    function createParticle(x, y, color) {
        const particle = document.createElement('div');
        particle.className = 'firework';
        particle.style.left = `${x}vw`;
        particle.style.top = `${y}vh`;
        particle.style.backgroundColor = color;
        
        // Random trajectory
        const angle = Math.random() * Math.PI * 2;
        const distance = 1 + Math.random() * 3;
        const duration = 1 + Math.random();
        
        particle.style.setProperty('--tx', `${Math.cos(angle) * distance}vw`);
        particle.style.setProperty('--ty', `${Math.sin(angle) * distance}vh`);
        particle.style.animationDuration = `${duration}s`;
        
        container.appendChild(particle);
        
        // Remove after animation
        setTimeout(() => {
            particle.remove();
        }, duration * 1000);
    }
});