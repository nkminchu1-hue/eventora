// ===== DATA =====
const CITIES = ['Sirsi','Bangalore','Hubli','Mumbai','Delhi','Dharwad','Mangalore','Mysore','Pune','Hyderabad','Chennai','Kolkata'];

const VENUES = {
  'Sirsi':['Siddhivinayak Kalyana Mantap','Green Valley Resort','Sirsi Town Hall','Nature Paradise Grounds','Shivarama Karanth Grounds'],
  'Bangalore':['Palace Grounds','KTPO Convention Centre','The Lalit Ashok','Sheraton Grand','MLR Convention Centre'],
  'Hubli':['Shri Siddaroodha Mutt Hall','Hotel Naveen','Hubli Gymkhana','Lalji Mehrotra Hall','Hotel Nisarga'],
  'Mumbai':['Taj Lands End','Jio World Centre','NSCI Dome','Grand Hyatt','Bandra Kurla BKC Grounds'],
  'Delhi':['Pragati Maidan','India Habitat Centre','JN Stadium','The Imperial Banquet Hall','Siri Fort Auditorium'],
  'Dharwad':['Dharwad Club House','Nrupatunga Kalyana Mantap','BIET Convention Hall','KCD Lawn','Renuka Palace'],
  'Mangalore':['NITK Convention','Hotel Ocean Pearl','Goldfinch Hotel','Mangala Stadium','Taj Bolar Maidan'],
  'Mysore':['Mysore Palace Grounds','Hotel Royal Orchid','Lalitha Mahal','CFTRI Auditorium','Hotel Regaalis'],
  'Pune':['Baner Gymkhana','Hotel Hyatt Regency','Aga Khan Palace Grounds','MICC Pune','Mahratta CC'],
  'Hyderabad':['Hitex Exhibition Centre','Hotel Taj Krishna','Novotel HICC','Shilpa Kala Vedika','GMR Arena'],
  'Chennai':['Chennai Trade Centre','Hotel Taj Coromandel','ITC Grand Chola','Island Grounds','Nehru Indoor Stadium'],
  'Kolkata':['BISWA BANGLA Convention','ITC Royal Bengal','Taj Bengal','Science City Grounds','Milan Mela Complex']
};

const VENUE_ICONS = {'Indoor':'🏛️','Outdoor':'🌿','Banquet':'🍽️','Convention':'🎪','Auditorium':'🎭','Resort':'🏖️','Stadium':'🏟️','Hall':'🏢'};
function getVenueIcon(name){
  const n=name.toLowerCase();
  if(n.includes('palace')||n.includes('mantap')||n.includes('maidan'))return'🏛️';
  if(n.includes('resort')||n.includes('garden')||n.includes('nature'))return'🌿';
  if(n.includes('stadium')||n.includes('grounds')||n.includes('arena'))return'🏟️';
  if(n.includes('hotel')||n.includes('taj')||n.includes('hyatt')||n.includes('itc'))return'🏨';
  if(n.includes('convention')||n.includes('centre')||n.includes('hitex'))return'🎪';
  if(n.includes('auditorium')||n.includes('hall'))return'🎭';
  return'🏢';
}
function getVenueType(name){
  const n=name.toLowerCase();
  if(n.includes('stadium')||n.includes('grounds')||n.includes('maidan')||n.includes('arena'))return'Outdoor';
  if(n.includes('hotel')||n.includes('resort'))return'Banquet';
  if(n.includes('convention')||n.includes('hitex'))return'Convention';
  if(n.includes('auditorium'))return'Auditorium';
  return'Indoor';
}
function getVenueCapacity(name){
  const n=name.toLowerCase();
  if(n.includes('stadium')||n.includes('grounds')||n.includes('hitex')||n.includes('pragati'))return'5000-10000';
  if(n.includes('convention')||n.includes('jio')||n.includes('biswa'))return'2000-5000';
  if(n.includes('hotel')||n.includes('taj')||n.includes('hyatt'))return'200-800';
  return'300-1500';
}
function getVenuePrice(name){
  const n=name.toLowerCase();
  if(n.includes('stadium')||n.includes('hitex')||n.includes('jio'))return'₹3,00,000';
  if(n.includes('taj')||n.includes('hyatt')||n.includes('imperial'))return'₹2,50,000';
  if(n.includes('palace')||n.includes('grounds')||n.includes('biswa'))return'₹4,00,000';
  if(n.includes('convention')||n.includes('centre'))return'₹1,50,000';
  return'₹80,000';
}

// BOOKED DATES (simulate some unavailable)
const BOOKED_DATES_BY_CITY = {
  'Sirsi':['2026-05-10','2026-05-15','2026-05-20'],
  'Bangalore':['2026-05-12','2026-05-18','2026-05-25'],
  'Delhi':['2026-05-08','2026-05-16','2026-05-22'],
};
function isBooked(city, dateStr){
  const list = BOOKED_DATES_BY_CITY[city]||[];
  return list.includes(dateStr);
}

// ===== STATE =====
let state = {
  tab:'events', type:'', emoji:'',
  step:1,
  city:'', date:'', venue:'',
  name:'', email:'', phone:'', guests:'',
  food:'Vegetarian', specialNote:'',
  payOption:'full', payMethod:'UPI',
  bookingId:'', amountPaid:0,
  calYear:2026, calMonth:4
};

// ===== HELPERS =====
function showToast(msg){
  const t=document.getElementById('toast');
  t.textContent=msg; t.classList.add('show');
  setTimeout(()=>t.classList.remove('show'),2500);
}

function getBookingShareText(booking){
  const date = booking.date ? new Date(booking.date+'T00:00:00').toLocaleDateString('en-IN',{day:'numeric',month:'long',year:'numeric'}) : '—';
  return `Eventora Booking\n${booking.emoji || '🎟️'} ${booking.type}\nBooking ID: ${booking.id}\nDate: ${date}\nVenue: ${booking.venue}\nCity: ${booking.city}\nGuests: ${booking.guests || 1}\nAmount Paid: ₹${(booking.amount||booking.amountPaid||0).toLocaleString('en-IN')}\nStatus: ${booking.status}`;
}

