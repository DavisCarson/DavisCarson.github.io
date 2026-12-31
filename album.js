(() => {
  const viewer = document.getElementById('album');
  if (!viewer || typeof viewer.showModal !== 'function') return;
  const shots = Array.from(document.querySelectorAll('.shot'));
  const large = document.getElementById('large-photo');
  let current = 0;
  function show(n) {
    current = (n + shots.length) % shots.length;
    const img = shots[current].querySelector('img');
    large.src = img.src;
    large.alt = img.alt;
    viewer.querySelector('figcaption').textContent = img.alt;
    viewer.querySelector('#counter').textContent = (current + 1) + ' / ' + shots.length;
  }
  shots.forEach((link, i) => link.addEventListener('click', event => {
    if (event.ctrlKey || event.metaKey || event.altKey || event.shiftKey) return;
    event.preventDefault();
    show(i);
    viewer.showModal();
  }));
  viewer.querySelector('#prev').onclick = () => show(current - 1);
  viewer.querySelector('#forward').onclick = () => show(current + 1);
  viewer.querySelector('#dismiss').onclick = () => viewer.close();
  viewer.addEventListener('keydown', event => {
    if (event.key === 'ArrowLeft') show(current - 1);
    if (event.key === 'ArrowRight') show(current + 1);
  });
  viewer.addEventListener('click', event => {
    if (event.target !== viewer) return;
    const r = viewer.getBoundingClientRect();
    if (event.clientX < r.left || event.clientX > r.right || event.clientY < r.top || event.clientY > r.bottom) viewer.close();
  });
})();
