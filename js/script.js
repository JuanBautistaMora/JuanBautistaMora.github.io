document.getElementById('year').textContent = new Date().getFullYear();

{
  // círculo de texto: gira solo y se acelera al hacer scroll
  const ring = document.querySelector('.spin svg');
  if (ring) {
    let a = 0, last = window.scrollY;
    (function frame() {
      const y = window.scrollY;
      a += 0.25 + (y - last) * 0.5;
      last = y;
      ring.style.transform = 'rotate(' + a + 'deg)';
      requestAnimationFrame(frame);
    })();
  }

  // títulos: las letras suben una por una cuando aparecen en pantalla
  const heads = document.querySelectorAll('.h, .talk h2');
  const io = new IntersectionObserver((entries) => {
    entries.forEach((e) => {
      if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); }
    });
  }, { threshold: 0.4 });
  heads.forEach((el) => {
    const text = el.textContent.trim();
    el.setAttribute('aria-label', text);
    el.textContent = '';
    let n = 0;
    text.split(' ').forEach((word, wi) => {
      if (wi) el.appendChild(document.createTextNode(' '));
      const w = document.createElement('span');
      w.className = 'w';
      w.setAttribute('aria-hidden', 'true');
      [...word].forEach((ch) => {
        const i = document.createElement('i');
        i.textContent = ch;
        i.style.setProperty('--i', n++);
        w.appendChild(i);
      });
      el.appendChild(w);
    });
    el.classList.add('rv');
    io.observe(el);
  });
}
