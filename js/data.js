/* ============ DATA CONTOH (ganti dengan data dari API) ============ */
const CINEMAS = [
  {id:'gi', name:'CGV Grand Indonesia', area:'Jakarta Pusat'},
  {id:'pp', name:'CGV Pacific Place',   area:'SCBD, Jakarta Selatan'},
  {id:'cp', name:'CGV Central Park',    area:'Jakarta Barat'},
  {id:'kc', name:'CGV Kuningan City',   area:'Jakarta Selatan'}
];
const MOVIES = [
  {id:'mdpl', title:'3726 MDPL',          fmt:'2D',   age:'13+', c:['#D9481F','#3A0F0F']},
  {id:'haj',  title:'Hajatan Setan',      fmt:'2D',   age:'17+', c:['#E8301E','#4A0D10']},
  {id:'yn',   title:'Your Name',          fmt:'2D',   age:'SU',  c:['#FF8A3D','#8F1D14']},
  {id:'bs',   title:'Baby Shark',         fmt:'2D',   age:'SU',  c:['#FFA24D','#E8301E']},
  {id:'inv',  title:'Invinity Vision',    fmt:'4DX',  age:'13+', c:['#B81D17','#2B0B0D']},
  {id:'avg',  title:'Avengers: Doomsday', fmt:'IMAX', age:'13+', c:['#FF7A2E','#7A0F12']},
  {id:'art',  title:'CGV Arthouse',       fmt:'2D',   age:'SU',  c:['#B81D17','#3A0F0F']},
  {id:'f8',   title:'Judul Film 8',       fmt:'2D',   age:'13+', c:['#FF8A3D','#8F1D14']},
  {id:'f9',   title:'Judul Film 9',       fmt:'4DX',  age:'17+', c:['#D9481F','#4A0D10']},
  {id:'f10',  title:'Judul Film 10',      fmt:'2D',   age:'SU',  c:['#E8301E','#2B0B0D']}
];
// Sama dengan Figma: 5 film pertama tayang di semua bioskop, jam tayang sama
const BOOKING_MOVIES = ['mdpl','haj','yn','inv','avg'];
const SHOWTIMES = ['10:30','13:00','15:45','18:30','21:15'];
const BASE_DATE = new Date(2026,11,6);   // 6 Des 2026 = "Today" di prototype Figma
const TICKET_PRICE = 50000;
const SEAT_ROWS = 'ABCDEFGH', SEAT_COLS = 10;
const TAKEN = ['B3','B4','C7','D5','D6','F2','F3','G8','H4','H5'];
const DEFAULT_SEATS = ['E5','E6'];
