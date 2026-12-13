{
  const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;

  // The 20-second tour: five slides, four seconds each. It stops after one round.
  const tour = document.querySelector('.tour');
  const tabs = [...tour.querySelectorAll('.tabs button')];
  const slides = [...tour.querySelectorAll('.slide')];
  const play = tour.querySelector('.play');
  const see = tour.querySelector('.see');
  const targets = ['#saree3', '#ai', '#safety', '#fajr', '#career'];
  let at = 0;

  const show = (i) => {
    at = i;
    tour.dataset.on = i;
    tabs.forEach((b, n) => {
      b.toggleAttribute('aria-current', n === i);
      if (n === i) b.setAttribute('aria-current', 'true');
      b.classList.toggle('done', n < i);
    });
    slides.forEach((s, n) => {
      s.classList.toggle('on', n === i);
      s.inert = n !== i;
    });
    see.href = targets[i];
  };
  const run = (on) => {
    tour.classList.toggle('run', on);
    play.textContent = on ? play.dataset.pause : play.dataset.play;
  };
  tabs.forEach((b, i) => {
    b.addEventListener('click', () => { run(false); show(i); });
    b.addEventListener('animationend', () => (i < tabs.length - 1 ? show(i + 1) : run(false)));
  });
  play.addEventListener('click', () => {
    if (tour.classList.contains('run')) return run(false);
    show(at === tabs.length - 1 ? 0 : at);
    run(true);
  });
  new IntersectionObserver(([e]) => tour.classList.toggle('hold', !e.isIntersecting), { threshold: 0.3 }).observe(tour);
  show(0);
  run(!calm);

  // One order moves through the four screens while the diagram is on screen.
  const steps = [...document.querySelectorAll('.journey li')];
  let step = 0, timer;
  const mark = (i) => { step = i; steps.forEach((s, n) => s.classList.toggle('on', n === i)); };
  const tick = () => mark((step + 1) % steps.length);
  if (!calm) new IntersectionObserver(([e]) => {
    clearInterval(timer);
    if (e.isIntersecting) { mark(0); timer = setInterval(tick, 3400); }
  }, { threshold: 0.35 }).observe(document.querySelector('.journey ol'));

  // Keep the reader's place when switching language.
  const lang = document.querySelector('.lang');
  lang.addEventListener('click', () => {
    const here = [...document.querySelectorAll('section[id]')].filter((s) => s.getBoundingClientRect().top < innerHeight / 2).pop();
    if (here) lang.hash = here.id;
  });
}
