(function () {
  var form = document.getElementById('sifaris');
  var chip = function (v) { return form.querySelector('input[name="svc"][value="' + v + '"]'); };
  var adds = document.querySelectorAll('[data-add]');
  var reduce = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;

  function sync() {
    adds.forEach(function (b) { b.setAttribute('aria-pressed', chip(b.dataset.add).checked); });
  }
  adds.forEach(function (b) {
    b.addEventListener('click', function () {
      var c = chip(b.dataset.add);
      c.checked = !c.checked;
      sync();
      var r = form.getBoundingClientRect();
      if (c.checked && (r.top < 0 || r.bottom > innerHeight)) form.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth', block: 'center' });
    });
  });
  form.addEventListener('change', sync);
  sync();

  form.addEventListener('submit', function (e) {
    e.preventDefault();
    var need = Array.prototype.map.call(form.querySelectorAll('input[name="svc"]:checked'), function (i) {
      return i.nextElementSibling.textContent.trim();
    });
    var place = form.querySelector('input[name="place"]:checked');
    var note = form.note.value.trim();
    var lines = ['Salam! afgreen.az saytından sifariş'];
    if (need.length) lines.push('Lazımdır: ' + need.join(', '));
    if (place) lines.push('Harada: ' + place.value);
    if (note) lines.push('Qeyd: ' + note);
    window.open('https://wa.me/994505376688?text=' + encodeURIComponent(lines.join('\n')), '_blank', 'noopener');
  });

  var y = document.getElementById('y');
  if (y) y.textContent = new Date().getFullYear();
})();
