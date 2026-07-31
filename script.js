document.addEventListener('DOMContentLoaded', () => {
    // ---------- ЭФФЕКТ РЯБИ ----------
    const buttons = document.querySelectorAll('.btn');
    
    buttons.forEach(btn => {
        btn.addEventListener('click', function(e) {
            const ripple = document.createElement('span');
            ripple.classList.add('ripple-effect');
            
            const rect = this.getBoundingClientRect();
            const size = Math.max(rect.width, rect.height);
            const x = e.clientX - rect.left - size / 2;
            const y = e.clientY - rect.top - size / 2;
            
            ripple.style.width = ripple.style.height = `${size}px`;
            ripple.style.left = `${x}px`;
            ripple.style.top = `${y}px`;
            
            this.appendChild(ripple);
            
            setTimeout(() => {
                ripple.remove();
            }, 600);
        });
    });

    const style = document.createElement('style');
    style.textContent = `
        .btn {
            position: relative;
            overflow: hidden;
        }
        .ripple-effect {
            position: absolute;
            border-radius: 50%;
            background: rgba(255, 255, 255, 0.25);
            transform: scale(0);
            animation: rippleAnim 0.6s ease-out;
            pointer-events: none;
        }
        @keyframes rippleAnim {
            to {
                transform: scale(4);
                opacity: 0;
            }
        }
    `;
    document.head.appendChild(style);

    // ---------- МОДАЛКА ----------
    const modal = document.getElementById('bioModal');
    const bioBtn = document.getElementById('bioBtn');
    const closeBtn = document.getElementById('modalClose');

    bioBtn.addEventListener('click', () => {
        modal.classList.add('show');
        modal.style.display = 'flex';
        document.body.style.overflow = 'hidden';
    });

    closeBtn.addEventListener('click', () => {
        modal.classList.remove('show');
        modal.style.display = 'none';
        document.body.style.overflow = '';
    });

    modal.addEventListener('click', (e) => {
        if (e.target === modal) {
            modal.classList.remove('show');
            modal.style.display = 'none';
            document.body.style.overflow = '';
        }
    });

    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && modal.classList.contains('show')) {
            modal.classList.remove('show');
            modal.style.display = 'none';
            document.body.style.overflow = '';
        }
    });

    // ---------- ПАРАЛЛАКС ДЛЯ ОБЛАКОВ ----------
    document.addEventListener('mousemove', (e) => {
        const clouds = document.querySelectorAll('.cloud');
        const x = (e.clientX / window.innerWidth - 0.5) * 8;
        const y = (e.clientY / window.innerHeight - 0.5) * 4;
        
        clouds.forEach((cloud, index) => {
            const speed = 0.15 + (index * 0.03);
            cloud.style.transform = `translateX(${x * speed}px) translateY(${y * speed}px)`;
        });
    });

    console.log('☁️ Облака с чёткими формами!');
    console.log('💙 Ярко-голубое небо!');
});