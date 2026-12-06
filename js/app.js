/* ============ BOOKING BAR ============ */
const $ = (s,r=document)=>r.querySelector(s);
const fields = [...document.querySelectorAll('.field')];
const order = ['cinema','movie','date','time'];
const state = {cinema:null, movie:null, date:null, time:null};
const placeholders = {cinema:'Select Cinema', movie:'Select Movie', date:'Select Date', time:'Select Time'};
const bookBtn = $('#bookBtn');

const days = Array.from({length:7},(_,i)=>{const d=new Date(BASE_DATE);d.setDate(d.getDate()+i);return d;});
const fmtDate = d => d.toLocaleDateString('en-GB',{weekday:'short',day:'numeric',month:'short'});
const isToday = d => d.getTime()===days[0].getTime();

function closeAll(){
  fields.forEach(f=>{f.classList.remove('open');$('.field-btn',f).setAttribute('aria-expanded','false');});
}
function openField(key){
  const f = fields.find(x=>x.dataset.key===key); const btn = $('.field-btn',f);
  if(btn.disabled) return;
  closeAll(); renderPanel(key); f.classList.add('open'); btn.setAttribute('aria-expanded','true');
  const si = $('input',f); if(si) si.focus({preventScroll:true});
}
fields.forEach(f=>{
  $('.field-btn',f).addEventListener('click',()=>{
    f.classList.contains('open') ? closeAll() : openField(f.dataset.key);
  });
});
document.addEventListener('click',e=>{
  if(!e.composedPath().some(el=>el.classList && el.classList.contains('field'))) closeAll();
});
document.addEventListener('keydown',e=>{ if(e.key==='Escape') closeAll(); });

function choose(key,value){
  state[key]=value;
  order.slice(order.indexOf(key)+1).forEach(k=>state[k]=null);   // reset langkah berikutnya
  updateUI();
  const next = order[order.indexOf(key)+1];
  if(next) openField(next); else closeAll();
}

function updateUI(){
  fields.forEach(f=>{
    const k=f.dataset.key, v=state[k], val=$('.val',f), btn=$('.field-btn',f);
    let text = placeholders[k];
    if(v){
      text = k==='cinema' ? v.name : k==='movie' ? v.title : k==='date' ? (isToday(v)?'Today, ':'')+fmtDate(v) : v;
    }
    val.textContent = text;
    val.className = 'val ' + (v ? 'filled' : 'empty');
    const i = order.indexOf(k);
    btn.disabled = i>0 && !state[order[i-1]];
    btn.setAttribute('aria-expanded', f.classList.contains('open'));
  });
  bookBtn.disabled = !order.every(k=>state[k]);
}

function renderPanel(key){
  const panel = $('.field[data-key="'+key+'"] .panel');
  panel.innerHTML='';
  if(key==='cinema'){
    panel.innerHTML = '<label class="search"><svg class="i" width="16" height="16"><use href="#i-search"/></svg><input type="text" placeholder="Cari bioskop…" aria-label="Cari bioskop"></label><div class="list"></div>';
    const list = $('.list',panel), input = $('input',panel);
    const draw = q => {
      list.innerHTML='';
      const res = CINEMAS.filter(c=>(c.name+c.area).toLowerCase().includes(q.toLowerCase()));
      if(!res.length){list.innerHTML='<div class="empty-msg">Bioskop tidak ditemukan</div>';return;}
      res.forEach(c=>{
        const b=document.createElement('button'); b.className='opt'+(state.cinema?.id===c.id?' sel':''); b.setAttribute('role','option');
        b.innerHTML='<span>'+c.name+'<small>'+c.area+'</small></span>';
        b.onclick=()=>choose('cinema',c); list.appendChild(b);
      });
    };
    input.addEventListener('input',()=>draw(input.value)); draw('');
  }
  if(key==='movie'){
    BOOKING_MOVIES.map(id=>MOVIES.find(m=>m.id===id)).forEach(m=>{
      const b=document.createElement('button'); b.className='opt'+(state.movie?.id===m.id?' sel':''); b.setAttribute('role','option');
      b.innerHTML='<span>'+m.title+'<small>Rating '+m.age+'</small></span><span class="tag">'+m.fmt+'</span>';
      b.onclick=()=>choose('movie',m); panel.appendChild(b);
    });
  }
  if(key==='date'){
    const g=document.createElement('div'); g.className='grid dates';
    days.forEach(d=>{
      const b=document.createElement('button'); b.className='cell'+(state.date&&state.date.getTime()===d.getTime()?' sel':'');
      b.innerHTML='<small>'+(isToday(d)?'Today':d.toLocaleDateString('en-GB',{weekday:'short'}))+'</small><b>'+d.getDate()+'</b><small>'+d.toLocaleDateString('en-GB',{month:'short'})+'</small>';
      b.onclick=()=>choose('date',d); g.appendChild(b);
    });
    panel.appendChild(g);
  }
  if(key==='time'){
    const g=document.createElement('div'); g.className='grid times';
    SHOWTIMES.forEach(t=>{
      const b=document.createElement('button'); b.className='cell'+(state.time===t?' sel':''); b.textContent=t;
      b.onclick=()=>choose('time',t); g.appendChild(b);
    });
    panel.appendChild(g);
  }
}