function createBookingPdfBlob(booking){
  const { jsPDF } = window.jspdf || {};
  if (!jsPDF) return null;
  const doc = new jsPDF({ unit:'pt', format:'a4' });
  const lineHeight = 18;
  let y = 40;
  const date = booking.date ? new Date(booking.date+'T00:00:00').toLocaleDateString('en-IN',{day:'numeric',month:'long',year:'numeric'}) : '—';
  doc.setFontSize(20);
  doc.text('Eventora Booking Confirmation', 40, y);
  y += 30;
  doc.setDrawColor(75,45,143);
  doc.setLineWidth(1);
  doc.line(40, y, 555, y);
  y += 30;
  doc.setFontSize(12);
  const rows = [
    ['Booking ID', booking.id],
    ['Name', booking.name],
    ['Type', booking.type],
    ['Category', booking.tab === 'seminars' ? 'Seminar' : 'Event'],
    ['City', booking.city],
    ['Date', date],
    ['Venue', booking.venue],
    ['Guests', booking.guests || 1],
    ['Payment', booking.payOption==='advance'?'Advance 30%':'Full Payment'],
    ['Amount Paid', `₹${(booking.amount||booking.amountPaid||0).toLocaleString('en-IN')}`],
    ['Status', booking.status]
  ];
  rows.forEach(([label,value])=>{
    doc.setFont(undefined,'bold');
    doc.text(`${label}:`, 40, y);
    doc.setFont(undefined,'normal');
    doc.text(String(value || '—'), 170, y);
    y += lineHeight;
  });
  y += 10;
  doc.setFontSize(10);
  doc.setTextColor('#7a6fa0');
  doc.text('Thank you for booking with Eventora. Please present this ticket at the event.', 40, y);
  return doc.output('blob');
}

function downloadBookingPdf(id){
  const bookingData = state;
  const blob = createBookingPdfBlob(bookingData);
  if (!blob) { showToast('PDF generation unavailable'); return; }
  const link = document.createElement('a');
  link.href = URL.createObjectURL(blob);
  link.download = `Eventora_${bookingData.id || 'booking'}.pdf`;
  document.body.appendChild(link);
  link.click();
  link.remove();
  URL.revokeObjectURL(link.href);
}

async function shareBookingWhatsapp(id){
  const bookingData = state;
  if (!bookingData) return;
  const text = getBookingShareText(bookingData);
  const url = `https://wa.me/?text=${encodeURIComponent(text)}`;
  if (navigator.share) {
    const blob = createBookingPdfBlob(bookingData);
    const files = blob ? [new File([blob], `Eventora_${bookingData.id}.pdf`, { type: 'application/pdf' })] : [];
    try {
      if (navigator.canShare && files.length && navigator.canShare({ files })) {
        await navigator.share({ title: 'Eventora Booking', text, files });
        return;
      }
    } catch (e) {
      console.warn('Native share failed', e);
    }
  }
  window.open(url, '_blank');
}

function switchTab(tab){
  state.tab=tab;
  document.getElementById('tabE').classList.toggle('active',tab==='events');
  document.getElementById('tabS').classList.toggle('active',tab==='seminars');
  document.getElementById('secEvents').style.display=tab==='events'?'':'none';
  document.getElementById('secSeminars').style.display=tab==='seminars'?'':'none';
}

// ===== START FLOW =====
function startFlow(tab, type, emoji){
  state.type=type; state.emoji=emoji; state.tab=tab; state.step=1;
  state.city=''; state.date=''; state.venue='';
  const today=new Date();
  state.calYear=today.getFullYear(); state.calMonth=today.getMonth();
  renderStepShell();
}

// ===== RENDER SHELL (wraps all 6 steps) =====
function renderStepShell(){
  const wrap=document.getElementById('mainWrap');
  wrap.innerHTML=`
    <div class="step-shell">
      <!-- TOP BAR -->
      <div class="step-topbar">
        <button class="step-back-btn" onclick="stepBack()">←</button>
        <div class="step-title-row">
          <span class="emoji">${state.emoji}</span>
          <h1>${state.type}</h1>
        </div>
        <div class="step-badge">Step ${state.step} / 6</div>
      </div>
      <!-- PROGRESS -->
      <div class="progress-bar" id="progressBar"></div>
      <!-- CONTENT -->
      <div class="step-card" id="stepContent"></div>
    </div>
    <!-- STICKY BTN -->
    <div class="sticky-btn-wrap" id="stickyBtnWrap">
      <button class="sticky-btn" id="stickyBtn" onclick="stepNext()">Next</button>
    </div>
  `;
  document.getElementById('bottomNav').style.display='none';
  renderProgress();
  renderStepContent();
}

function renderProgress(){
  const labels=['Location','Date','Venue','Information','Payment','Confirmed'];
  const bar=document.getElementById('progressBar');
  bar.innerHTML=labels.map((lbl,i)=>{
    const n=i+1;
    let cls='pb-item';
    if(n<state.step) cls+=' done';
    else if(n===state.step) cls+=' active';
    const inner = n<state.step ? '✓' : n;
    return `<div class="${cls}"><div class="pb-dot">${inner}</div><div class="pb-lbl">${lbl}</div></div>`;
  }).join('');
}

// ===== STEP CONTENT =====
function renderStepContent(){
  const el=document.getElementById('stepContent');
  const btn=document.getElementById('stickyBtn');
  const bWrap=document.getElementById('stickyBtnWrap');
  bWrap.style.display='block';

  if(state.step===1) renderStep1(el,btn);
  else if(state.step===2) renderStep2(el,btn);
  else if(state.step===3) renderStep3(el,btn);
  else if(state.step===4) renderStep4(el,btn);
  else if(state.step===5) renderStep5(el,btn);
  else if(state.step===6) renderStep6(el,btn,bWrap);
}

