// Bitar Production — small helpers: mobile menu + screenshot lightbox.
(function () {
  // Mobile menu
  var toggle = document.querySelector('.nav-toggle');
  var nav = document.getElementById('site-nav');
  if (toggle && nav) {
    toggle.addEventListener('click', function () {
      var open = nav.classList.toggle('is-open');
      toggle.setAttribute('aria-expanded', open ? 'true' : 'false');
    });
  }

  // Screenshot lightbox (links marked with data-lightbox)
  var links = Array.prototype.slice.call(document.querySelectorAll('a[data-lightbox]'));
  if (!links.length || typeof HTMLDialogElement !== 'function') return;

  var dialog = document.createElement('dialog');
  dialog.className = 'lightbox';
  dialog.innerHTML =
    '<img alt="">' +
    '<div class="lightbox-bar">' +
    '<span><button type="button" data-prev>&larr; Prev</button> <button type="button" data-next>Next &rarr;</button></span>' +
    '<button type="button" data-close>Close</button></div>';
  document.body.appendChild(dialog);
  var img = dialog.querySelector('img');
  var current = 0;

  function show(i) {
    current = (i + links.length) % links.length;
    img.src = links[current].href;
    img.alt = (links[current].querySelector('img') || {}).alt || '';
  }
  links.forEach(function (a, i) {
    a.addEventListener('click', function (e) {
      e.preventDefault();
      show(i);
      dialog.showModal();
    });
  });
  dialog.querySelector('[data-prev]').addEventListener('click', function () { show(current - 1); });
  dialog.querySelector('[data-next]').addEventListener('click', function () { show(current + 1); });
  dialog.querySelector('[data-close]').addEventListener('click', function () { dialog.close(); });
  dialog.addEventListener('click', function (e) { if (e.target === dialog) dialog.close(); });
  document.addEventListener('keydown', function (e) {
    if (!dialog.open) return;
    if (e.key === 'ArrowRight') show(current + 1);
    if (e.key === 'ArrowLeft') show(current - 1);
  });
})();
