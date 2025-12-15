const buttons = document.querySelectorAll('.filters button');
const cards = document.querySelectorAll('.card');
const lightbox = document.getElementById('lightbox');
const lightboxImg = document.getElementById('lightbox-img');

/* FILTERING */
buttons.forEach(btn => {
  btn.addEventListener('click', () => {
    buttons.forEach(b => b.classList.remove('active'));
    btn.classList.add('active');

    const filter = btn.dataset.filter;
    cards.forEach(card => {
      card.style.display =
        filter === 'all' || card.classList.contains(filter)
          ? 'block'
          : 'none';
    });
  });
});

/* LIGHTBOX */
cards.forEach(card => {
  card.addEventListener('click', () => {
    lightbox.style.display = 'flex';
    lightboxImg.src = card.querySelector('img').src;
  });
});

lightbox.addEventListener('click', () => {
  lightbox.style.display = 'none';
});