// ===== STEP 1: LOCATION =====
function renderStep1(el,btn){
  btn.textContent='Select a city first';
  btn.disabled=!state.city;
  if(state.city) btn.textContent=`Continue to Date →`;

  el.innerHTML=`
    <div class="step-section-title">
      <div class="sst-icon">📍</div>
      <div class="sst-text">Where is your event?</div>
    </div>
    <button class="gps-btn" onclick="useGPS()">
      <div class="gps-icon">🎯</div>
      <div class="gps-texts">
        <div class="t1">Use my current location</div>
        <div class="t2">Auto-detect city via GPS</div>
      </div>
      <div class="gps-arrow">›</div>
    </button>
    <div class="city-section-lbl">Select your city</div>
    <div class="city-chips" id="cityChips">
      ${CITIES.map(c=>`<div class="city-chip${state.city===c?' selected':''}" onclick="selectCity('${c}')">${c}</div>`).join('')}
    </div>
    <div class="city-search">
      <span style="font-size:16px;color:#b0a8cc">🔍</span>
      <input type="text" placeholder="Or type city name..." id="cityInput" oninput="filterCities(this.value)" value=""/>
    </div>
  `;
}

function useGPS(){
  if(navigator.geolocation){
    showToast('Detecting location...');
    navigator.geolocation.getCurrentPosition(()=>{
      selectCity('Karwar');
      showToast('📍 Location detected: Karwar');
    }, ()=>{ showToast('GPS unavailable, please select city'); });
  } else { showToast('GPS not supported on this device'); }
}
function selectCity(c){
  state.city=c;
  document.querySelectorAll('.city-chip').forEach(el=>el.classList.toggle('selected',el.textContent===c));
  const btn=document.getElementById('stickyBtn');
  btn.disabled=false; btn.textContent=`Continue to Date →`;
}
function filterCities(val){
  const chips=document.getElementById('cityChips');
  const filtered=CITIES.filter(c=>c.toLowerCase().includes(val.toLowerCase()));
  chips.innerHTML=filtered.map(c=>`<div class="city-chip${state.city===c?' selected':''}" onclick="selectCity('${c}')">${c}</div>`).join('');
  if(val && !CITIES.includes(val) && val.length>2){
    chips.innerHTML+=`<div class="city-chip" onclick="selectCity('${val}')">${val} <span style='color:#4b2d8f;font-size:10px'>+ Add</span></div>`;
  }
}

// ===== STEP 2: DATE =====
function renderStep2(el,btn){
  btn.textContent = state.date ? `Continue to Venue →` : 'Pick an available date';
  btn.disabled = !state.date;

  const months=['January','February','March','April','May','June','July','August','September','October','November','December'];
  const today=new Date(); today.setHours(0,0,0,0);
  const firstDay=new Date(state.calYear,state.calMonth,1).getDay();
  const daysInMonth=new Date(state.calYear,state.calMonth+1,0).getDate();

  // Build calendar rows
  let rows=''; let dayCount=1; let started=false;
  const getWeekNum=(y,m,d)=>{
    const date=new Date(y,m,d);
    const start=new Date(y,0,1);
    return Math.ceil((((date-start)/86400000)+start.getDay()+1)/7);
  };

  for(let r=0;r<6;r++){
    let rowHtml='';
    let wkShown=false;
    for(let c=0;c<7;c++){
      if(r===0&&c<firstDay){ rowHtml+='<div></div>'; continue; }
      if(dayCount>daysInMonth) break;
      const d=dayCount;
      const dateStr=`${state.calYear}-${String(state.calMonth+1).padStart(2,'0')}-${String(d).padStart(2,'0')}`;
      const thisDate=new Date(state.calYear,state.calMonth,d);
      const isPast=thisDate<today;
      const isTod=thisDate.getTime()===today.getTime();
      const isBkd=isBooked(state.city,dateStr);
      const isSel=state.date===dateStr;
      let cls='cal-day';
      if(isPast&&!isTod) cls+=' past';
      else if(isBkd) cls+=' booked';
      else if(isSel) cls+=' selected';
      if(isTod&&!isSel) cls+=' today';
      const clickable=!isPast&&!isBkd;
      rowHtml+=`<div class="${cls}"${clickable?` onclick="selectDate('${dateStr}')"`:''}>${d}</div>`;
      if(!wkShown){ rows+=`<div class="cal-row"><div class="cal-wk">W${getWeekNum(state.calYear,state.calMonth,d)}</div>${rowHtml}`; wkShown=true; rowHtml=''; }
      dayCount++;
    }
    if(wkShown){ rows+=rowHtml+'</div>'; }
    if(dayCount>daysInMonth) break;
  }

  el.innerHTML=`
    <div class="step-section-title">
      <div class="sst-icon">📅</div>
      <div class="sst-text">When is your event?</div>
    </div>
    <div class="cal-wrap">
      <div class="cal-header">
        <button class="cal-nav-btn" onclick="changeMonth(-1)">‹</button>
        <div class="cal-month-title">${months[state.calMonth]} ${state.calYear}</div>
        <button class="cal-nav-btn" onclick="changeMonth(1)">›</button>
      </div>
      <div class="cal-grid">
        <div class="cal-dow">
          <span></span><span>Su</span><span>Mo</span><span>Tu</span><span>We</span><span>Th</span><span>Fr</span><span>Sa</span>
        </div>
        ${rows}
        <div class="cal-legend" style="margin-top:10px">
          <div class="cal-leg-item"><div class="leg-dot" style="background:#4b2d8f"></div>Selected</div>
          <div class="cal-leg-item"><div class="leg-dot" style="background:#e57373"></div>Booked</div>
          <div class="cal-leg-item"><div class="leg-dot" style="background:#d4c8f0"></div>Past</div>
          <div class="cal-leg-item"><div class="leg-dot" style="border:2px solid #4b2d8f;background:transparent"></div>Today</div>
        </div>
      </div>
    </div>
    <div class="quick-select-lbl">Quick Select</div>
    <div class="quick-chips">
      <div class="quick-chip" onclick="quickDate(7)">Next Weekend</div>
      <div class="quick-chip" onclick="quickDate(14)">In 2 Weeks</div>
      <div class="quick-chip" onclick="quickDate(30)">Next Month</div>
      <div class="quick-chip" onclick="quickDate(60)">In 2 Months</div>
    </div>
  `;
}

