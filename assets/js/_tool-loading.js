const sessions = new Map();
function ready(frame) {
  const shell = frame.closest('[data-tool-shell]');
  if (!shell) return;
  clearTimeout(sessions.get(frame));
  shell.classList.remove('tool-loading');
  shell.setAttribute('aria-busy', 'false');
}
function watchTools() {
  for (const [frame, timer] of sessions) {
    if (!frame.isConnected) { clearTimeout(timer); sessions.delete(frame); }
  }
  document.querySelectorAll('[data-tool-shell] iframe').forEach(frame => {
    if (sessions.has(frame)) return;
    const shell = frame.closest('[data-tool-shell]');
    const timer = setTimeout(() => {
      if (!shell.classList.contains('tool-loading')) return;
      shell.querySelector('[data-tool-status]').textContent = 'This is taking longer than expected. You can retry or open the tool directly.';
      shell.querySelector('.tool-recovery').hidden = false;
    }, 12000);
    sessions.set(frame, timer);
    // Covers a cached iframe that finished before the parent script loaded.
    try { if (frame.contentWindow.__toolReady) ready(frame); } catch (_) {}
  });
}
window.addEventListener('message', event => {
  if (event.origin !== location.origin || event.data?.type !== 'tool-ready') return;
  document.querySelectorAll('[data-tool-shell] iframe').forEach(frame => {
    if (event.source === frame.contentWindow) ready(frame);
  });
});
document.addEventListener('click', event => {
  const button = event.target.closest('[data-tool-retry]');
  if (!button) return;
  const shell = button.closest('[data-tool-shell]');
  const old = shell.querySelector('iframe');
  clearTimeout(sessions.get(old)); sessions.delete(old);
  shell.querySelector('[data-tool-status]').textContent = 'Preparing your canvas…';
  shell.querySelector('.tool-recovery').hidden = true;
  old.replaceWith(old.cloneNode(true));
  watchTools();
});
document.addEventListener('pjax:complete', watchTools);
if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', watchTools);
else watchTools();
