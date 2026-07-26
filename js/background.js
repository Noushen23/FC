(function (window) {
  const canvas = document.getElementById('sky');
  const context = canvas.getContext('2d');
  let stars = [];

  const palettes = {
    cosmic: {
      glow: 'rgba(108, 129, 232, 0.34)',
      haze: 'rgba(23, 30, 66, 0.08)',
      star: [255, 255, 255]
    },
    'golden-dawn': {
      glow: 'rgba(215, 165, 106, 0.34)',
      haze: 'rgba(54, 33, 23, 0.09)',
      star: [255, 241, 220]
    },
    'memory-rose': {
      glow: 'rgba(208, 107, 143, 0.28)',
      haze: 'rgba(52, 24, 39, 0.09)',
      star: [255, 235, 242]
    },
    'memory-gallery': {
      glow: 'rgba(191, 146, 224, 0.28)',
      haze: 'rgba(34, 26, 58, 0.09)',
      star: [255, 247, 255]
    },
    'intimate-letter': {
      glow: 'rgba(232, 202, 169, 0.28)',
      haze: 'rgba(57, 34, 24, 0.08)',
      star: [255, 248, 236]
    },
    bloom: {
      glow: 'rgba(215, 165, 106, 0.3)',
      haze: 'rgba(57, 28, 35, 0.08)',
      star: [255, 241, 229]
    },
    legacy: {
      glow: 'rgba(167, 181, 255, 0.28)',
      haze: 'rgba(20, 30, 58, 0.08)',
      star: [246, 247, 255]
    },
    dream: {
      glow: 'rgba(170, 143, 244, 0.3)',
      haze: 'rgba(31, 23, 59, 0.09)',
      star: [255, 250, 255]
    },
    horizon: {
      glow: 'rgba(255, 178, 109, 0.3)',
      haze: 'rgba(42, 30, 41, 0.08)',
      star: [255, 244, 232]
    },
    promise: {
      glow: 'rgba(220, 192, 141, 0.3)',
      haze: 'rgba(41, 30, 22, 0.08)',
      star: [255, 247, 236]
    },
    finale: {
      glow: 'rgba(208, 107, 143, 0.34)',
      haze: 'rgba(45, 17, 30, 0.1)',
      star: [255, 241, 246]
    }
  };

  function resize() {
    canvas.width = window.innerWidth * window.devicePixelRatio;
    canvas.height = window.innerHeight * window.devicePixelRatio;
    canvas.style.width = '100vw';
    canvas.style.height = '100vh';
    const amount = Math.max(120, Math.floor(window.innerWidth / 6));
    stars = Array.from({ length: amount }, () => ({
      x: Math.random() * canvas.width,
      y: Math.random() * canvas.height,
      size: Math.random() * 1.9 + 0.4,
      speed: Math.random() * 0.22 + 0.08,
      alpha: Math.random() * 0.8 + 0.2
    }));
  }

  function draw(time) {
    const mood = document.body.dataset.mood || 'cosmic';
    const palette = palettes[mood] || palettes.cosmic;
    context.clearRect(0, 0, canvas.width, canvas.height);
    const gradient = context.createRadialGradient(
      canvas.width * 0.5,
      canvas.height * 0.3,
      20,
      canvas.width * 0.5,
      canvas.height * 0.3,
      canvas.width * 0.85
    );
    gradient.addColorStop(0, palette.glow);
    gradient.addColorStop(0.5, palette.haze);
    gradient.addColorStop(1, 'rgba(0, 0, 0, 0)');
    context.fillStyle = gradient;
    context.fillRect(0, 0, canvas.width, canvas.height);

    stars.forEach((star, index) => {
      const twinkle = 0.45 + Math.sin((time / 1000) * 1.8 + index) * 0.35;
      star.y += star.speed;
      if (star.y > canvas.height + 4) star.y = -4;
      context.beginPath();
      context.fillStyle = `rgba(${palette.star[0]}, ${palette.star[1]}, ${palette.star[2]}, ${Math.max(0.15, star.alpha * twinkle)})`;
      context.arc(star.x, star.y, star.size * window.devicePixelRatio, 0, Math.PI * 2);
      context.fill();
    });

    requestAnimationFrame(draw);
  }

  window.addEventListener('resize', resize);
  resize();
  requestAnimationFrame(draw);
})(window);