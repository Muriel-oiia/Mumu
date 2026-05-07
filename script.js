document.addEventListener('DOMContentLoaded', () => {
    const btn = document.getElementById('action-btn');
    const statusText = document.getElementById('status-text');
    
    let clickCount = 0;

    // Interactive button logic
    btn.addEventListener('click', () => {
        clickCount++;
        
        // Add a fun little animation to the button
        btn.style.transform = 'translateZ(30px) scale(0.9)';
        setTimeout(() => {
            btn.style.transform = 'translateZ(30px) scale(1)';
        }, 150);

        if (clickCount === 1) {
            statusText.textContent = "Button clicked! You're doing great!";
            statusText.style.color = "#a7f3d0"; // mint
        } else if (clickCount === 5) {
            statusText.textContent = "Wow, 5 clicks! Keep going!";
            statusText.style.color = "#fcd34d"; // yellow
        } else if (clickCount >= 10) {
            statusText.textContent = `Amazing! You've clicked ${clickCount} times!`;
            statusText.style.color = "#f472b6"; // pink
        } else {
            statusText.textContent = `Button clicked ${clickCount} times!`;
        }
    });

    // 3D Parallax effect on cards
    const cards = document.querySelectorAll('.card');
    
    document.addEventListener('mousemove', (e) => {
        const xAxis = (window.innerWidth / 2 - e.pageX) / 40;
        const yAxis = (window.innerHeight / 2 - e.pageY) / 40;

        cards.forEach(card => {
            card.style.transform = `rotateY(${xAxis}deg) rotateX(${yAxis}deg)`;
        });
    });

    // Reset card transform when mouse leaves the window
    document.addEventListener('mouseleave', () => {
        cards.forEach(card => {
            card.style.transform = `rotateY(0deg) rotateX(0deg)`;
        });
    });

    // Adorable Cat Paw Click Effect
    document.addEventListener('click', (e) => {
        const paw = document.createElement('div');
        paw.classList.add('paw-print');
        paw.style.left = `${e.pageX - 20}px`;
        paw.style.top = `${e.pageY - 20}px`;
        document.body.appendChild(paw);
        
        setTimeout(() => {
            paw.remove();
        }, 1500);
    });
});
