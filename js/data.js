// Configurazione del locale: qui si cambia tutto senza toccare la logica.

const LOCALE = {
  nome: 'Osteria Lume',
  citta: 'Bergamo',
  orari: 'da martedì a domenica 19:00–23:30, sabato e domenica anche a pranzo 12:00–14:30. Il lunedì siamo chiusi',
};

// Quanto "occupa" un tavolo una prenotazione (minuti)
const DURATA_MIN = 120;

// Orari prenotabili
const ORARI = ['19:00', '19:30', '20:00', '20:30', '21:00', '21:30', '22:00', '22:30'];

// Tavoli: x / y in percentuale dentro la piantina della zona.
// forma: 'tondo' | 'quadrato' | 'rettangolo' (solo grafica, non cambia la logica)
const TAVOLI = [
  // Sala interna
  { id: 'T1', zona: 'sala', posti: 2, forma: 'tondo',      x: 6,  y: 10 },
  { id: 'T2', zona: 'sala', posti: 2, forma: 'tondo',      x: 26, y: 10 },
  { id: 'T3', zona: 'sala', posti: 4, forma: 'rettangolo', x: 6,  y: 42 },
  { id: 'T4', zona: 'sala', posti: 4, forma: 'rettangolo', x: 32, y: 42 },
  { id: 'T5', zona: 'sala', posti: 4, forma: 'rettangolo', x: 6,  y: 74 },
  { id: 'T6', zona: 'sala', posti: 4, forma: 'rettangolo', x: 32, y: 74 },
  { id: 'T7', zona: 'sala', posti: 2, forma: 'quadrato',   x: 68, y: 46 },
  { id: 'T8', zona: 'sala', posti: 2, forma: 'quadrato',   x: 68, y: 74 },
  // All'aperto (fuori) — "dehors" è solo il nome tecnico interno
  { id: 'E1', zona: 'dehors', posti: 2, forma: 'tondo',      x: 8,  y: 26 },
  { id: 'E2', zona: 'dehors', posti: 2, forma: 'tondo',      x: 30, y: 26 },
  { id: 'E3', zona: 'dehors', posti: 4, forma: 'rettangolo', x: 8,  y: 62 },
  { id: 'E4', zona: 'dehors', posti: 4, forma: 'rettangolo', x: 34, y: 62 },
  { id: 'E5', zona: 'dehors', posti: 2, forma: 'tondo',      x: 70, y: 44 },
];

// Coppie di tavoli che il ristorante ACCETTA di unire.
// È questa la regola che permette all'AI di proporre l'unione in chiamata
// senza dover chiedere a qualcuno in tempo reale.
const UNIONI = [
  ['T3', 'T4'],
  ['T5', 'T6'],
  ['E3', 'E4'],
];

// Immagini realistiche della piantina (generate con Higgsfield) dentro la cartella img/.
// Se mancano, la piantina usa automaticamente la versione disegnata in CSS.
const IMMAGINI = {
  sala: 'img/sala.jpg',
  dehors: 'img/dehors.jpg',
  tondo: 'img/tavolo-tondo.png',
  quadrato: 'img/tavolo-quadrato.png',
  rettangolo: 'img/tavolo-rettangolo.png',
  sedia: 'img/sedia.png',
};
