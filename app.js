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
const finishes = {cobalt:'Cobalt. Black + metallic blue.',ruby:'Ruby. Black + metallic red.',emerald:'Emerald. Black + metallic green.',amethyst:'Amethyst. Black + metallic purple.',ember:'Ember. Black + metallic orange.',citrine:'Citrine. Black + metallic yellow.'};
for (const button of document.querySelectorAll('.swatches button')) button.addEventListener('click', () => {
  const theme = button.dataset.theme;
  document.documentElement.dataset.theme = theme;
  document.querySelectorAll('.swatches button').forEach(b => b.setAttribute('aria-pressed', String(b === button)));
  document.getElementById('app-preview').src = `assets/app-${theme}.png`;
  document.getElementById('finish-name').textContent = finishes[theme];
});
const prompt = 'Return the music as a simple list, one entry per line. Use full artist names.\nFor albums: Artist - Album\nFor songs: Artist - "Song"\nFor a song from a particular album: Artist - Album - "Song"\nNumbering, bullets and month or genre headings are fine. Put optional label/year after the album in parentheses; write Label: before a label. Keep extra commentary outside the list. No JSON or special Markdown is needed.';
document.getElementById('copy-prompt').addEventListener('click', async () => {
  const status = document.getElementById('copy-status');
  try { await navigator.clipboard.writeText(prompt); status.textContent = 'Copied. Add this after your next music question.'; }
  catch { status.textContent = prompt; }
});

const installations = {
  debian: ['sudo apt install ./playlist-forge_3.2.0-1_all.deb\nplaylist-forge', 'Download the .deb from the private release. Apt resolves the dependencies.'],
  fedora44: ['sudo dnf install ./playlist-forge-3.2.0-1.fc44.noarch.rpm\nplaylist-forge', 'Download the fc44 RPM for Fedora 44. DNF resolves the dependencies.'],
  fedora45: ['sudo dnf install ./playlist-forge-3.2.0-1.fc45.noarch.rpm\nplaylist-forge', 'Download the fc45 RPM for Fedora 45. DNF resolves the dependencies.']
};
for (const button of document.querySelectorAll('[data-install]')) button.addEventListener('click', () => {
  document.querySelectorAll('[data-install]').forEach(b => b.setAttribute('aria-pressed', String(b === button)));
  const [command, help] = installations[button.dataset.install];
  document.getElementById('install-command').textContent = command;
  document.getElementById('install-help').textContent = help;
});
