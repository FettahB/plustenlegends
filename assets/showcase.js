(() => {
  const closet = document.querySelector('.closet');
  const choices = [...closet.querySelectorAll('.racks button')];
  const model = closet.querySelector('.model');
  let current = choices.findIndex(button => button.getAttribute('aria-pressed') === 'true');
  function choose(index) {
    choices[current].setAttribute('aria-pressed','false');
    current = (index + choices.length) % choices.length;
    const button = choices[current];
    button.setAttribute('aria-pressed','true');
    model.style.backgroundPosition = button.style.backgroundPosition;
    closet.querySelector('.pick strong').textContent = button.title;
    closet.querySelector('.pick span').textContent = button.dataset.price;
  }
  choices.forEach((button,index) => {
    button.onclick = () => choose(index);
    button.onkeydown = event => {
      const step = {ArrowLeft:-1, ArrowRight:1, ArrowUp:-4, ArrowDown:4}[event.key];
      if (!step) return;
      event.preventDefault();
      choose(index + step);
      choices[current].focus();
    };
  });
  const [prev,next] = closet.querySelectorAll('.pick button');
  prev.onclick = () => choose(current - 1);
  next.onclick = () => choose(current + 1);
  let start;
  model.onpointerdown = e => {
    start = e.clientX;
    model.setPointerCapture(e.pointerId);
  };
  model.onpointercancel = () => {start = undefined;};
  model.onpointerup = e => {
    if (start !== undefined && Math.abs(e.clientX - start) > 40)
      choose(current + (e.clientX < start ? 1 : -1));
    start = undefined;
  };
  closet.hidden = false;
})();
