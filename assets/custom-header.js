document.querySelectorAll('[data-simple-header]').forEach((root) => {
  const actions = root.querySelector('.simple-header__actions');
  const spacer = root.querySelector('.simple-header__spacer');
  if (!actions || !spacer) return;

  const update = () => {
    const rect = actions.getBoundingClientRect();
    spacer.style.setProperty('--actions-width', `${Math.ceil(rect.width)}px`);
    // Prevent horizontal scroll due to oversized content
    document.documentElement.style.overflowX = 'hidden';
    document.body.style.overflowX = 'hidden';
  };

  const ro = new ResizeObserver(update);
  ro.observe(actions);
  window.addEventListener('resize', update, { passive: true });
  update();
});


