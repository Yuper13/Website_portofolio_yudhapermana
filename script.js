document.addEventListener('DOMContentLoaded', () => {

  // Skill Card Tilt
  document.querySelectorAll('.skill-card').forEach(card => {
    card.addEventListener('mousemove', e => {
      const r = card.getBoundingClientRect();
      const x = e.clientX - r.left;
      const y = e.clientY - r.top;

      card.style.transform =
        `rotateX(${(y / r.height - 0.5) * 10}deg)
         rotateY(${(x / r.width - 0.5) * -10}deg)`;
    });

    card.addEventListener('mouseleave', () => {
      card.style.transform = 'rotateX(0) rotateY(0)';
    });
  });

  // Project Card Tilt
  document.querySelectorAll('.project-card').forEach(card => {
    card.addEventListener('mousemove', e => {
      const r = card.getBoundingClientRect();
      const x = e.clientX - r.left;
      const y = e.clientY - r.top;

      card.style.transform =
        `perspective(800px)
         rotateX(${(y / r.height - 0.5) * 8}deg)
         rotateY(${(x / r.width - 0.5) * -8}deg) scale(1.05)`;
    });

    card.addEventListener('mouseleave', () => {
      card.style.transform =
        'perspective(800px) rotateX(0) rotateY(0) scale(1)';
    });
  });

});
