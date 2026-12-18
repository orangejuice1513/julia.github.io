// Start at different points in the fall so the grove is in motion on arrival.
const grove = document.querySelector('.cherry-petals');
const count = Math.min(42, Math.ceil(window.innerWidth / 32));
for (let i = 0; i < count; i++) {
  const leaf = document.createElement('i');
  leaf.style.left = (i + Math.random()) * 100 / count + '%';
  leaf.style.setProperty('--size', 4 + Math.floor(Math.random() * 6) + 'px');
  leaf.style.setProperty('--fall', 10 + Math.random() * 10 + 's');
  leaf.style.setProperty('--sway', 3 + Math.random() * 4 + 's');
  leaf.style.setProperty('--start', -Math.random() * 20 + 's');
  grove.appendChild(leaf);
}
