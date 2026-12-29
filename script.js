const calm = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

if (!calm) {
  // 3D tilt on the ID card
  const card = document.querySelector('.id-card');
  card.addEventListener('animationend', () => card.style.animation = 'none');
  card.addEventListener('mousemove', (e) => {
    const box = card.getBoundingClientRect();
    const x = (e.clientX - box.left) / box.width - 0.5;
    const y = (e.clientY - box.top) / box.height - 0.5;
    card.style.transform = `perspective(800px) rotateY(${x * 14}deg) rotateX(${-y * 14}deg)`;
  });
  card.addEventListener('mouseleave', () => card.style.transform = '');

  // Fade in sections while scrolling
  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('show');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.15 });

  document.querySelectorAll('section').forEach((section) => {
    section.classList.add('hidden');
    observer.observe(section);
  });
}
