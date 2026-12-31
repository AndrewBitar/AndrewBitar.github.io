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

  // Message box: send without leaving the page
  var form = document.querySelector("[data-message-form]");
  if (form && window.fetch) {
    form.addEventListener("submit", function (e) {
      e.preventDefault();
      var button = form.querySelector("button");
      var status = form.querySelector(".message-status");
      button.disabled = true;
      status.textContent = "Sending...";
      fetch(form.action, { method: "POST", headers: { Accept: "application/json" }, body: new FormData(form) })
        .then(function (r) { return r.json(); })
        .then(function (data) {
          if (!data.success) throw new Error("not sent");
          form.reset();
          status.textContent = "Thanks! Your message was sent.";
        })
        .catch(function () { status.textContent = "Sorry, that did not send. Please try again in a minute."; })
        .then(function () { button.disabled = false; });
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
