(function(){
  var h = document.querySelector('.site-header');
  function s(){ h.classList.toggle('scrolled', window.scrollY > 10); }
  window.addEventListener('scroll', s); s();
  document.querySelector('.burger').addEventListener('click', function(){
    var o = h.classList.toggle('open'); this.setAttribute('aria-expanded', o);
  });
  document.querySelectorAll('#catatan').forEach(function(el){
    el.innerHTML = '<strong>Catatan keterbatasan</strong><ol>' + catatanKeterbatasan.map(function(t){ return '<li>' + t + '</li>'; }).join('') + '</ol>';
  });
})();
