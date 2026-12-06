(function(){
  var R = SIG.rows, st = document.getElementById('stats');
  st.innerHTML = SIG.J.map(function(j){ return '<div class="stat"><b>' + SIG.sum(j) + '</b><span>kelurahan ber-' + j + '</span></div>'; }).join('');
  function nm(c){ return R.filter(function(r){ return r.kelas.TOTAL === c; }).map(function(r){ return r.nama; }); }
  var top = R.slice().sort(function(a,b){ return b.TOTAL - a.TOTAL; }), t = top[0], l = top[top.length-1];
  var f = [
    ['Sebaran total relatif tinggi', nm('tinggi').join(', ') + ' berada pada kelas Tinggi untuk total fasilitas (' + SIG.rentang('TOTAL','tinggi') + ').'],
    ['Sebaran total relatif terbatas', nm('rendah').join(', ') + ' berada pada kelas Rendah untuk total fasilitas (' + SIG.rentang('TOTAL','rendah') + ').'],
    ['Rentang antar kecamatan', t.nama + ' memiliki total tertinggi (' + t.TOTAL + ') dan ' + l.nama + ' terendah (' + l.TOTAL + '). Angka ini adalah penjumlahan keempat jenjang.']
  ];
  document.getElementById('temuan').innerHTML = f.map(function(x){ return '<div class="card"><h3>' + x[0] + '</h3><p>' + x[1] + '</p></div>'; }).join('');
  // seni peta hero, digambar dari GeoJSON
  var ns = 'http://www.w3.org/2000/svg', lo = 1e9, hi = -1e9, la = 1e9, ha = -1e9;
  function walk(c, fn){ typeof c[0] === 'number' ? fn(c) : c.forEach(function(x){ walk(x, fn); }); }
  kecamatanGeo.features.forEach(function(ft){ walk(ft.geometry.coordinates, function(p){ lo = Math.min(lo,p[0]); hi = Math.max(hi,p[0]); la = Math.min(la,p[1]); ha = Math.max(ha,p[1]); }); });
  var k = Math.cos((la+ha)/2*Math.PI/180);
  function pt(p){ return ((p[0]-lo)*k).toFixed(5) + ' ' + (ha-p[1]).toFixed(5); }
  var svg = document.createElementNS(ns,'svg'); svg.setAttribute('viewBox', '-0.01 -0.01 ' + ((hi-lo)*k+0.02) + ' ' + (ha-la+0.02)); svg.setAttribute('aria-hidden','true');
  var cap = document.getElementById('cap');
  kecamatanGeo.features.forEach(function(ft){
    var g = ft.geometry, polys = g.type === 'Polygon' ? [g.coordinates] : g.coordinates, d = '';
    polys.forEach(function(pl){ pl.forEach(function(ring){ d += 'M' + ring.map(pt).join('L') + 'Z'; }); });
    var p = document.createElementNS(ns,'path'); p.setAttribute('d', d);
    var r = R.filter(function(x){ return x.key === SIG.norm(ft.properties.WADMKC); })[0];
    p.addEventListener('mouseenter', function(){ cap.textContent = r.nama + ': total ' + r.TOTAL; });
    p.addEventListener('mouseleave', function(){ cap.textContent = ''; });
    svg.appendChild(p);
  });
  document.getElementById('art').appendChild(svg);
  if (!matchMedia('(prefers-reduced-motion: reduce)').matches) svg.querySelectorAll('path').forEach(function(p,i){
    var n = p.getTotalLength(); p.style.strokeDasharray = n; p.style.strokeDashoffset = n;
    p.getBoundingClientRect(); p.style.transition = 'stroke-dashoffset 2.2s ease ' + (i*.08) + 's, fill .2s'; p.style.strokeDashoffset = 0;
  });
})();