function changeMonth(dir){
  state.calMonth+=dir;
  if(state.calMonth>11){state.calMonth=0;state.calYear++;}
  if(state.calMonth<0){state.calMonth=11;state.calYear--;}
  renderStepContent();
}
function selectDate(d){
  state.date=d;
  renderStepContent();
}
function quickDate(days){
  const d=new Date(); d.setDate(d.getDate()+days);
  const ds=`${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,'0')}-${String(d.getDate()).padStart(2,'0')}`;
  state.calYear=d.getFullYear(); state.calMonth=d.getMonth();
  state.date=ds;
  renderStepContent();
}

// ===== STEP 3: VENUE =====
function renderStep3(el,btn){
  btn.textContent = state.venue ? `Continue to Details →` : 'Select a venue first';
  btn.disabled = !state.venue;
  const venues=VENUES[state.city]||VENUES['Bangalore'];
  const dateFormatted=state.date?new Date(state.date+'T00:00:00').toLocaleDateString('en-IN',{day:'numeric',month:'long',year:'numeric'}):'';

  el.innerHTML=`
    <div class="step-section-title">
      <div class="sst-icon">🏛️</div>
      <div class="sst-text">Choose a Venue</div>
    </div>
    <div class="venue-summary-bar">
      <span style="font-size:18px">📅</span>
      <span style="font-size:13px;font-weight:600;color:#1a1030">${dateFormatted}</span>
      <span style="font-size:18px;margin-left:8px">📍</span>
      <span style="font-size:13px;font-weight:600;color:#4b2d8f">${state.city}</span>
    </div>
    <div class="venue-count-lbl">${venues.length} venues found</div>
    <div class="venue-list">
      ${venues.map(v=>`
        <div class="venue-row${state.venue===v?' selected':''}" onclick="selectVenue('${v}')">
          <div class="venue-thumb">${getVenueIcon(v)}</div>
          <div class="venue-info">
            <div class="venue-name">${v}</div>
            <div class="venue-meta">${getVenueCapacity(v)} guests · ${getVenueType(v)} · ${getVenuePrice(v)}/day</div>
            <div class="venue-meta" style="margin-top:2px;color:#b0a8cc">${state.city}, India</div>
          </div>
          <div class="venue-radio"></div>
        </div>
      `).join('')}
    </div>
  `;
}
function selectVenue(v){
  state.venue=v;
  renderStepContent();
}

// ===== STEP 4: INFO =====
function renderStep4(el,btn){
  const user=getCurrentUser()||{};
  if(!state.name) state.name=user.name||'';
  if(!state.email) state.email=user.email||'';
  if(!state.phone) state.phone=user.phone||'';
  btn.textContent='Next — Payment →'; btn.disabled=false;

  el.innerHTML=`
    <style>
      .pick-label{font-size:11px;font-weight:700;color:#7a6fa0;text-transform:uppercase;letter-spacing:.5px;margin:14px 0 8px 2px}
      .pick-chips{display:flex;flex-wrap:wrap;gap:8px;margin-bottom:4px}
      .pick-chip{padding:8px 14px;background:#f3eefb;border:1.5px solid #e5dff5;border-radius:30px;font-size:12px;font-weight:600;color:#4b2d8f;cursor:pointer;transition:all .15s;font-family:'DM Sans',sans-serif}
      .pick-chip.sel{background:#4b2d8f;color:#fff;border-color:#4b2d8f}
      .pick-chip:hover:not(.sel){background:#e5dff5}
      .guest-picker{display:flex;align-items:center;gap:12px;background:#faf8ff;border:1.5px solid #e5dff5;border-radius:12px;padding:10px 14px}
      .gp-btn{width:34px;height:34px;border-radius:50%;border:1.5px solid #e5dff5;background:#fff;font-size:18px;cursor:pointer;display:flex;align-items:center;justify-content:center;color:#4b2d8f;font-weight:700;transition:all .15s}
      .gp-btn:hover{background:#4b2d8f;color:#fff;border-color:#4b2d8f}
      .gp-num{flex:1;text-align:center;font-size:18px;font-weight:700;color:#1a1030}
      .gp-lbl{font-size:11px;color:#7a6fa0}
    </style>

    <!-- PERSONAL INFO (auto-filled) -->
    <div class="info-section-card">
      <div class="info-section-hdr">
        <div class="ish-icon">👤</div>
        <div class="ish-title">Your Details <span style="font-size:11px;font-weight:400;color:#7a6fa0">(auto-filled)</span></div>
      </div>
      <div class="info-input-row">
        <span class="ii-icon">👤</span>
        <input type="text" placeholder="Full Name *" id="infoName" value="${escQ(state.name)}" oninput="state.name=this.value"/>
      </div>
      <div class="info-input-row" style="margin-top:8px">
        <span class="ii-icon">✉️</span>
        <input type="email" placeholder="Email Address *" id="infoEmail" value="${escQ(state.email)}" oninput="state.email=this.value"/>
      </div>
      <div class="info-input-row" style="margin-top:8px">
        <span class="ii-icon">📞</span>
        <input type="tel" placeholder="Phone Number *" id="infoPhone" value="${escQ(state.phone)}" oninput="state.phone=this.value"/>
      </div>
    </div>

    <!-- EVENT DETAILS (easy pick) -->
    <div class="info-section-card">
      <div class="info-section-hdr">
        <div class="ish-icon">${state.emoji}</div>
        <div class="ish-title">${state.type} Details</div>
      </div>

      <!-- GUESTS -->
      <div class="pick-label">👥 Number of Guests</div>
      <div class="guest-picker">
        <button class="gp-btn" onclick="changeGuests(-1)">−</button>
        <div>
          <div class="gp-num" id="guestNum">${state.guests||50}</div>
          <div class="gp-lbl" style="text-align:center">guests</div>
        </div>
        <button class="gp-btn" onclick="changeGuests(1)">+</button>
      </div>
      <div style="display:flex;gap:6px;margin-top:8px;flex-wrap:wrap">
        ${[25,50,100,200,300,500].map(n=>`<div class="pick-chip${(state.guests==n)?' sel':''}" onclick="setGuests(${n})">${n}</div>`).join('')}
      </div>

      <!-- FOOD -->
      <div class="pick-label">🍽️ Food Preference</div>
      <div class="pick-chips">
        ${['🥦 Vegetarian','🍗 Non-Veg','🌱 Vegan','🟡 Jain','🍽️ No Preference'].map(f=>{
          const val=f.split(' ').slice(1).join(' ');
          return`<div class="pick-chip${state.food===val?' sel':''}" onclick="pickFood('${val}',this)">${f}</div>`;
        }).join('')}
      </div>

      ${getExtraFields()}

      <!-- SPECIAL NOTE -->
      <div class="pick-label">📝 Special Requests (optional)</div>
      <textarea class="textarea" placeholder="Any special arrangements, requests or notes..." oninput="state.specialNote=this.value" style="min-height:70px">${state.specialNote||''}</textarea>
    </div>
  `;
  if(!state.guests) setGuests(50);
}

