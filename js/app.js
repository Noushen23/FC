(function () {
  const timelineData = [
    { title: 'El primer brillo', text: 'Ese instante donde todo cambió de color y el tiempo empezó a sentirse distinto.' },
    { title: 'Momentos compartidos', text: 'Fotos, risas y escenas que merecen ser recordadas como si fueran cine.' },
    { title: 'Sueños por venir', text: 'La parte más bonita de la historia todavía está por escribirse.' }
  ];

  const memoryData = [
    { title: 'La risa', text: 'Ese sonido que cambia por completo la atmósfera de cualquier lugar.' },
    { title: 'La mirada', text: 'Cuando una sola mirada puede decir más que cualquier diálogo.' },
    { title: 'La calma', text: 'La paz que llega cuando todo se siente exactamente donde debe estar.' }
  ];

  const dreamsData = [
    { title: 'Viajar', text: 'Descubrir lugares nuevos con la misma emoción del primer día.' },
    { title: 'Construir hogar', text: 'Tener un espacio donde todo huela a cariño, historias y futuro.' },
    { title: 'Seguir soñando', text: 'No dejar nunca de imaginar la vida como algo hermoso.' }
  ];

  const quotes = [
    'Hoy el universo gira despacio para que cada instante se sienta más grande.',
    'Hay historias que se cuentan; la nuestra se vive con luz, música y memoria.',
    'Algunas personas llegan y cambian el color del cielo para siempre.',
    'Lo mejor aún no ha pasado: apenas estamos empezando a escribirlo.'
  ];

  const letter = [
    'Hoy no solo celebro un cumpleaños.',
    'Celebro la suerte inmensa de tenerte en mi vida.',
    'Celebro tu risa, tu ternura, tu fuerza y esa manera tuya de convertir lo cotidiano en algo hermoso.',
    'Si alguna vez dudas de lo mucho que significas para mí, vuelve aquí: esta carta existe para recordártelo.',
    'Eres casa, calma y alegría. Eres de esas personas que dejan luz incluso después de irse.'
  ];

  const chapterMoods = {
    'chapter-1': 'cosmic',
    'chapter-2': 'golden-dawn',
    'chapter-3': 'memory-rose',
    'chapter-3b': 'memory-gallery',
    'chapter-4': 'intimate-letter',
    'chapter-5': 'bloom',
    'chapter-6': 'legacy',
    'chapter-7': 'dream',
    'chapter-8': 'horizon',
    'chapter-9': 'promise',
    'chapter-10': 'finale'
  };

  const startDate = new Date('2024-01-14T00:00:00');
  const timelineRoot = document.getElementById('timeline');
  const memoryRoot = document.getElementById('memoryWall');
  const dreamRoot = document.getElementById('dreamGrid');
  const quoteRoot = document.getElementById('quoteRotator');
  const letterRoot = document.getElementById('letterText');
  const liveClock = document.getElementById('liveClock');
  const timeSince = document.getElementById('timeSince');
  const introOverlay = document.getElementById('introOverlay');
  const transitionOverlay = document.getElementById('chapterTransition');
  const transitionTitle = document.getElementById('transitionTitle');
  const experience = document.getElementById('experience');
  const chapterLabels = new Map([
    ['chapter-1', 'El Universo'],
    ['chapter-2', 'La llegada'],
    ['chapter-3', 'Nuestra historia'],
    ['chapter-3b', 'Interludio visual'],
    ['chapter-4', 'La carta'],
    ['chapter-5', 'La sorpresa'],
    ['chapter-6', 'Los recuerdos'],
    ['chapter-7', 'Nuestros sueños'],
    ['chapter-8', 'El futuro'],
    ['chapter-9', 'La promesa'],
    ['chapter-10', 'Feliz cumpleaños']
  ]);
  let activeChapterId = 'chapter-1';
  let transitionTimer = null;

  function buildTimeline() {
    timelineData.forEach((entry) => {
      const item = CalypsoUtils.createElement('article', 'timeline-item glass-panel reveal');
      item.innerHTML = `<strong>${entry.title}</strong><p>${entry.text}</p>`;
      timelineRoot.appendChild(item);
    });
  }

  function buildMemoryWall() {
    memoryData.forEach((entry, index) => {
      const card = CalypsoUtils.createElement('article', 'memory-card glass-panel reveal');
      card.style.transitionDelay = `${index * 0.12}s`;
      card.innerHTML = `<strong>${entry.title}</strong><p>${entry.text}</p>`;
      memoryRoot.appendChild(card);
    });
  }

  function buildDreams() {
    dreamsData.forEach((entry, index) => {
      const card = CalypsoUtils.createElement('article', 'dream-card reveal');
      card.style.transitionDelay = `${index * 0.12}s`;
      card.innerHTML = `<strong>${entry.title}</strong><p>${entry.text}</p>`;
      dreamRoot.appendChild(card);
    });
  }

  function buildQuotes() {
    quotes.forEach((quote, index) => {
      const chip = CalypsoUtils.createElement('div', 'quote-chip reveal');
      chip.style.transitionDelay = `${index * 0.1}s`;
      chip.textContent = quote;
      quoteRoot.appendChild(chip);
    });
  }

  function setChapterMood(chapterId) {
    const mood = chapterMoods[chapterId] || 'cosmic';
    document.body.dataset.chapter = chapterId.replace('chapter-', '');
    document.body.dataset.mood = mood;
  }

  function writeLetter() {
    let index = 0;
    const timer = window.setInterval(() => {
      if (index >= letter.length) {
        window.clearInterval(timer);
        const signature = CalypsoUtils.createElement('div', 'letter-finish reveal visible');
        signature.innerHTML = '<span>Fin de la carta</span><strong>Gracias por existir con tanta belleza y por volver inolvidable todo lo que tocas.</strong>';
        letterRoot.appendChild(signature);
        return;
      }
      const paragraph = CalypsoUtils.createElement('p', 'letter-line reveal visible', letter[index]);
      letterRoot.appendChild(paragraph);
      index += 1;
    }, 1280);
  }

  function refreshClock() {
    const now = new Date();
    liveClock.textContent = now.toLocaleTimeString('es-ES', { hour12: false });
    timeSince.textContent = CalypsoUtils.formatDuration(startDate);
  }

  function setupScrollButtons() {
    document.querySelectorAll('[data-scroll-target]').forEach((button) => {
      button.addEventListener('click', () => {
        const target = document.querySelector(button.dataset.scrollTarget);
        triggerTransition(button.dataset.scrollTarget.replace('#chapter-', ''));
        target?.scrollIntoView({ behavior: 'smooth', block: 'start' });
      });
    });
  }

  function triggerTransition(chapterNumber) {
    const chapterId = `chapter-${chapterNumber}`;
    const label = chapterLabels.get(chapterId) || 'Capítulo';
    transitionTitle.textContent = `Capítulo · ${label}`;
    transitionOverlay.classList.add('is-active');
    if (chapterId === 'chapter-10') {
      window.setTimeout(() => window.CalypsoEffects.extraFinalBurst?.(), 260);
    }
    window.clearTimeout(transitionTimer);
    transitionTimer = window.setTimeout(() => {
      transitionOverlay.classList.remove('is-active');
    }, chapterId === 'chapter-10' ? 1100 : 760);
  }

  function setupTheme() {
    const button = document.getElementById('themeToggle');
    const saved = window.localStorage.getItem('calypso-theme');
    if (saved === 'light') document.body.classList.add('light');
    button.addEventListener('click', () => {
      document.body.classList.toggle('light');
      const mode = document.body.classList.contains('light') ? 'light' : 'dark';
      window.localStorage.setItem('calypso-theme', mode);
    });
  }

  function setupLoveButton() {
    document.getElementById('loveButton').addEventListener('click', () => {
      CalypsoEffects.loveBurst();
      const message = CalypsoUtils.createElement('div', 'particle', '✨');
      document.getElementById('effectsLayer').appendChild(message);
      window.setTimeout(() => message.remove(), 1400);
    });
  }

  function revealOnScroll() {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) entry.target.classList.add('visible');
      });
    }, { threshold: 0.2 });

    document.querySelectorAll('.reveal').forEach((element) => observer.observe(element));
  }

  function chapterTransitions() {
    const chapters = Array.from(document.querySelectorAll('.chapter'));
    if (chapters[0]) {
      chapters[0].classList.add('is-active');
      setChapterMood(chapters[0].id);
    }
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          const chapterId = entry.target.id;
          if (chapterId === activeChapterId) return;
          activeChapterId = chapterId;
          setChapterMood(chapterId);
          experience.dataset.chapter = chapterId.replace('chapter-', '');
          chapters.forEach((chapter) => chapter.classList.toggle('is-active', chapter.id === chapterId));
          triggerTransition(chapterId.replace('chapter-', ''));
        }
      });
    }, { threshold: 0.42 });

    chapters.forEach((chapter) => observer.observe(chapter));
  }

  function autoQuotes() {
    const chips = Array.from(quoteRoot.querySelectorAll('.quote-chip'));
    if (!chips.length) return;
    let index = 0;
    window.setInterval(() => {
      chips.forEach((chip, chipIndex) => {
        chip.classList.toggle('visible', chipIndex === index);
      });
      index = (index + 1) % chips.length;
    }, 3000);
  }

  function onHeroMove(event) {
    const pointerX = (event.clientX / window.innerWidth - 0.5) * 18;
    const pointerY = (event.clientY / window.innerHeight - 0.5) * 18;
    document.documentElement.style.setProperty('--hero-tilt-x', `${pointerY}px`);
    document.documentElement.style.setProperty('--hero-tilt-y', `${pointerX}px`);
    document.documentElement.style.setProperty('--scene-x', `${event.clientX}px`);
    document.documentElement.style.setProperty('--scene-y', `${event.clientY}px`);
  }

  function bootIntro() {
    window.setTimeout(() => introOverlay.classList.add('hide'), 2600);
  }

  function autoTheme() {
    const hour = new Date().getHours();
    if (hour >= 7 && hour < 18) {
      document.body.classList.add('light');
    }
  }

  buildTimeline();
  buildMemoryWall();
  buildDreams();
  buildQuotes();
  writeLetter();
  refreshClock();
  setupScrollButtons();
  setupTheme();
  setupLoveButton();
  revealOnScroll();
  chapterTransitions();
  CalypsoA11y.setup();
  autoTheme();
  bootIntro();
  autoQuotes();
  triggerTransition(1);
  setChapterMood('chapter-1');

  document.addEventListener('pointermove', onHeroMove, { passive: true });
  window.setInterval(refreshClock, 1000);
})();