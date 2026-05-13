// PERFORMANCE-OPTIMIZED CURSOR BLUR
const blur = document.getElementById('cursor-blur');
let mouseX = -1000, mouseY = -1000;
let currentX = -1000, currentY = -1000;

document.addEventListener('mousemove', e => {
    mouseX = e.clientX;
    mouseY = e.clientY;
});

function updateCursor() {
    // Smooth lerp (interpolation) for the blur circle
    currentX += (mouseX - currentX) * 0.1;
    currentY += (mouseY - currentY) * 0.1;
    blur.style.transform = `translate(calc(${currentX}px - 50%), calc(${currentY}px - 50%))`;
    requestAnimationFrame(updateCursor);
}
updateCursor();

// NAVBAR SCROLL EFFECT
const nav = document.getElementById('main-nav');
window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
        nav.classList.add('py-3', 'bg-black/40');
        nav.classList.remove('py-6');
    } else {
        nav.classList.add('py-6');
        nav.classList.remove('py-3', 'bg-black/40');
    }
}, { passive: true });

// PRELOADER LOGIC
window.addEventListener('load', () => {
    const preloader = document.getElementById('preloader');
    setTimeout(() => {
        preloader.style.opacity = '0';
        setTimeout(() => {
            preloader.style.visibility = 'hidden';
            document.body.classList.remove('overflow-hidden');
        }, 800);
    }, 4200); 
});

// MODAL TOGGLES
function toggleModal(modalId, cardId, show) {
    const modal = document.getElementById(modalId);
    const card = document.getElementById(cardId);
    if (show) {
        modal.classList.remove('pointer-events-none', 'opacity-0');
        modal.classList.add('opacity-100');
        card.classList.replace('scale-90', 'scale-100');
        document.body.style.overflow = 'hidden';
    } else {
        modal.classList.add('opacity-0', 'pointer-events-none');
        modal.classList.remove('opacity-100');
        card.classList.replace('scale-100', 'scale-90');
        document.body.style.overflow = 'auto';
    }
}

const toggleResume = (show) => toggleModal('resume-modal', 'modal-card', show);
const toggleHire = (show) => toggleModal('hire-modal', 'hire-card', show);

document.addEventListener('keydown', (e) => { 
    if (e.key === "Escape") { toggleResume(false); toggleHire(false); }
});

// 3D CARD TILT
const card = document.getElementById('card');
const container = card.parentElement;
container.addEventListener('mousemove', (e) => {
    const rect = container.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width;
    const y = (e.clientY - rect.top) / rect.height;
    card.style.transform = `rotateX(${(y - 0.5) * 30}deg) rotateY(${(x - 0.5) * -30}deg)`;
});
container.addEventListener('mouseleave', () => { card.style.transform = `rotateX(0deg) rotateY(0deg)`; });

// OPTIMIZED STAR CANVAS
const canvas = document.getElementById('starCanvas');
const ctx = canvas.getContext('2d');
let stars = [];
const colors = ['#6366f1', '#06b6d4', '#f472b6', '#a855f7'];

function resize() { canvas.width = window.innerWidth; canvas.height = window.innerHeight; }
window.addEventListener('resize', resize);
resize();

class KCStar {
    constructor() { this.reset(); }
    reset() {
        this.x = Math.random() * canvas.width;
        this.y = Math.random() * -canvas.height; 
        this.z = Math.random(); 
        this.fontSize = (this.z * 18) + 8;
        this.speed = (this.z * 3) + 0.8; 
        this.color = colors[Math.floor(Math.random() * colors.length)];
        this.opacity = 0;
        this.rotation = Math.random() * Math.PI * 2;
        this.rotationSpeed = (Math.random() - 0.5) * 0.02;
    }
    update() {
        this.y += this.speed;
        this.rotation += this.rotationSpeed;
        if (this.opacity < 0.6) this.opacity += 0.01;
        if (this.y > canvas.height + 20) this.reset();
    }
    draw() {
        ctx.save();
        ctx.translate(this.x, this.y);
        ctx.rotate(this.rotation);
        ctx.font = `bold ${this.fontSize}px Space Grotesk`;
        ctx.fillStyle = this.color;
        ctx.globalAlpha = this.opacity;
        ctx.fillText("KC", 0, 0);
        ctx.restore();
    }
}

for (let i = 0; i < 60; i++) stars.push(new KCStar());

function animate() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    stars.forEach(s => { s.update(); s.draw(); });
    requestAnimationFrame(animate);
}
animate();