/**
 * AARYAN SHAH - Personal Site (Version 0)
 * Client-Side Engine: Ambient Track Spotlight Dust Particles & Micro Parallax
 */

document.addEventListener('DOMContentLoaded', () => {
  initDustParticles();
});

/* ==========================================================================
   Animation 4: Floating Dust Particles inside Overhead Track Spotlight
   ========================================================================== */

function initDustParticles() {
  const canvas = document.getElementById('dustCanvas');
  if (!canvas) return;

  const ctx = canvas.getContext('2d');
  let width, height;
  let particles = [];
  const PARTICLE_COUNT = 45;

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
      // Focus particles around central track spotlight beam (51.2% X)
      const spotlightX = width * 0.512;
      const spreadX = width * 0.38;
      
      this.x = spotlightX + (Math.random() - 0.5) * spreadX;
      this.y = initial ? Math.random() * height * 0.7 : height * 0.75;
      this.size = Math.random() * 1.6 + 0.5;
      this.speedY = -(Math.random() * 0.2 + 0.05);
      this.speedX = (Math.random() - 0.5) * 0.08;
      this.baseAlpha = Math.random() * 0.22 + 0.06;
      this.alpha = this.baseAlpha;
      this.swaySpeed = Math.random() * 0.012 + 0.004;
      this.swayAngle = Math.random() * Math.PI * 2;
    }

    update() {
      this.y += this.speedY;
      this.swayAngle += this.swaySpeed;
      this.x += this.speedX + Math.sin(this.swayAngle) * 0.12;

      // Distance from spotlight hotspot (51.2% X, 35% Y)
      const hotspotX = width * 0.512;
      const hotspotY = height * 0.35;
      const distX = Math.abs(this.x - hotspotX) / (width * 0.2);
      const distY = Math.abs(this.y - hotspotY) / (height * 0.3);
      const proximity = Math.max(0, 1 - Math.sqrt(distX * distX + distY * distY));

      // Particles glisten brighter near the center of the beam
      this.alpha = this.baseAlpha + proximity * 0.22;

      // Fade out near top track light
      if (this.y < height * 0.08) {
        this.alpha -= 0.005;
      }

      if (this.y < -10 || this.alpha <= 0) {
        this.reset();
      }
    }

    draw() {
      ctx.beginPath();
      ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(240, 215, 175, ${Math.max(0, this.alpha)})`;
      ctx.shadowBlur = 4;
      ctx.shadowColor = 'rgba(240, 215, 175, 0.4)';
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
