const light = document.getElementById('light');

window.addEventListener('scroll', () => {
  const scrollY = window.scrollY;
  const viewportHeight = window.innerHeight;

  const lightPosition = scrollY + viewportHeight / 2 - 75;
  light.style.top = `${lightPosition}px`;
});
