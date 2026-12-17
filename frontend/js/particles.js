(function () {
  // Respect pengaturan hemat animasi di device user
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

  const canvas = document.createElement('canvas');
  canvas.id = 'bg-particles';
  document.body.prepend(canvas);

  const ctx = canvas.getContext('2d');
  let width, height, particles;

  // Konfigurasi partikel (Bisa kamu sesuaikan)
  const config = {
    particleCount: window.innerWidth < 768 ? 35 : 70, // Lebih sedikit di HP biar ringan
    maxSpeed: 0.45,
    connectDistance: 135,
    mouseRadius: 160,
    colors: ['#f59e0b', '#fb923c', '#fbbf24', '#ffffff']
  };

  const mouse = { x: null, y: null };

  window.addEventListener('mousemove', (e) => {
    mouse.x = e.clientX;
    mouse.y = e.clientY;
  });

  window.addEventListener('mouseleave', () => {
    mouse.x = null;
    mouse.y = null;
  });

  function resize() {
    width = canvas.width = window.innerWidth;
    height = canvas.height = window.innerHeight;
  }

  class Particle {
    constructor() {
      this.reset();
    }

    reset() {
      this.x = Math.random() * width;
      this.y = Math.random() * height;
      this.vx = (Math.random() - 0.5) * config.maxSpeed;
      this.vy = (Math.random() - 0.5) * config.maxSpeed - 0.15; // Efek melayang naik halus
      this.radius = Math.random() * 2.2 + 0.8;
      this.color = config.colors[Math.floor(Math.random() * config.colors.length)];
      this.alpha = Math.random() * 0.55 + 0.2;
    }

    update() {
      this.x += this.vx;
      this.y += this.vy;

      // Muncul kembali dari sisi seberang jika keluar layar
      if (this.x < 0) this.x = width;
      if (this.x > width) this.x = 0;
      if (this.y < 0) this.y = height;
      if (this.y > height) this.y = 0;

      // Interaksi halus menjauh sedikit saat didekati mouse
      if (mouse.x !== null && mouse.y !== null) {
        const dx = this.x - mouse.x;
        const dy = this.y - mouse.y;
        const dist = Math.hypot(dx, dy);
        if (dist < config.mouseRadius) {
          const force = (config.mouseRadius - dist) / config.mouseRadius;
          this.x += (dx / dist) * force * 0.8;
          this.y += (dy / dist) * force * 0.8;
        }
      }
    }

    draw() {
      ctx.save();
      ctx.globalAlpha = this.alpha;
      ctx.fillStyle = this.color;
      ctx.shadowBlur = 10;
      ctx.shadowColor = this.color;
      ctx.beginPath();
      ctx.arc(this.x, this.y, this.radius, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    }
  }

  function init() {
    resize();
    particles = Array.from({ length: config.particleCount }, () => new Particle());
  }

  function drawLines() {
    for (let i = 0; i < particles.length; i++) {
      for (let j = i + 1; j < particles.length; j++) {
        const dx = particles[i].x - particles[j].x;
        const dy = particles[i].y - particles[j].y;
        const dist = Math.hypot(dx, dy);

        if (dist < config.connectDistance) {
          const opacity = (1 - dist / config.connectDistance) * 0.16;
          ctx.strokeStyle = `rgba(245, 158, 11, ${opacity})`;
          ctx.lineWidth = 0.8;
          ctx.beginPath();
          ctx.moveTo(particles[i].x, particles[i].y);
          ctx.lineTo(particles[j].x, particles[j].y);
          ctx.stroke();
        }
      }
    }
  }

  function animate() {
    ctx.clearRect(0, 0, width, height);
    for (const p of particles) {
      p.update();
      p.draw();
    }
    drawLines();
    requestAnimationFrame(animate);
  }

  window.addEventListener('resize', () => {
    resize();
    const targetCount = window.innerWidth < 768 ? 35 : 70;
    if (particles.length !== targetCount) {
      particles = Array.from({ length: targetCount }, () => new Particle());
    }
  });

  init();
  animate();
})();