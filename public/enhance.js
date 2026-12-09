document.documentElement.classList.add('js');
try {
  document.documentElement.dataset.motion = localStorage.getItem('artecruz-motion-paused') === 'true' || matchMedia('(prefers-reduced-motion: reduce)').matches ? 'off' : 'on';
} catch {
  document.documentElement.dataset.motion = matchMedia('(prefers-reduced-motion: reduce)').matches ? 'off' : 'on';
}