function escQ(s){ return (s||'').replace(/"/g,'&quot;'); }

function changeGuests(delta){
  const cur=parseInt(state.guests)||50;
  const nv=Math.max(1,Math.min(10000,cur+delta*10));
  setGuests(nv);
}
function setGuests(n){
  state.guests=n;
  const el=document.getElementById('guestNum');
  if(el) el.textContent=n;
  document.querySelectorAll('.pick-chip').forEach(c=>{
    if([25,50,100,200,300,500].includes(parseInt(c.textContent))){
      c.classList.toggle('sel', parseInt(c.textContent)===n);
    }
  });
}
function pickFood(val,el){
  state.food=val;
  el.closest('.pick-chips').querySelectorAll('.pick-chip').forEach(c=>c.classList.remove('sel'));
  el.classList.add('sel');
}
function pickChip(key,val,el){
  state[key]=val;
  el.closest('.pick-chips').querySelectorAll('.pick-chip').forEach(c=>c.classList.remove('sel'));
  el.classList.add('sel');
}

function getExtraFields(){
  const t=state.type;
  const chips=(label,key,opts)=>`
    <div class="pick-label">${label}</div>
    <div class="pick-chips">
      ${opts.map(o=>`<div class="pick-chip${state[key]===o?' sel':''}" onclick="pickChip('${key}','${o}',this)">${o}</div>`).join('')}
    </div>`;
  const textRow=(ph,key)=>`
    <div class="info-input-row" style="margin-top:8px">
      <span class="ii-icon">✏️</span>
      <input type="text" placeholder="${ph}" value="${escQ(state[key]||'')}" oninput="state['${key}']=this.value"/>
    </div>`;

  if(t==='Birthday Party') return `
    ${textRow("Birthday Person's Name *",'bday_name')}
    ${chips('🎂 Age Group','bday_age',['Kid (1-12)','Teen (13-17)','Adult (18-30)','Adult (31-50)','Senior (50+)'])}
    ${chips('🎨 Party Theme','bday_theme',['🦄 Unicorn','🦸 Superhero','🌈 Rainbow','🎪 Carnival','🌸 Floral','🎮 Gaming','⭐ Star Wars','Custom'])}`;

  if(t==='Marriage') return `
    ${textRow("Bride's Name *",'bride_name')}
    ${textRow("Groom's Name *",'groom_name')}
    ${chips('💍 Wedding Style','wedding_style',['Traditional','Modern','Destination','Intimate','Grand'])}
    ${chips('🎨 Color Theme','wedding_theme',['Gold & Red','Pink & White','Blue & Silver','Purple & Gold','Pastel','Classic White'])}`;

  if(t==='Shop Opening') return `
    ${textRow('Shop / Business Name *','shop_name')}
    ${chips('🏪 Business Type','shop_type',['Retail Store','Restaurant','Salon','Pharmacy','Boutique','Electronics','Grocery','Other'])}
    ${chips('🎉 Opening Style','shop_style',['Simple Ceremony','Grand Launch','Press Event','Soft Opening'])}`;

  if(t==='Concert') return `
    ${textRow('Artist / Band Name *','concert_artist')}
    ${chips('🎵 Music Genre','concert_genre',['Bollywood','Classical','Rock','Pop','Jazz','Folk','EDM','Fusion'])}
    ${chips('🎤 Stage Type','concert_stage',['Small Stage','Medium Stage','Full Stage + LED','Outdoor Mainstage'])}`;

  if(t==='Corporate Event') return `
    ${textRow('Company Name *','corp_company')}
    ${chips('💼 Event Type','corp_purpose',['Annual Meet','Team Building','Product Launch','Conference','Award Night','Training','Seminar'])}
    ${chips('👔 Dress Code','corp_dress',['Formal','Business Casual','Smart Casual','Casual'])}`;

  if(t==='Baby Shower') return `
    ${textRow("Mother's Name *",'baby_mom')}
    ${chips('👶 Baby Gender','baby_gender',['Boy 💙','Girl 💗','Surprise 🎁'])}
    ${chips('🎀 Theme','baby_theme',['Pastel Rainbow','Blue & White','Pink & Gold','Jungle','Stars & Moon','Custom'])}`;

  if(t==='Engagement') return `
    ${textRow("Partner 1 Name *",'eng_p1')}
    ${textRow("Partner 2 Name *",'eng_p2')}
    ${chips('💍 Ceremony Style','eng_style',['Intimate (Family)','Small Gathering','Grand Celebration','Outdoor'])}`;

  if(t==='House Warming') return `
    ${textRow('Address of New Home *','hw_address')}
    ${chips('🛕 Pooja Preference','hw_ritual',['Ganesh Pooja','Vastu Pooja','Simple Ritual','No Pooja'])}
    ${chips('🎉 Party Style','hw_style',['Just Family','Friends + Family','Big Celebration','Open House'])}`;

  // Seminars
  if(t==='Medical') return `
    ${textRow('Seminar / CME Title *','sem_title')}
    ${chips('🏥 Specialty','sem_specialty',['General Medicine','Surgery','Cardiology','Pediatrics','Gynecology','Orthopedics','Neurology','Other'])}
    ${chips('🎓 Audience','sem_audience',['Doctors','Nurses','Medical Students','Researchers','All Healthcare'])}`;

  if(t==='Coding & Tech') return `
    ${textRow('Workshop Title *','sem_title')}
    ${chips('💻 Tech Topic','sem_stack',['Web Dev','AI/ML','Mobile Dev','Data Science','Cloud/DevOps','Cybersecurity','Blockchain','Other'])}
    ${chips('📊 Skill Level','sem_level',['Beginner','Intermediate','Advanced','All Levels'])}`;

  if(t==='Business') return `
    ${textRow('Seminar Title *','sem_title')}
    ${chips('🏢 Industry','sem_industry',['Startup','Finance','Marketing','HR','Operations','Sales','E-commerce','General'])}
    ${chips('👥 Audience','sem_audience',['Entrepreneurs','Managers','Students','Professionals','All'])}`;

  if(t==='Finance') return `
    ${textRow('Seminar Title *','sem_title')}
    ${chips('💰 Topic','sem_finance_topic',['Stock Market','Mutual Funds','Crypto','Personal Finance','Real Estate','Tax Planning'])}
    ${chips('📊 Level','sem_level',['Beginner','Intermediate','Advanced'])}`;

  if(t==='Leadership') return `
    ${chips('🌟 Focus Area','sem_focus',['Team Management','Communication','Decision Making','Emotional Intelligence','Strategy','All'])}
    ${chips('👔 Audience','sem_audience',['Managers','Team Leads','CEOs/CXOs','Students','All Professionals'])}`;

  if(t==='Design & UX') return `
    ${textRow('Workshop Title *','sem_title')}
    ${chips('🎨 Design Topic','sem_design',['UI Design','UX Research','Figma','Design Systems','Branding','Motion Design','All'])}
    ${chips('📊 Level','sem_level',['Beginner','Intermediate','Advanced','All Levels'])}`;

  return `
    ${textRow('Event/Seminar Title *','sem_title')}
    ${chips('👥 Target Audience','sem_audience',['Students','Professionals','General Public','All'])}`;
}

// ===== STEP 5: PAYMENT =====
function renderStep5(el,btn){
  const venuePriceStr=getVenuePrice(state.venue).replace('₹','').replace(/,/g,'');
  const venueAmt=parseInt(venuePriceStr)||8000;
  const baseAmt=venueAmt;
  const fullAmt=baseAmt;
  const advAmt=Math.round(fullAmt*0.3);
  const payNow=state.payOption==='full'?fullAmt:advAmt;
  state.amountPaid=payNow;

  btn.textContent=`Pay ₹${payNow.toLocaleString('en-IN')}`;
  btn.disabled=false;

  const dateFormatted=new Date(state.date+'T00:00:00').toLocaleDateString('en-IN',{day:'numeric',month:'long',year:'numeric'});

  el.innerHTML=`
    <div class="step-section-title">
      <div class="sst-icon">💳</div>
      <div class="sst-text">Payment</div>
    </div>
    <div class="booking-summary-card">
      <div class="bs-title">Booking Summary</div>
      <div class="bs-row"><div class="bs-left"><span>${state.emoji}</span>Type</div><div class="bs-val">${state.type}</div></div>
      <div class="bs-row"><div class="bs-left"><span>📍</span>City</div><div class="bs-val">${state.city}</div></div>
      <div class="bs-row"><div class="bs-left"><span>📅</span>Date</div><div class="bs-val">${dateFormatted}</div></div>
      <div class="bs-row"><div class="bs-left"><span>🏛️</span>Venue</div><div class="bs-val" style="text-align:right;max-width:55%">${state.venue}</div></div>
      <div class="bs-row"><div class="bs-left"><span>👤</span>Name</div><div class="bs-val">${state.name||'—'}</div></div>
      <div class="bs-row"><div class="bs-left"><span>👥</span>Guests</div><div class="bs-val">${state.guests||'—'}</div></div>
      <div class="bs-divider"></div>
      <div class="bs-total-row"><div class="bs-total-lbl">Total Amount</div><div class="bs-total-val">₹${fullAmt.toLocaleString('en-IN')}</div></div>
    </div>

    <div class="pay-option-lbl">Payment Option</div>
    <div class="pay-options">
      <div class="pay-opt${state.payOption==='full'?' active':''}" onclick="selectPayOption('full',${fullAmt},${advAmt})">
        <div class="pay-opt-icon">${state.payOption==='full'?'✅':'⏰'}</div>
        <div class="pay-opt-name">Full Payment</div>
        <div class="pay-opt-amt">₹${fullAmt.toLocaleString('en-IN')}</div>
        <div class="pay-opt-sub">100% now</div>
      </div>
      <div class="pay-opt${state.payOption==='advance'?' active':''}" onclick="selectPayOption('advance',${fullAmt},${advAmt})">
        <div class="pay-opt-icon">${state.payOption==='advance'?'✅':'⏰'}</div>
        <div class="pay-opt-name">Advance 30%</div>
        <div class="pay-opt-amt">₹${advAmt.toLocaleString('en-IN')}</div>
        <div class="pay-opt-sub">Pay rest later</div>
      </div>
    </div>

    <div class="pay-method-lbl">Payment Method</div>
    <div class="pay-methods">
      ${[['UPI','📱','UPI'],['Card','💳','Card'],['NetBank','🏦','Net\nBanking'],['Cash','💵','Cash']].map(([id,icon,lbl])=>`
        <div class="pay-m${state.payMethod===id?' active':''}" onclick="selectPayMethod('${id}')">
          <span class="pay-m-icon">${icon}</span>
          <div class="pay-m-name">${lbl}</div>
        </div>
      `).join('')}
    </div>
  `;
}

function selectPayOption(opt,full,adv){
  state.payOption=opt;
  state.amountPaid=opt==='full'?full:adv;
  renderStepContent();
}
function selectPayMethod(m){
  state.payMethod=m;
  renderStepContent();
}

// ===== STEP 6: CONFIRMED =====
function renderStep6(el,btn,bWrap){
  bWrap.style.display='none';
  state.bookingId='BK'+Date.now().toString().slice(-7);
  const dateFormatted=new Date(state.date+'T00:00:00').toLocaleDateString('en-IN',{day:'numeric',month:'long',year:'numeric'});

  // Save booking
  state.status='Confirmed';
  const bookings=getBookings();
  const newBooking = {
    id:state.bookingId, type:state.type, emoji:state.emoji, tab:state.tab,
    city:state.city, date:state.date, venue:state.venue,
    name:state.name, guests:state.guests, food:state.food,
    amount:state.amountPaid, payOption:state.payOption,
    payMethod:state.payMethod, status:'Confirmed',
    bookedAt:new Date().toISOString()
  };
  bookings.unshift(newBooking);
  saveBookings(bookings);
  // Also save to Firebase Firestore
  if(window.__firebaseSaveBooking) window.__firebaseSaveBooking(newBooking);

  const qrSvg=generateQR(state.bookingId);

  el.innerHTML=`
    <div class="confirm-wrap">
      <div class="confirm-check-outer">
        <div class="confirm-check-inner">✓</div>
      </div>
      <div class="confirm-title">Booking Confirmed! 🎉</div>
      <div class="confirm-sub">Your event is all set</div>
      <div class="ticket-card">
        <div class="ticket-header">
          <div class="ticket-hdr-emoji">${state.emoji}</div>
          <div>
            <div class="ticket-hdr-title">${state.type}</div>
            <div class="ticket-hdr-sub">Event Ticket</div>
          </div>
        </div>
        <div class="ticket-qr">${qrSvg}</div>
        <div class="ticket-details">
          <div class="ticket-row"><div class="tr-label">Booking ID</div><div class="tr-value">${state.bookingId}</div></div>
          <div class="ticket-row"><div class="tr-label">Name</div><div class="tr-value">${state.name}</div></div>
          <div class="ticket-row"><div class="tr-label">Category</div><div class="tr-value">${state.type}</div></div>
          <div class="ticket-row"><div class="tr-label">City</div><div class="tr-value">${state.city}</div></div>
          <div class="ticket-row"><div class="tr-label">Date</div><div class="tr-value">${dateFormatted}</div></div>
          <div class="ticket-row"><div class="tr-label">Venue</div><div class="tr-value">${state.venue}</div></div>
          <div class="ticket-row"><div class="tr-label">Guests</div><div class="tr-value">${state.guests}</div></div>
          <div class="ticket-row"><div class="tr-label">Amount Paid</div><div class="tr-value">₹${state.amountPaid.toLocaleString('en-IN')}</div></div>
          <div class="ticket-row"><div class="tr-label">Status</div><div class="tr-value confirmed">✅ Confirmed</div></div>
        </div>
      </div>
      <div class="ticket-actions">
        <button class="ticket-action-btn" onclick="downloadBookingPdf('${state.bookingId}')">Download PDF</button>
        <button class="ticket-action-btn whatsapp" onclick="shareBookingWhatsapp('${state.bookingId}')">Share to WhatsApp</button>
      </div>
      <button class="sticky-btn" style="position:relative;margin-bottom:12px" onclick="window.location.href='mybookings.html'">View My Bookings</button>
      <button class="btn-secondary" style="width:100%" onclick="newBooking()">Book Another Event</button>
    </div>
  `;
  document.getElementById('stickyBtnWrap').style.display='none';
}

// ===== QR CODE GENERATOR =====
function generateQR(text){
  const size=160;
  const cells=21;
  const cell=Math.floor(size/cells);
  // Simple deterministic pattern based on text hash
  let hash=0;
  for(let i=0;i<text.length;i++) hash=((hash<<5)-hash)+text.charCodeAt(i);
  let rects='';
  for(let r=0;r<cells;r++){
    for(let c=0;c<cells;c++){
      // Finder patterns
      const inFinder=(r<7&&c<7)||(r<7&&c>cells-8)||(r>cells-8&&c<7);
      const onEdgeFinder=(r===0||r===6||c===0||c===6)&&((r<7&&c<7)||(r<7&&c>cells-8)||(r>cells-8&&c<7));
      let fill=false;
      if(r<7&&c<7){ fill=(r===0||r===6||c===0||c===6)||(r>=2&&r<=4&&c>=2&&c<=4); }
      else if(r<7&&c>cells-8){ const cc=c-(cells-7); fill=(r===0||r===6||cc===0||cc===6)||(r>=2&&r<=4&&cc>=2&&cc<=4); }
      else if(r>cells-8&&c<7){ const rr=r-(cells-7); fill=(rr===0||rr===6||c===0||c===6)||(rr>=2&&rr<=4&&c>=2&&c<=4); }
      else { const v=(hash^(r*37+c*17)^(r*c))&1; fill=!!v; }
      if(fill) rects+=`<rect x="${c*cell}" y="${r*cell}" width="${cell}" height="${cell}" fill="#4b2d8f"/>`;
    }
  }
  return `<svg width="${size}" height="${size}" xmlns="http://www.w3.org/2000/svg" style="border-radius:8px">${rects}</svg>`;
}

// ===== NAVIGATION =====
function stepNext(){
  if(state.step===1){
    if(!state.city){ showToast('Please select a city first'); return; }
  } else if(state.step===2){
    if(!state.date){ showToast('Please pick an available date'); return; }
  } else if(state.step===3){
    if(!state.venue){ showToast('Please select a venue first'); return; }
  } else if(state.step===4){
    if(!state.name.trim()){ showToast('Please enter your name'); return; }
    if(!state.phone.trim()){ showToast('Please enter your phone number'); return; }
    if(!state.guests){ state.guests=50; }
  }
  state.step++;
  updateShellHeader();
  renderProgress();
  renderStepContent();
  document.querySelector('.step-shell').scrollIntoView({behavior:'smooth'});
}

function stepBack(){
  if(state.step===1){
    // back to picker
    document.getElementById('mainWrap').innerHTML=buildPickerHTML();
    document.getElementById('bottomNav').style.display='flex';
    return;
  }
  state.step--;
  updateShellHeader();
  renderProgress();
  renderStepContent();
}

function updateShellHeader(){
  document.querySelector('.step-badge').textContent=`Step ${state.step} / 6`;
}

function newBooking(){
  state={tab:'events',type:'',emoji:'',step:1,city:'',date:'',venue:'',name:'',email:'',phone:'',guests:'',food:'Vegetarian',specialNote:'',payOption:'full',payMethod:'UPI',bookingId:'',amountPaid:0,calYear:2026,calMonth:4};
  document.getElementById('mainWrap').innerHTML=buildPickerHTML();
  document.getElementById('bottomNav').style.display='flex';
}

function buildPickerHTML(){
  return `
    <div class="bk-tabs">
      <button class="bk-tab active" id="tabE" onclick="switchTab('events')">🎉 Events</button>
      <button class="bk-tab" id="tabS" onclick="switchTab('seminars')">🎓 Seminars</button>
    </div>
    <div id="secEvents">
      <div id="ePicker">
        <p style="font-size:13px;color:#7a6fa0;margin-bottom:14px">Select the type of event you want to book</p>
        <div class="type-grid">
          <div class="type-card" onclick="startFlow('events','Birthday Party','🎂')"><div class="type-emoji">🎂</div><div class="type-name">Birthday Party</div></div>
          <div class="type-card" onclick="startFlow('events','Marriage','💍')"><div class="type-emoji">💍</div><div class="type-name">Marriage</div></div>
          <div class="type-card" onclick="startFlow('events','Shop Opening','🏪')"><div class="type-emoji">🏪</div><div class="type-name">Shop Opening</div></div>
          <div class="type-card" onclick="startFlow('events','Concert','🎵')"><div class="type-emoji">🎵</div><div class="type-name">Concert</div></div>
          <div class="type-card" onclick="startFlow('events','Corporate Event','💼')"><div class="type-emoji">💼</div><div class="type-name">Corporate Event</div></div>
          <div class="type-card" onclick="startFlow('events','Baby Shower','👶')"><div class="type-emoji">👶</div><div class="type-name">Baby Shower</div></div>
          <div class="type-card" onclick="startFlow('events','Engagement','💑')"><div class="type-emoji">💑</div><div class="type-name">Engagement</div></div>
          <div class="type-card" onclick="startFlow('events','House Warming','🏠')"><div class="type-emoji">🏠</div><div class="type-name">House Warming</div></div>
        </div>
      </div>
      <div id="eForm" style="display:none"></div>
    </div>
    <div id="secSeminars" style="display:none">
      <div id="sPicker">
        <p style="font-size:13px;color:#7a6fa0;margin-bottom:14px">Select the type of seminar you want to register for</p>
        <div class="type-grid">
          <div class="type-card" onclick="startFlow('seminars','Medical','🏥')"><div class="type-emoji">🏥</div><div class="type-name">Medical</div></div>
          <div class="type-card" onclick="startFlow('seminars','Coding & Tech','💻')"><div class="type-emoji">💻</div><div class="type-name">Coding & Tech</div></div>
          <div class="type-card" onclick="startFlow('seminars','Business','📊')"><div class="type-emoji">📊</div><div class="type-name">Business</div></div>
          <div class="type-card" onclick="startFlow('seminars','Finance','💰')"><div class="type-emoji">💰</div><div class="type-name">Finance</div></div>
          <div class="type-card" onclick="startFlow('seminars','Leadership','🌟')"><div class="type-emoji">🌟</div><div class="type-name">Leadership</div></div>
          <div class="type-card" onclick="startFlow('seminars','Design & UX','🎨')"><div class="type-emoji">🎨</div><div class="type-name">Design & UX</div></div>
          <div class="type-card" onclick="startFlow('seminars','Marketing','📣')"><div class="type-emoji">📣</div><div class="type-name">Marketing</div></div>
          <div class="type-card" onclick="startFlow('seminars','Science','🔬')"><div class="type-emoji">🔬</div><div class="type-name">Science</div></div>
        </div>
      </div>
      <div id="sForm" style="display:none"></div>
    </div>
  `;
}
