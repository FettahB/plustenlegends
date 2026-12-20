const dialog = document.querySelector('dialog');
const links = Array.from(document.querySelectorAll('.strip a'));
const picture = dialog.querySelector('img');
const [previous, next, closeButton] = dialog.querySelectorAll('button');
let index = 0;
function display(i) {
  index = (i + links.length) % links.length;
  const slide = links[index];
  picture.src = slide.href;
  picture.alt = slide.querySelector('img').alt;
  dialog.querySelector('span').textContent = slide.dataset.title;
}
if (typeof dialog.showModal === 'function') {
  links.forEach((slide,i) => slide.addEventListener('click', e => {
    if (e.ctrlKey || e.metaKey || e.shiftKey || e.altKey) return;
    e.preventDefault();
    display(i);
    dialog.showModal();
    closeButton.focus();
  }));
  previous.onclick = () => display(index - 1);
  next.onclick = () => display(index + 1);
  closeButton.onclick = () => dialog.close();
  dialog.onclick = e => { if (e.target === dialog) dialog.close(); };
  dialog.onkeydown = e => {
    if (e.key === 'ArrowLeft') display(index - 1);
    if (e.key === 'ArrowRight') display(index + 1);
  };
  let start;
  picture.onpointerdown = e => { start = e.clientX; };
  picture.onpointerup = e => {
    const distance = e.clientX - start;
    if (Math.abs(distance) > 50) display(index + (distance > 0 ? -1 : 1));
  };
}
