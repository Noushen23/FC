(function (window) {
  const layer = document.getElementById('effectsLayer');

  function burst(type, count, text) {
    for (let index = 0; index < count; index += 1) {
      const element = document.createElement('span');
      element.className = type;
      element.textContent = text;
      const offsetX = (Math.random() - 0.5) * 260;
      const offsetY = (Math.random() - 0.5) * 180;
      element.style.left = `${50 + Math.random() * 20}vw`;
      element.style.top = `${65 + Math.random() * 10}vh`;
      element.style.animation = `floatUp ${1200 + Math.random() * 900}ms ease-out forwards`;
      element.style.transform = `translate(${offsetX}px, ${offsetY}px)`;
      layer.appendChild(element);
      window.setTimeout(() => element.remove(), 2200);
    }
  }

  window.CalypsoEffects = {
    loveBurst() {
      burst('heart', 22, '❤');
      burst('particle', 30, '');
      if (navigator.vibrate) navigator.vibrate([40, 30, 40]);
    },
    extraFinalBurst() {
      burst('heart', 34, '❤');
      burst('spark', 22, '✦');
      burst('particle', 44, '');
      if (navigator.vibrate) navigator.vibrate([70, 40, 70, 40, 120]);
    }
  };
})(window);