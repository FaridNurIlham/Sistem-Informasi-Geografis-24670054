var SIG = (function(){
  var J = ['SD','SMP','SMA','SMK'], K = konfigKelas;
  function norm(s){ return String(s).toLowerCase().replace(/\s+/g,''); }
  function kelas(j, v){ var b = K.batas[j]; return v <= b.rendah[1] ? 'rendah' : v <= b.sedang[1] ? 'sedang' : 'tinggi'; }
  var rows = dataPendidikan.map(function(d){
    var r = {nama:d.kecamatan, key:norm(d.kecamatan)};
    J.forEach(function(j){ r[j] = d[j]; });
    r.TOTAL = J.reduce(function(a,j){ return a + d[j]; }, 0);
    r.kelas = {}; K.jenjang.forEach(function(j){ r.kelas[j] = kelas(j, r[j]); });
    ['rendah','sedang','tinggi'].forEach(function(c){ r['n_'+c] = J.filter(function(j){ return r.kelas[j] === c; }).length; });
    r.merah = J.filter(function(j){ return r.kelas[j] === 'rendah'; });
    return r;
  });
  function sum(j){ return rows.reduce(function(a,r){ return a + r[j]; }, 0); }
  function rentang(j, c){ var b = K.batas[j][c]; return b[0] + '–' + b[1]; }
  function chip(c){ return '<span class="chip chip-' + c + '"><i style="background:' + K.warna[c] + '"></i>' + K.nama[c] + '</span>'; }
  return {J:J, rows:rows, norm:norm, kelas:kelas, sum:sum, rentang:rentang, chip:chip};
})();
