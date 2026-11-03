(function () {
  'use strict';

  // Tells the <head> fallback that this script loaded and will reveal the items.
  window.aakarReady = true;

  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  // ===== VISITOR SOURCE (?src=ig | shop | google | fb) =====
  // Each entry point carries its own tag, so the shop can see in the chat where a visitor came from.
  const SOURCE_NOTES = {
    ig: ' I found you on Instagram.',
    google: ' I found you on Google.',
    fb: ' I found you on Facebook.',
    shop: ' I visited your boutique.'
  };
  const source = new URLSearchParams(window.location.search).get('src');
  const sourceNote = SOURCE_NOTES[source] || '';

  if (sourceNote) {
    const message = encodeURIComponent('Hello Aakar Fabrics! ✨' + sourceNote);
    document.querySelectorAll('a[href^="https://wa.me/"]').forEach(link => {
      link.href = link.href.split('?')[0] + '?text=' + message;
    });
  }

  // In the shop the visitor has just been served, so the review link leads.
  if (source === 'shop') {
    const links = document.querySelector('.links');
    if (links) links.classList.add('links--review-first');
  }

  const year = document.getElementById('year');
  if (year) year.textContent = new Date().getFullYear();

  // ===== STAGGERED REVEAL ANIMATION =====
  const staggerItems = document.querySelectorAll('.stagger-item');
  if (staggerItems.length > 0) {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry, index) => {
        if (entry.isIntersecting) {
          setTimeout(() => {
            entry.target.classList.add('in-view');
          }, index * 100); // 100ms stagger between items
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.1 });

    staggerItems.forEach(item => observer.observe(item));
  }

  // ===== 3D TILT EFFECT (Vanilla Tilt) =====
  // Only worth loading where there is a mouse to follow. The library initialises [data-tilt] itself.
  if (!reduceMotion && window.matchMedia('(hover: hover) and (pointer: fine)').matches) {
    const tilt = document.createElement('script');
    tilt.src = 'https://cdnjs.cloudflare.com/ajax/libs/vanilla-tilt/1.8.1/vanilla-tilt.min.js';
    tilt.async = true;
    document.head.appendChild(tilt);
  }

  // ===== LIQUID RIPPLE EFFECT ON LINKS =====
  const linkCards = document.querySelectorAll('.link-card');
  linkCards.forEach(card => {
    card.addEventListener('click', function (e) {
      // Create ripple element
      const ripple = document.createElement('span');
      ripple.classList.add('ripple');

      // Calculate position relative to card
      const rect = this.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;

      // Set size and position
      const size = Math.max(rect.width, rect.height);
      ripple.style.width = ripple.style.height = `${size}px`;
      ripple.style.left = `${x - size / 2}px`;
      ripple.style.top = `${y - size / 2}px`;

      // Add to card and remove after animation
      this.appendChild(ripple);
      setTimeout(() => ripple.remove(), 600);
    });
  });

  // ===== NATIVE SHARE =====
  const shareBtn = document.getElementById('shareBtn');
  if (shareBtn) {
    shareBtn.addEventListener('click', async () => {
      const shareData = {
        title: 'Aakar Fabrics | आकार',
        text: 'Discover premium fabrics & custom tailoring at Aakar Fabrics. ✨',
        url: window.location.href
      };

      if (navigator.share) {
        try {
          await navigator.share(shareData);
        } catch (err) {
          if (err.name !== 'AbortError') console.error('Error sharing:', err);
        }
      } else {
        // Fallback: Copy link
        navigator.clipboard.writeText(shareData.url).then(() => {
          const inner = shareBtn.querySelector('.btn-share__inner');
          if (inner) {
            const originalHTML = inner.innerHTML;
            inner.innerHTML = '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#D4A853" stroke-width="2" stroke-linecap="round"><polyline points="20 6 9 17 4 12"/></svg>';
            setTimeout(() => { inner.innerHTML = originalHTML; }, 2000);
          }
        }).catch(err => console.error('Error copying link:', err));
      }
    });
  }

  // ===== WHATSAPP FAB VISIBILITY =====
  const fabWhatsapp = document.getElementById('fabWhatsapp');
  const primaryWhatsappCard = document.querySelector('.link-card--primary');

  if (fabWhatsapp && primaryWhatsappCard) {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (!entry.isIntersecting) {
          fabWhatsapp.classList.add('visible');
        } else {
          fabWhatsapp.classList.remove('visible');
        }
      });
    }, { threshold: 0.1 });

    observer.observe(primaryWhatsappCard);
  } else if (fabWhatsapp) {
    window.addEventListener('scroll', () => {
      if (window.scrollY > 150) {
        fabWhatsapp.classList.add('visible');
      } else {
        fabWhatsapp.classList.remove('visible');
      }
    }, { passive: true });
  }

  // ===== AMBIENT GOLD DUST PARTICLES =====
  // Use window load so canvas.width/height are 100% reliable
  window.addEventListener('load', function () {
    const canvas = document.getElementById('particles-canvas');
    if (!canvas || reduceMotion) return;

    const ctx = canvas.getContext('2d');
    let particles = [];
    let animId;

    function resize() {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    }

    resize(); // Guaranteed correct after window.load

    const MAX = canvas.width < 600 ? 35 : 60; // Subtle count for luxury feel

    class Particle {
      constructor(isInitial) {
        this.x = Math.random() * canvas.width;
        this.y = isInitial
          ? Math.random() * canvas.height            // fill entire screen on load
          : canvas.height * 0.5 + Math.random() * canvas.height * 0.5; // bottom half on respawn

        this.s    = Math.random() * 1.2 + 0.4;       // size: 0.4 – 1.6px (tiny, delicate)
        this.sx   = (Math.random() - 0.5) * 0.25;    // very gentle horizontal drift
        this.sy   = -(Math.random() * 0.5 + 0.2);    // slow, gentle upward float: 0.2–0.7 px/frame
        this.baseO = Math.random() * 0.35 + 0.1;     // very soft opacity: 0.1 – 0.45
        this.p    = Math.random() * Math.PI * 2;      // pulse phase
        this.ps   = Math.random() * 0.015 + 0.005;   // slow, gentle twinkle
        this.alpha = 1;
      }

      update() {
        this.x += this.sx;
        this.y += this.sy;
        this.p += this.ps;

        // Fade out in the top 80px so particles disappear gracefully
        this.alpha = this.y < 80 ? Math.max(0, this.y / 80) : 1;

        // Twinkle
        const pulse = Math.sin(this.p) * 0.35 + 0.65;
        this.co = this.baseO * pulse * this.alpha;

        // Off-screen? Respawn from bottom half
        if (this.y < -10 || this.x < -20 || this.x > canvas.width + 20) {
          this.x = Math.random() * canvas.width;
          this.y = canvas.height * 0.5 + Math.random() * canvas.height * 0.5;
        }
      }

      draw() {
        ctx.beginPath();
        ctx.arc(this.x, this.y, this.s, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(255, 220, 140, ${this.co})`;
        ctx.shadowBlur  = this.s * 4;
        ctx.shadowColor = `rgba(255, 210, 100, ${this.co})`;
        ctx.fill();
        ctx.shadowBlur = 0;
      }
    }

    // Create initial particles spread across the full screen
    for (let i = 0; i < MAX; i++) {
      particles.push(new Particle(true));
    }

    function animate() {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      ctx.globalCompositeOperation = 'lighter';
      particles.forEach(p => { p.update(); p.draw(); });
      animId = requestAnimationFrame(animate);
    }

    animate();

    let resizeTimer;
    window.addEventListener('resize', () => {
      clearTimeout(resizeTimer);
      resizeTimer = setTimeout(() => {
        resize();
        // Respread particles on resize so they don't all cluster
        particles = [];
        for (let i = 0; i < MAX; i++) particles.push(new Particle(true));
      }, 150);
    });

    document.addEventListener('visibilitychange', () => {
      if (document.hidden) {
        cancelAnimationFrame(animId);
      } else {
        animate();
      }
    });
  });
})();
