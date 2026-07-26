(function (window) {
  function setup() {
    document.addEventListener('keydown', (event) => {
      if (event.key.toLowerCase() === 'm') {
        document.getElementById('musicToggle')?.click();
      }
      if (event.key.toLowerCase() === 't') {
        document.getElementById('themeToggle')?.click();
      }
    });
  }

  window.CalypsoA11y = { setup };
})(window);