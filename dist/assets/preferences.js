const root = document.documentElement;
const layout = new URLSearchParams(location.search).get('layout');
if (['atlas', 'index', 'shelf'].includes(layout)) root.dataset.layout = layout;
const filters = new URLSearchParams(location.search).get('filters');
if (['buttons', 'dots'].includes(filters)) root.dataset.filters = filters;
const system = matchMedia('(prefers-color-scheme: dark)');
let override;
try { override = localStorage.getItem('project-index-theme'); } catch {}
function renderTheme() {
  const dark = override ? override === 'dark' : system.matches;
  root.dataset.theme = dark ? 'dark' : 'light';
  const button = document.querySelector('#theme');
  if (button) {
    const target = dark ? 'light' : 'dark';
    button.title = `Switch to ${target} mode`;
    button.querySelector('#mode-label').textContent = dark ? 'Light mode' : 'Dark mode';
  }
}
renderTheme();
system.addEventListener('change', renderTheme);
document.addEventListener('DOMContentLoaded', () => {
  renderTheme();
  document.querySelector('#theme').addEventListener('click', () => {
    override = root.dataset.theme === 'dark' ? 'light' : 'dark';
    try { localStorage.setItem('project-index-theme', override); } catch {}
    renderTheme();
  });
});
