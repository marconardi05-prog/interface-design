/* Dati di esempio, condivisi dalle tre versioni della dashboard.
   Stesse vasche, stesse letture: cambia solo il design. */
window.CANTINA = {
  oggi: {
    giorno: 'mercoledì 7 ottobre 2026',
    ora: '06:40',
    vendemmia: 14,
    lettura: '06:31',
    letturista: 'Luca',
    date: ['24 set','25 set','26 set','27 set','28 set','29 set','30 set','1 ott','2 ott','3 ott','4 ott','5 ott','6 ott','7 ott']
  },
  secco: 995,
  soglie: {
    rosso: { min: 24, max: 28, allarme: 30 },
    bianco: { min: 14, max: 17, allarme: 19 }
  },
  /* d = densità del mosto in g/L, una lettura al mattino dal giorno 0 a oggi.
     tt = temperatura delle ultime 4 ore, una lettura all'ora (°C). */
  vasche: [
    { n: 1,  vitigno: 'Sangiovese',         tipo: 'rosso',  fila: 'A', hl: 120, d: [1094,1091,1083,1071,1059,1047,1035,1024,1014,1006], tt: [26.0,26.1,26.0,26.2,26.1] },
    { n: 2,  vitigno: 'Sangiovese',         tipo: 'rosso',  fila: 'A', hl: 120, d: [1096,1093,1086,1075,1063,1051,1040,1030,1021,1013], tt: [26.8,26.9,27.0,27.0,27.0] },
    { n: 3,  vitigno: 'Canaiolo',           tipo: 'rosso',  fila: 'A', hl: 80,  d: [1088,1086,1080,1070,1059,1048,1038], tt: [25.1,25.2,25.3,25.4,25.4] },
    { n: 4,  vitigno: 'Merlot',             tipo: 'rosso',  fila: 'A', hl: 100, d: [1098,1094,1085,1072,1058,1045,1033,1022,1012,1004,999,996,995], tt: [21.4,21.3,21.2,21.1,21.0] },
    { n: 5,  vitigno: 'Merlot',             tipo: 'rosso',  fila: 'A', hl: 100, d: [1097,1093,1084,1071,1058,1046,1034,1024,1015,1008,1003,999,997], tt: [22.6,22.5,22.5,22.4,22.4] },
    { n: 6,  vitigno: 'Trebbiano',          tipo: 'bianco', fila: 'B', hl: 60,  d: [1086,1085,1081,1075,1068,1061,1054,1047,1041], tt: [16.3,16.4,16.4,16.4,16.4] },
    { n: 7,  vitigno: 'Sangiovese',         tipo: 'rosso',  fila: 'B', hl: 120, d: [1095,1091,1080,1064,1044], tt: [28.4,29.1,29.9,30.5,31.2] },
    { n: 8,  vitigno: 'Cabernet Sauvignon', tipo: 'rosso',  fila: 'B', hl: 80,  d: [1099,1097,1090,1079], tt: [24.3,24.4,24.5,24.6,24.6] },
    { n: 9,  vitigno: 'Colorino',           tipo: 'rosso',  fila: 'B', hl: 50,  d: [1092,1089,1080,1068,1056,1045,1035,1027,1022,1020,1019], tt: [22.0,21.9,21.9,21.8,21.8] },
    { n: 10, vitigno: 'Malvasia bianca',    tipo: 'bianco', fila: 'B', hl: 40,  d: [1084,1083,1080], tt: [15.0,15.0,15.1,15.1,15.1] }
  ],
  lavori: [
    { ora: '07:00', cosa: 'Follature',              vasche: [3, 7, 8], nota: 'Cappello compatto, 3 minuti a vasca' },
    { ora: '07:30', cosa: 'Rimontaggi',             vasche: [1, 2],    nota: '10 minuti, all’aria' },
    { ora: '08:00', cosa: 'Rimontaggio all’aria',   vasche: [9],       nota: 'Fermentazione lenta: portala a 24 °C', avviso: true },
    { ora: '10:00', cosa: 'Svinatura',              vasche: [4],       nota: 'Secca a 995 · torchio prenotato' },
    { ora: '14:00', cosa: 'Campioni al laboratorio', vasche: [4, 5],   nota: 'Acidità volatile e malolattica' },
    { ora: '18:00', cosa: 'Follature',              vasche: [3, 7, 8], nota: 'Secondo giro' }
  ],
  attivita: [
    { quando: '15 min fa',   cosa: 'Temperatura elevata',   vasca: 7 },
    { quando: '1 ora fa',    cosa: 'Letture registrate',    chi: 'Luca' },
    { quando: 'ieri, 18:05', cosa: 'Follatura completata',  vasca: 3 },
    { quando: 'ieri, 17:40', cosa: 'Rimontaggio completato', vasca: 1 },
    { quando: 'ieri, 16:10', cosa: 'Analisi caricate',      vasca: 5 }
  ]
};

/* Stato di una vasca, derivato dai numeri: nessuna etichetta scritta a mano. */
window.CANTINA.stato = function (v) {
  const C = window.CANTINA, s = C.soglie[v.tipo];
  const t = v.tt[v.tt.length - 1], d = v.d[v.d.length - 1], g = v.d.length - 1;
  if (t > s.allarme) return 'caldo';
  if (d <= C.secco) return 'secca';
  if (d <= C.secco + 5) return 'quasi';
  if (g >= 5 && v.d[g - 2] - d <= 4) return 'lenta';
  return 'ok';
};