/* Book Now -> halaman pilih kursi (seats.html), sama seperti prototype Figma */
bookBtn.addEventListener('click',()=>{
  sessionStorage.setItem('cgvBooking',JSON.stringify({
    cinema:state.cinema.name, movie:state.movie.title+' ('+state.movie.fmt+')',
    date:(isToday(state.date)?'Today, ':'')+fmtDate(state.date), time:state.time}));
  location.href='seats.html';
});

/* Tombol "Book Tickets" di hero -> fokus ke bar */
$('#bookTickets').onclick=()=>{
  $('#booking').scrollIntoView({behavior:'smooth',block:'center'});
  setTimeout(()=>openField('cinema'),450);
};
updateUI();

/* ============ MOVIE SCROLLER (scroll kiri-kanan) ============ */
const sc = $('#scroller');
sc.innerHTML = MOVIES.map(m=>`
  <article class="card">
    <div class="poster" style="background:linear-gradient(135deg,${m.c[0]},${m.c[1]})">
      <span class="b1">${m.fmt}</span><span class="b2">${m.age}</span>
      <div class="play"><svg class="i"><use href="#i-play"/></svg></div>
    </div>
    <h3>${m.title}</h3><p>Genre · 2h 00m</p>
  </article>`).join('');
const step = () => (sc.querySelector('.card').offsetWidth + 28) * 2;
$('#prev').onclick=()=>sc.scrollBy({left:-step(),behavior:'smooth'});
$('#next').onclick=()=>sc.scrollBy({left: step(),behavior:'smooth'});
// drag dengan mouse
let down=false,sx=0,sl=0,moved=false;
sc.addEventListener('pointerdown',e=>{ if(e.pointerType!=='mouse')return; down=true;moved=false;sx=e.clientX;sl=sc.scrollLeft; });
window.addEventListener('pointermove',e=>{ if(!down)return; const dx=e.clientX-sx; if(Math.abs(dx)>4){moved=true;sc.classList.add('drag');} sc.scrollLeft=sl-dx; });
window.addEventListener('pointerup',()=>{ down=false; sc.classList.remove('drag'); });

/* ============ KONTEN PROMO ============ */
const promoHTML = (items)=>items.map(p=>`
  <a class="promo" href="#">
    <div class="art" style="background:linear-gradient(135deg,${p[3]},${p[4]})"><span class="t">${p[0]}</span><span>${p[1]}</span></div>
    <h3>${p[2]}</h3>
    <div class="more">View details <svg class="i" width="16" height="16"><use href="#i-arrow"/></svg></div>
  </a>`).join('');
$('#promos').innerHTML = promoHTML([
  ['MIDNIGHT SHOW','Midnight\nShow','Jangan Sampai Ketinggalan Midnight Show Avengers: Doomsday!','#E8301E','#4A0D10'],
  ['MEMBER DAY','Buy 1\nGet 1 Free','Monday Member Day di CGV dapat Buy 1 Get 1 Free Tiket Nonton!','#FF7A2E','#B81D17'],
  ['SENIN SERU','Rp25.000','Senin Seru di CGV! Tiket Nonton Jadi Cuma Rp25.000 (7 Desember 2026)','#D9481F','#2B0B0D']]);
$('#partners').innerHTML = promoHTML([
  ['ALLO BANK PAYLATER','Diskon 5%\nSetiap Hari','Promo Allo Bank PayLater di CGV: Diskon 5% Setiap Hari','#B81D17','#3A0F0F'],
  ['MYBCA QRIS','Cashback\n30%','Cashback 30% Tiket Nonton Film Pulang Kampung Pakai QRIS di myBCA','#FFA24D','#E8301E'],
  ['CHATIME','Chatime\nx CGV','Promo Chatime Khusus CGV Member :D','#E8301E','#7A0F12']]);
const tileHTML = items=>items.map(t=>`
  <a class="tile" href="#"><div class="mono">${t[1]}</div><div><b>${t[0]}</b><small>${t[2]||'Discover more'} <svg class="i" width="14" height="14"><use href="#i-arrow"/></svg></small></div></a>`).join('');
$('#fbTiles').innerHTML = tileHTML([['Popcorn','PC','View menu'],['Nachos & Snacks','NS','View menu'],['Beverages','BV','View menu'],['Combo Deals','CB','View menu'],['Ice Cream & Dessert','DS','View menu'],['Member Treats','MT','View menu']]);
$('#specialTiles').innerHTML = tileHTML([['4DX','4D'],['Gold Class','GC'],['Velvet Class','VC'],['Satin Class','SC'],['Starium','ST'],['Sky Screen','SK'],['Private Box','PB'],['Mini ScreenX','MX'],['CGV Arthouse','AH']]);

/* Menu mobile */
$('#burger').onclick=()=>$('#navLinks').classList.toggle('open');
