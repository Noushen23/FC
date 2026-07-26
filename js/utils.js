(function (window) {
  const utils = {
    clamp(value, min, max) {
      return Math.min(Math.max(value, min), max);
    },
    formatDuration(startDate) {
      const diff = Date.now() - startDate.getTime();
      const days = Math.floor(diff / 86400000);
      const hours = Math.floor((diff % 86400000) / 3600000);
      return `${days} días · ${hours} horas`;
    },
    random(list) {
      return list[Math.floor(Math.random() * list.length)];
    },
    createElement(tag, className, text) {
      const element = document.createElement(tag);
      if (className) element.className = className;
      if (text) element.textContent = text;
      return element;
    }
  };

  window.CalypsoUtils = utils;
})(window);