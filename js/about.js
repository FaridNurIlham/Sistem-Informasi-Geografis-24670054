document.querySelector('#kls tbody').innerHTML = konfigKelas.jenjang.map(function(j){
  return '<tr><td>' + (j === 'TOTAL' ? 'Total' : j) + '</td>' + ['rendah','sedang','tinggi'].map(function(c){ return '<td>' + SIG.chip(c) + ' ' + SIG.rentang(j,c) + '</td>'; }).join('') + '</tr>';
}).join('');