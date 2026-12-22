// Демо-сайт. Скрипт нічого не надсилає і нічого не зберігає.
(function () {
  var kinds = {1:'центральний різець',2:'бічний різець',3:'ікло',4:'перший премоляр',5:'другий премоляр',6:'перший моляр',7:'другий моляр',8:'зуб мудрості'};
  var sides = {1:'вгорі праворуч',2:'вгорі ліворуч',3:'внизу ліворуч',4:'внизу праворуч'};
  function about(n) { return kinds[n % 10] + ', ' + sides[Math.floor(n / 10)]; }
  function valid(n) { return kinds[n % 10] && sides[Math.floor(n / 10)] && n > 10 && n < 49; }

  var teeth = document.querySelectorAll('.tooth');
  var pick = document.getElementById('pick');
  function choose(el) {
    var n = Number(el.getAttribute('data-n'));
    teeth.forEach(function (t) { t.classList.toggle('on', t === el); t.setAttribute('aria-pressed', t === el); });
    pick.querySelector('b').textContent = 'Зуб ' + n;
    pick.querySelector('span').textContent = about(n);
    var a = pick.querySelector('a');
    a.href = 'kontakty/#zub-' + n;
    a.textContent = 'Записатися';
  }
  teeth.forEach(function (t) {
    t.addEventListener('click', function () { choose(t); });
    t.addEventListener('keydown', function (e) {
      if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); choose(t); }
    });
  });

  var form = document.getElementById('booking');
  if (!form) return;
  var m = /^#zub-(\d\d)$/.exec(location.hash);
  if (m && valid(Number(m[1]))) {
    form.elements.note.value = 'Турбує зуб ' + m[1] + ' (' + about(Number(m[1])) + ').';
    form.scrollIntoView({block: 'center'});
  }
  function check(input, ok) {
    input.closest('.field').classList.toggle('bad', !ok);
    input.setAttribute('aria-invalid', String(!ok));
    return ok;
  }
  form.addEventListener('submit', function (e) {
    e.preventDefault();
    var name = form.elements.name, phone = form.elements.phone;
    var a = check(name, name.value.trim().length > 1);
    var b = check(phone, phone.value.replace(/\D/g, '').length >= 9);
    if (!a) { name.focus(); return; }
    if (!b) { phone.focus(); return; }
    form.reset();
    form.hidden = true;
    var done = document.getElementById('done');
    done.hidden = false;
    done.focus();
  });
  document.getElementById('again').addEventListener('click', function () {
    document.getElementById('done').hidden = true;
    form.hidden = false;
    form.elements.name.focus();
  });
})();
