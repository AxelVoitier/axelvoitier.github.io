// Filters, search and copy buttons. The list itself works without this script.
const section = document.querySelector('#projects');
const tools = section.querySelector('.tools');
const entries = [...section.querySelectorAll('.entries article')];
const chips = [...tools.querySelectorAll('.filter button')];
const input = tools.querySelector('input');
const count = section.querySelector('#count');
const empty = section.querySelector('.empty');
const announce = document.querySelector('#announce');
const fold = (text) => text.normalize('NFD').replace(/\p{M}/gu, '').toLowerCase();

function apply() {
  const kinds = chips.filter((chip) => chip.getAttribute('aria-pressed') === 'true').map((chip) => chip.dataset.kind);
  const words = fold(input.value).split(/\s+/).filter(Boolean);
  let shown = 0;
  for (const entry of entries) {
    const haystack = fold(entry.dataset.search);
    const match = (!kinds.length || kinds.includes(entry.dataset.kind)) && words.every((word) => haystack.includes(word));
    entry.hidden = !match;
    if (match) shown++;
  }
  count.textContent = shown === entries.length ? `(${shown})` : `(${shown} of ${entries.length})`;
  empty.hidden = shown > 0;
}

for (const chip of chips) {
  chip.addEventListener('click', () => {
    const on = chip.getAttribute('aria-pressed') !== 'true';
    chips.forEach((other) => other.setAttribute('aria-pressed', 'false'));
    chip.setAttribute('aria-pressed', String(on));
    apply();
  });
}
input.addEventListener('input', apply);
empty.querySelector('.clear').addEventListener('click', () => {
  input.value = '';
  chips.forEach((chip) => chip.setAttribute('aria-pressed', 'false'));
  apply();
  input.focus();
});
tools.hidden = false;

for (const button of document.querySelectorAll('.copy-cmd')) {
  button.hidden = false;
  button.addEventListener('click', async () => {
    const code = button.parentElement.querySelector('code');
    try {
      await navigator.clipboard.writeText(code.textContent);
    } catch {
      const range = document.createRange();
      range.selectNodeContents(code);
      const selection = getSelection();
      selection.removeAllRanges();
      selection.addRange(range);
      document.execCommand('copy');
      selection.removeAllRanges();
    }
    button.dataset.copied = '';
    announce.textContent = 'Copied: ' + code.textContent;
    setTimeout(() => { delete button.dataset.copied; announce.textContent = ''; }, 1800);
  });
}
