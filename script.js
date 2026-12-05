document.querySelectorAll('[data-link]').forEach((link) => {
  link.addEventListener('click', (event) => {
    if (link.getAttribute('href') === '#') {
      event.preventDefault();
      alert('Please add your real ' + link.dataset.link + ' URL in index.html before publishing.');
    }
  });
});

