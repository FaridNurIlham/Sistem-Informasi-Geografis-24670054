(function(){
  var K = konfigKelas, cur = 'SD', by = {}, lay = {}, nama = {SD:'SD',SMP:'SMP',SMA:'SMA',SMK:'SMK',TOTAL:'Total Fasilitas'};
  SIG.rows.forEach(function(r){ by[r.key] = r; });
  var map = L.map('map', {zoomSnap:.25});
  var bases = {
    carto: L.tileLayer('https://server.arcgisonline.com/ArcGIS/rest/services/World_Street_Map/MapServer/tile/{z}/{y}/{x}', {maxZoom:19, maxNativeZoom:19, attribution:'Tiles &copy; Esri, HERE, Garmin, OpenStreetMap contributors'}),
    esri: L.tileLayer('https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}', {maxZoom:18, attribution:'Tiles &copy; Esri, Maxar, Earthstar Geographics'})
  }, base = null;
  function setBase(k){
    if (base) map.removeLayer(base);
    base = bases[k] || null;
    document.getElementById('tilemsg').hidden = true;
    if (base){ base.addTo(map); base.bringToBack(); }
  }
  Object.keys(bases).forEach(function(k){ bases[k].on('tileerror', function(){ document.getElementById('tilemsg').hidden = false; }); });
  function rec(f){ return by[SIG.norm(f.properties.WADMKC)]; }
  function sty(f){ return {color:'#3a2540', weight:1, fillColor:K.warna[rec(f).kelas[cur]], fillOpacity:.8}; }
  function pop(r){
    var h = '<div class="pop"><h4>' + r.nama + '</h4><table>';
    SIG.J.forEach(function(j){ h += '<tr><th>' + j + '</th><td>' + r[j] + ' kelurahan</td><td>' + SIG.chip(r.kelas[j]) + '</td></tr>'; });
    return h + '<tr><th>Total</th><td>' + r.TOTAL + '</td><td>' + SIG.chip(r.kelas.TOTAL) + '</td></tr></table></div>';
  }
  var gl = L.geoJSON(kecamatanGeo, {style:sty, onEachFeature:function(f,l){
    var r = rec(f); lay[r.key] = l;
    l.on({mouseover:function(){ l.setStyle({weight:3, color:'#c9a45c'}); l.bringToFront(); }, mouseout:function(){ gl.resetStyle(l); }});
    l.bindPopup(function(){ return pop(r); });
    l.bindTooltip(r.nama, {permanent:true, direction:'center', className:'lbl'});
  }}).addTo(map);
  var bounds = gl.getBounds(); map.fitBounds(bounds);
  var lg = L.control({position:'bottomright'});
  lg.onAdd = function(){ this.d = L.DomUtil.create('div','legend'); return this.d; };
  lg.addTo(map);
  function legend(){
    var rows = ['tinggi','sedang','rendah'].map(function(c){
      var n = SIG.rows.filter(function(r){ return r.kelas[cur] === c; }).length;
      return '<div><i style="background:' + K.warna[c] + '"></i><span>' + K.nama[c] + ' (' + SIG.rentang(cur,c) + '), ' + n + ' kecamatan</span></div>';
    }).join('');
    lg.d.innerHTML = '<b>Jumlah kelurahan yang memiliki fasilitas</b><span>Layer: ' + nama[cur] + '</span>' + rows +
      '<small>Merah berarti jumlah relatif sedikit dibanding kecamatan lain.' + (cur === 'TOTAL' ? ' Total adalah penjumlahan keempat jenjang.' : '') + '</small>';
  }
  function setLayer(j){
    cur = j; gl.setStyle(sty); legend();
    document.querySelectorAll('#seg button').forEach(function(b){ b.setAttribute('aria-pressed', b.dataset.j === j); });
  }
  var cp = L.control({position:'topright'});
  cp.onAdd = function(){
    var d = L.DomUtil.create('div','compass');
    d.setAttribute('role','img'); d.setAttribute('aria-label','Mata angin: utara di atas');
    d.innerHTML = '<svg viewBox="-60 -60 120 120" width="104" height="104" aria-hidden="true">' +
      '<circle r="52" class="cp-bg"/><circle r="40" class="cp-ring"/>' +
      '<path d="M0-38L7 0H-7Z" class="cp-n"/><path d="M0 38L7 0H-7Z" class="cp-s"/>' +
      '<path d="M38 0L0-7V7Z" class="cp-m"/><path d="M-38 0L0-7V7Z" class="cp-m"/>' +
      '<circle r="3" class="cp-dot"/>' +
      '<text y="-43" class="cp-t cp-tn">U</text><text y="50" class="cp-t">S</text>' +
      '<text x="46" y="4" class="cp-t">T</text><text x="-46" y="4" class="cp-t">B</text></svg>';
    L.DomEvent.disableClickPropagation(d); return d; };
  cp.addTo(map);
  var rs = L.control({position:'topleft'});
  rs.onAdd = function(){ var a = L.DomUtil.create('a','rb leaflet-bar'); a.href = '#'; a.title = 'Reset zoom ke seluruh Kota Semarang'; a.setAttribute('aria-label','Reset zoom'); a.innerHTML = '&#8962;';
    L.DomEvent.on(a,'click',function(e){ L.DomEvent.preventDefault(e); map.closePopup(); map.fitBounds(bounds); }); return a; };
  rs.addTo(map);
  document.getElementById('seg').innerHTML = K.jenjang.map(function(j){ return '<button type="button" data-j="' + j + '" aria-pressed="false">' + nama[j] + '</button>'; }).join('');
  document.getElementById('seg').addEventListener('click', function(e){ if (e.target.dataset.j) setLayer(e.target.dataset.j); });
  var sel = document.getElementById('kec');
  sel.innerHTML = '<option value="">Pilih kecamatan</option>' + SIG.rows.slice().sort(function(a,b){ return a.nama.localeCompare(b.nama); }).map(function(r){ return '<option value="' + r.key + '">' + r.nama + '</option>'; }).join('');
  function fokus(k){ var l = lay[k]; if (!l) return; map.fitBounds(l.getBounds(), {maxZoom:13}); l.openPopup(l.getBounds().getCenter()); sel.value = k; }
  sel.addEventListener('change', function(){ if (sel.value) fokus(sel.value); else map.fitBounds(bounds); });
  var bm = document.getElementById('basemap');
  bm.addEventListener('change', function(){ setBase(bm.value); });
  setBase(bm.value);
  setLayer('SD');
  var m = location.hash.match(/kec=([a-z]+)/); if (m) setTimeout(function(){ fokus(m[1]); }, 50);
})();
