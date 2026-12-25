/* Dr. Turtle never opens inside somebody else's page. If it does, the page stays empty and offers the real address. */
if (top !== self) {
  document.documentElement.hidden = true;
  try { top.location = location.href; } catch {}
  addEventListener('DOMContentLoaded', () => { const a = document.createElement('a'); a.href = location.href; a.target = '_blank'; a.rel = 'noopener'; a.textContent = 'Open Dr. Turtle'; document.body.replaceChildren(a); document.documentElement.hidden = false; });
}
