(function(){
  var R = SIG.rows, K = konfigKelas;
  function link(r){ return '<a class="lnk" href="peta.html#kec=' + r.key + '">Lihat di peta</a>'; }
  function det(r, c){ return SIG.J.filter(function(j){ return r.kelas[j] === c; }).map(function(j){ return SIG.chip(c).replace(K.nama[c], j + ' (' + r[j] + ')'); }).join(''); }
  var fp = R.filter(function(r){ return r.merah.length; }).sort(function(a,b){ return b.merah.length - a.merah.length || a.TOTAL - b.TOTAL || a.nama.localeCompare(b.nama); });
  document.getElementById('fp').innerHTML = fp.map(function(r){
    return '<div class="card"><h3>' + r.nama + '</h3><p>' + r.merah.length + ' jenjang berstatus Rendah. Total ' + r.TOTAL + '.</p>' + det(r,'rendah') + '<br>' + link(r) + '</div>';
  }).join('');
  var rl = R.filter(function(r){ return !r.merah.length && r.n_tinggi >= K.minHijauRelatifLengkap; }).sort(function(a,b){ return b.n_tinggi - a.n_tinggi || b.TOTAL - a.TOTAL || a.nama.localeCompare(b.nama); });
  document.getElementById('rl').innerHTML = rl.map(function(r){
    return '<div class="card"><h3>' + r.nama + '</h3><p>' + r.n_tinggi + ' jenjang berstatus Tinggi, tanpa jenjang Rendah. Total ' + r.TOTAL + '.</p>' + det(r,'tinggi') + '<br>' + link(r) + '</div>';
  }).join('');
  var cols = {n_tinggi:'Hijau', n_sedang:'Kuning', n_rendah:'Merah', TOTAL:'Total'}, key = 'TOTAL', asc = false;
  function table(){
    var rows = R.slice().sort(function(a,b){ var d = asc ? a[key]-b[key] : b[key]-a[key]; return d || b.TOTAL - a.TOTAL || a.nama.localeCompare(b.nama); });
    var h = '<table><thead><tr><th>Peringkat</th><th>Kecamatan</th>' + Object.keys(cols).map(function(k){
      return '<th class="n" aria-sort="' + (k === key ? (asc ? 'ascending' : 'descending') : 'none') + '"><button type="button" data-k="' + k + '">' + cols[k] + (k === key ? (asc ? ' ▲' : ' ▼') : '') + '</button></th>'; }).join('') + '<th>SD SMP SMA SMK</th><th>Peta</th></tr></thead><tbody>';
    rows.forEach(function(r,i){
      h += '<tr><td>' + (i+1) + '</td><td>' + r.nama + '</td><td class="n">' + r.n_tinggi + '</td><td class="n">' + r.n_sedang + '</td><td class="n">' + r.n_rendah + '</td><td class="n">' + r.TOTAL + '</td><td class="dots">' +
        SIG.J.map(function(j){ return '<i style="background:' + K.warna[r.kelas[j]] + '" title="' + j + ': ' + K.nama[r.kelas[j]] + '"></i>'; }).join('') + '</td><td>' + link(r).replace(' class="lnk"','') + '</td></tr>';
    });
    document.getElementById('tbl').innerHTML = h + '</tbody></table>';
  }
  document.getElementById('tbl').addEventListener('click', function(e){ var k = e.target.dataset.k; if (k){ asc = k === key ? !asc : false; key = k; table(); } });
  table();
})();
