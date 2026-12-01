/* Minimal lightbox for viewing full-resolution publication figures */
(function () {
  var dlg = document.getElementById('lightbox');
  if (!dlg || typeof dlg.showModal !== 'function') return;

  var img = dlg.querySelector('img');
  var cap = dlg.querySelector('.lightbox-caption');
  var closeBtn = dlg.querySelector('.lightbox-close');

  document.querySelectorAll('[data-full]').forEach(function (btn) {
    btn.addEventListener('click', function () {
      var thumb = btn.querySelector('img');
      img.src = btn.getAttribute('data-full');
      img.alt = thumb ? thumb.alt : '';
      cap.textContent = btn.getAttribute('data-caption') || '';
      dlg.showModal();
    });
  });

  closeBtn.addEventListener('click', function () {
    dlg.close();
  });

  dlg.addEventListener('click', function (e) {
    if (e.target === dlg) dlg.close();
  });

  dlg.addEventListener('close', function () {
    img.removeAttribute('src');
  });
})();
