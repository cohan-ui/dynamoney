// Dynamoney marketing home — apply overlay.
(function () {
  var overlay = document.getElementById('apply-overlay');
  var form = document.getElementById('apply-form');
  var done = document.getElementById('apply-done');

  function open() {
    form.reset();
    form.hidden = false;
    done.hidden = true;
    overlay.hidden = false;
  }
  function close() {
    overlay.hidden = true;
  }

  document.querySelectorAll('[data-apply]').forEach(function (btn) {
    btn.addEventListener('click', open);
  });
  document.getElementById('apply-close').addEventListener('click', close);
  document.getElementById('apply-done-close').addEventListener('click', close);
  overlay.addEventListener('click', function (e) {
    if (e.target === overlay) close();
  });
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' && !overlay.hidden) close();
  });

  form.addEventListener('submit', function (e) {
    e.preventDefault();
    form.hidden = true;
    done.hidden = false;
  });
})();
