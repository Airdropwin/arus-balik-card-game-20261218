export function bindInput(actions) {
  document.addEventListener('click', event => {
    const button = event.target.closest('button, [data-action]'); if (!button) return;
    if (button.dataset.action) { event.preventDefault(); actions.action(button.dataset.action); }
    if (button.dataset.difficulty) actions.difficulty(button.dataset.difficulty);
    if (button.dataset.play !== undefined) actions.play(Number(button.dataset.play));
  });
  document.addEventListener('keydown', event => {
    if (event.ctrlKey || event.metaKey || event.altKey || event.repeat) return;
    if (event.target.matches('input, textarea, select')) return;
    const key = event.key.toLowerCase();
    if (/^[1-7]$/.test(key)) { event.preventDefault(); actions.play(Number(key) - 1); }
    else if (event.code === 'Space' && event.target.tagName !== 'BUTTON') { event.preventDefault(); actions.action('end'); }
    else if (key === 'm') actions.action('mute');
    else if (key === 'r') actions.action('rematch');
    else if (key === 'enter' && event.target.tagName !== 'BUTTON') actions.action('start');
  });
  document.addEventListener('pointermove', e => {
    const c = e.target.closest('.player-hand .card'); if (!c) return;
    const r = c.getBoundingClientRect(); c.style.setProperty('--tilt', `${((e.clientX - r.left) / r.width - 0.5) * 10}deg`);
  });
}
