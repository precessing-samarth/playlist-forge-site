'use strict';
const examples = {
  albums: ['Albums:\nNeurosis - Through Silver in Blood\nElder - Reflections of a Floating World\nCult of Luna - Somewhere Along the Highway', 'Each album → all available tracks, in album order.'],
  songs: ['Songs:\nNeurosis - "A Sun That Never Sets"\nElder - "Sanctuary"\nCult of Luna - "Dim"', 'Each named song → one matching track.'],
  mixed: ['Albums:\nElder - Reflections of a Floating World\n\nSongs:\nNeurosis - "A Sun That Never Sets"', 'Mix headings freely. Review the interpretation in the app.']
};
for (const button of document.querySelectorAll('[data-example]')) button.addEventListener('click', () => {
  document.querySelectorAll('[data-example]').forEach(b => b.setAttribute('aria-pressed', String(b === button)));
  document.getElementById('example').textContent = examples[button.dataset.example][0];
  document.getElementById('example-note').textContent = examples[button.dataset.example][1];
});
for (const button of document.querySelectorAll('.swatches button')) button.addEventListener('click', () => {
  const theme = button.dataset.theme;
  document.documentElement.dataset.theme = theme;
  document.querySelectorAll('.swatches button').forEach(b => b.setAttribute('aria-pressed', String(b === button)));
  document.getElementById('app-preview').src = `assets/app-${theme}.png`;
});
const prompt = 'Return the music as a simple list, one entry per line. Use full artist names.\nFor albums: Artist - Album\nFor songs: Artist - "Song"\nFor a song from a particular album: Artist - Album - "Song"\nNumbering, bullets and month or genre headings are fine. Put optional label/year after the album in parentheses; write Label: before a label. Keep extra commentary outside the list. No JSON or special Markdown is needed.';
document.getElementById('copy-prompt').addEventListener('click', async () => {
  const status = document.getElementById('copy-status');
  try { await navigator.clipboard.writeText(prompt); status.textContent = 'Copied. Add this after your next music question.'; }
  catch { status.textContent = prompt; }
});
