/**
 * AARYAN SHAH - Personal Site (Version 0)
 * Client-Side Interactive Engine: Dust Particles & Micro Parallax
 */

document.addEventListener('DOMContentLoaded', () => {
  initDustParticles();
  initMouseParallax();
});

/* ==========================================================================
   1. Ambient Dust Particle Canvas Simulation inside Overhead Spotlight Beam
   ========================================================================== */

function initDustParticles() {
  const canvas = document.getElementById('dustCanvas');
  if (!canvas) return;

  const ctx = canvas.getContext('2d');
  let width, height;
  let particles = [];
  const PARTICLE_COUNT = 40;

  function resize() {
    width = canvas.width = window.innerWidth;
    height = canvas.height = window.innerHeight;
  }

  window.addEventListener('resize', resize);
  resize();

  class DustParticle {
    constructor() {
      this.reset(true);
    }

    reset(initial = false) {
      // Focus particles near overhead track spotlight (around 50% X)
      const spotlightX = width * 0.5;
      const spreadX = width * 0.35;
      
      this.x = spotlightX + (Math.random() - 0.5) * spreadX;
      this.y = initial ? Math.random() * height * 0.65 : height * 0.7;
      this.size = Math.random() * 1.5 + 0.5;
      this.speedY = -(Math.random() * 0.2 + 0.05);
      this.speedX = (Math.random() - 0.5) * 0.08;
      this.alpha = Math.random() * 0.25 + 0.06;
      this.swaySpeed = Math.random() * 0.015 + 0.005;
      this.swayAngle = Math.random() * Math.PI * 2;
    }

    update() {
      this.y += this.speedY;
      this.swayAngle += this.swaySpeed;
      this.x += this.speedX + Math.sin(this.swayAngle) * 0.12;

      // Fade out near top track light
      if (this.y < height * 0.08) {
        this.alpha -= 0.004;
      }

      if (this.y < -10 || this.alpha <= 0) {
        this.reset();
      }
    }

    draw() {
      ctx.beginPath();
      ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(235, 210, 175, ${Math.max(0, this.alpha)})`;
      ctx.shadowBlur = 3;
      ctx.shadowColor = 'rgba(235, 210, 175, 0.3)';
      ctx.fill();
    }
  }

  for (let i = 0; i < PARTICLE_COUNT; i++) {
    particles.push(new DustParticle());
  }

  function animate() {
    ctx.clearRect(0, 0, width, height);

    particles.forEach(particle => {
      particle.update();
      particle.draw();
    });

    requestAnimationFrame(animate);
  }

  animate();
}

/* ==========================================================================
   2. Micro Mouse Parallax Effect on Note Card
   ========================================================================== */

function initMouseParallax() {
  const noteCard = document.querySelector('.spotlight-note-card');
  if (!noteCard) return;

  let targetX = 0, targetY = 0;
  let currentX = 0, currentY = 0;

  window.addEventListener('mousemove', (e) => {
    const mouseX = (e.clientX / window.innerWidth) - 0.5;
    const mouseY = (e.clientY / window.innerHeight) - 0.5;

    targetX = mouseX * 10; // Subtle 10px shift max
    targetY = mouseY * 8;
  });

  function renderParallax() {
    currentX += (targetX - currentX) * 0.05;
    currentY += (targetY - currentY) * 0.05;

    noteCard.style.transform = `translate3d(${currentX}px, ${currentY}px, 0)`;

    requestAnimationFrame(renderParallax);
  }

  renderParallax();
}
