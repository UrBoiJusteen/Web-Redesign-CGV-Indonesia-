const b = JSON.parse(sessionStorage.getItem('cgvBooking')||'{}');
const sel = new Set(DEFAULT_SEATS);
const grid = document.getElementById('grid');
[...SEAT_ROWS].forEach(r=>{
  const row=document.createElement('div'); row.className='seat-row';
  row.innerHTML='<span class="rl">'+r+'</span>';
  for(let c=1;c<=SEAT_COLS;c++){
    if(c===6){const g=document.createElement('span');g.className='seat-gap';row.appendChild(g);}
    const id=r+c, s=document.createElement('button'); s.className='seat'; s.setAttribute('aria-label','Kursi '+id);
    if(TAKEN.includes(id)){s.classList.add('taken');s.disabled=true;}
    else s.onclick=()=>{sel.has(id)?sel.delete(id):sel.add(id);paint();};
    s.dataset.id=id; row.appendChild(s);
  }
  row.insertAdjacentHTML('beforeend','<span class="rl">'+r+'</span>'); grid.appendChild(row);
});
const rp = n => 'Rp'+n.toLocaleString('id-ID');
const list = () => [...sel].sort((a,z)=>a[0].localeCompare(z[0])||a.slice(1)-z.slice(1));
function paint(){
  grid.querySelectorAll('.seat').forEach(s=>s.classList.toggle('sel',sel.has(s.dataset.id)));
  const rows=[['Movie',b.movie||'Select Movie'],['Cinema',b.cinema||'Select Cinema'],['Date',b.date||'Select Date'],['Time',b.time||'Select Time'],
    ['Seats',list().join(', ')||'-'],['Tickets',sel.size+' × '+rp(TICKET_PRICE)]];
  document.getElementById('sum').innerHTML=rows.map(r=>'<div><dt>'+r[0]+'</dt><dd>'+r[1]+'</dd></div>').join('')+
    '<div class="total"><dt>Total</dt><dd>'+rp(sel.size*TICKET_PRICE)+'</dd></div>';
  document.getElementById('confirm').disabled=!sel.size;
}
document.getElementById('confirm').onclick=()=>{sessionStorage.setItem('cgvSeats',list().join(', '));location.href='confirmed.html';};
paint();
