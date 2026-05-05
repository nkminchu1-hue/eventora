/* ===================== HOME JS - FIXED ===================== */
/* Single source of truth: uses EVENTS[] from data.js */

const COLORS = [
  'linear-gradient(135deg,#4b2d8f,#7c5cbf)',
  'linear-gradient(135deg,#c2185b,#e91e63)',
  'linear-gradient(135deg,#1565c0,#42a5f5)',
  'linear-gradient(135deg,#2e7d32,#66bb6a)',
  'linear-gradient(135deg,#e65100,#ffa726)',
  'linear-gradient(135deg,#4527a0,#9c27b0)'
];

let curCat = 'all';

function initGreet() {
  const h = new Date().getHours();
  const g = document.getElementById('dbGreet');
  if (g) g.textContent = h < 12 ? 'Good Morning ☀️' : h < 17 ? 'Good Afternoon 🌤️' : 'Good Evening 🌙';
  const u = getCurrentUser();
  if (u) {
    const n  = document.getElementById('dbName');
    const av = document.getElementById('dbAvatar');
    const np = document.getElementById('navUserPill');
    if (n)  n.textContent  = u.name || 'User';
    if (av) av.textContent = (u.name || 'U').charAt(0).toUpperCase();
    if (np) np.textContent = '👤 ' + (u.name || 'User').split(' ')[0];
  }
}

function renderStats() {
  const total    = EVENTS.length;
  const seminars = EVENTS.filter(e => e.type === 'Seminar').length;
  const cities   = new Set(EVENTS.map(e => e.city)).size;
  const free     = EVENTS.filter(e => e.price === 0).length;
  const el = document.getElementById('statsStrip');
  if (!el) return;
  el.innerHTML = `
    <div class="stat-item"><span style="font-size:18px">🎉</span><div><div class="stat-num">${total}+</div><div class="stat-lbl">Events</div></div></div>
    <div class="stat-div"></div>
    <div class="stat-item"><span style="font-size:18px">🎓</span><div><div class="stat-num">${seminars}</div><div class="stat-lbl">Seminars</div></div></div>
    <div class="stat-div"></div>
    <div class="stat-item"><span style="font-size:18px">🏙️</span><div><div class="stat-num">${cities}</div><div class="stat-lbl">Cities</div></div></div>
    <div class="stat-div"></div>
    <div class="stat-item"><span class="free-badge">FREE</span><div><div class="stat-num">${free}</div><div class="stat-lbl">Free</div></div></div>
  `;
}

function renderFeatured() {
  const track  = document.getElementById('featTrack');
  const dotsEl = document.getElementById('featDots');
  if (!track) return;
  const items = EVENTS.slice(0, 5);
  track.innerHTML = items.map((ev, i) => {
    const free = ev.price === 0;
    const d = new Date(ev.date).toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' });
    return `<div class="feat-card" style="background:${COLORS[i % COLORS.length]}" onclick="window.location.href='booking.html'">
      <div class="feat-bg">${ev.emoji}</div>
      <div class="feat-top"><span class="feat-cat">${ev.type}</span><div class="feat-bm">🔖</div></div>
      <div class="feat-title">${ev.title}</div>
      <div class="feat-meta">
        <span class="feat-mi">📅 ${d}</span>
        <span class="feat-mi">📍 ${ev.city}</span>
        <span class="feat-price">${free ? 'FREE' : '₹' + ev.price.toLocaleString('en-IN')}</span>
      </div>
    </div>`;
  }).join('');
  if (dotsEl) {
    dotsEl.innerHTML = items.map((_, i) =>
      `<div class="dot${i === 0 ? ' active' : ''}" onclick="goSlide(${i})"></div>`
    ).join('');
    track.addEventListener('scroll', () => {
      const w = (track.querySelector('.feat-card')?.offsetWidth || 260) + 12;
      const idx = Math.round(track.scrollLeft / w);
      document.querySelectorAll('.dot').forEach((d, i) => d.classList.toggle('active', i === idx));
    });
  }
}

function goSlide(i) {
  const t = document.getElementById('featTrack');
  const w = (t.querySelector('.feat-card')?.offsetWidth || 260) + 12;
  t.scrollTo({ left: i * w, behavior: 'smooth' });
}

function selCat(btn) {
  document.querySelectorAll('.cat-pill').forEach(p => p.classList.remove('active'));
  btn.classList.add('active');
  curCat = btn.dataset.cat;
  renderGrid();
}

function filterEvents() {
  if (curCat === 'all')        return EVENTS;
  if (curCat === 'Free')       return EVENTS.filter(e => e.price === 0);
  if (curCat === 'Seminar')    return EVENTS.filter(e => e.type === 'Seminar');
  if (curCat === 'Workshop')   return EVENTS.filter(e => e.type === 'Workshop');
  if (curCat === 'Conference') return EVENTS.filter(e => e.type === 'Conference');
  if (curCat === 'Webinar')    return EVENTS.filter(e => e.type === 'Webinar');
  return EVENTS.filter(e => e.category === curCat || e.type === curCat);
}

function renderGrid(list) {
  const grid  = document.getElementById('eventsGrid');
  const title = document.getElementById('gridTitle');
  const data  = list != null ? list : filterEvents();
  if (title) title.textContent = list != null ? '🔍 Search Results'
    : curCat === 'all' ? '🔥 All Events' : '🔥 ' + curCat;
  if (!grid) return;
  grid.innerHTML = data.length ? data.map(ev => {
    const free      = ev.price === 0;
    const seatsLeft = ev.seats - ev.bookedSeats;
    const pct       = Math.min(100, Math.round((ev.bookedSeats / ev.seats) * 100));
    const d         = new Date(ev.date).toLocaleDateString('en-IN', { day: 'numeric', month: 'short' });
    return `<div class="ev-card" onclick="window.location.href='booking.html'">
      <div class="ev-img" style="background:linear-gradient(135deg,#4b2d8f22,#7c5cbf22)">
        ${ev.emoji}<span class="ev-cat">${ev.type}</span>
      </div>
      <div class="ev-body">
        <div class="ev-title">${ev.title}</div>
        <div class="ev-meta">📅 ${d} · 📍 ${ev.city}</div>
        <div class="ev-seats-bar"><div class="ev-seats-fill" style="width:${pct}%"></div></div>
        <div class="ev-seats-lbl">${seatsLeft} seats left</div>
        <div class="ev-foot">
          <span class="ev-price${free ? ' free' : ''}">${free ? 'FREE' : '₹' + ev.price.toLocaleString('en-IN')}</span>
          <button class="ev-btn">Book Now</button>
        </div>
      </div>
    </div>`;
  }).join('') : `<p class="no-results">No events found.</p>`;
}

function doSearch(v) {
  const clearBtn = document.getElementById('searchClear');
  if (!v.trim()) { renderGrid(); if (clearBtn) clearBtn.style.display = 'none'; return; }
  if (clearBtn) clearBtn.style.display = 'flex';
  const q = v.toLowerCase().trim();
  const results = EVENTS.filter(e =>
    e.title.toLowerCase().includes(q) ||
    e.city.toLowerCase().includes(q) ||
    e.type.toLowerCase().includes(q) ||
    e.category.toLowerCase().includes(q) ||
    (e.description && e.description.toLowerCase().includes(q))
  );
  const title = document.getElementById('gridTitle');
  if (title) title.textContent = `🔍 "${v}" — ${results.length} result${results.length !== 1 ? 's' : ''}`;
  renderGrid(results);
}

function clearSearch() {
  const inp = document.getElementById('searchInput');
  if (inp) { inp.value = ''; doSearch(''); }
}

function initNotifications() {
  const dot   = document.getElementById('notifDot');
  const panel = document.getElementById('notifPanel');
  if (!dot || !panel) return;
  const u        = getCurrentUser();
  const key      = u ? 'ev_bookings_' + (u.uid || u.email) : null;
  const bookings = key ? JSON.parse(localStorage.getItem(key) || '[]') : [];
  const upcoming = Array.isArray(bookings) ? bookings.filter(b => b.status === 'Confirmed') : [];
  const count    = upcoming.length + 2;
  dot.textContent   = count > 9 ? '9+' : count;
  dot.style.display = count > 0 ? 'flex' : 'none';
  const msgs = [
    { icon: '🎉', title: 'Welcome to Eventora!', sub: 'Discover amazing events near you', time: 'Just now' },
    { icon: '🔥', title: 'New Events Added', sub: `${EVENTS.length}+ events across ${new Set(EVENTS.map(e=>e.city)).size} cities`, time: '2h ago' },
    ...upcoming.slice(0, 3).map(b => ({
      icon: b.emoji || '🎟️',
      title: 'Upcoming: ' + b.type,
      sub: '📅 ' + new Date(b.date + 'T00:00:00').toLocaleDateString('en-IN', { day: 'numeric', month: 'short' }) + ' · 📍 ' + b.city,
      time: 'Confirmed'
    }))
  ];
  panel.innerHTML = `
    <div style="display:flex;align-items:center;justify-content:space-between;padding:16px 16px 10px">
      <span style="font-size:15px;font-weight:700;color:#1a1030">Notifications</span>
      <button onclick="closeNotif()" style="background:none;border:none;font-size:18px;cursor:pointer;color:#7a6fa0">✕</button>
    </div>
    ${msgs.map(m => `
      <div style="display:flex;gap:12px;padding:12px 16px;border-bottom:1px solid #f0ebfa;align-items:flex-start">
        <div style="width:38px;height:38px;background:#f3eefb;border-radius:50%;display:flex;align-items:center;justify-content:center;font-size:18px;flex-shrink:0">${m.icon}</div>
        <div style="flex:1;min-width:0">
          <div style="font-size:13px;font-weight:600;color:#1a1030">${m.title}</div>
          <div style="font-size:11px;color:#7a6fa0;margin-top:2px">${m.sub}</div>
        </div>
        <div style="font-size:10px;color:#b0a8cc;flex-shrink:0">${m.time}</div>
      </div>`).join('')}
    <div style="padding:12px 16px">
      <button onclick="closeNotif()" style="width:100%;padding:10px;background:#f3eefb;border:none;border-radius:10px;color:#4b2d8f;font-size:13px;font-weight:600;cursor:pointer;font-family:'DM Sans',sans-serif">Mark all as read</button>
    </div>`;
}

function toggleNotif() {
  document.getElementById('notifPanel').classList.toggle('open');
  document.getElementById('notifOverlay').classList.toggle('open');
}
function closeNotif() {
  document.getElementById('notifPanel').classList.remove('open');
  document.getElementById('notifOverlay').classList.remove('open');
  const dot = document.getElementById('notifDot');
  if (dot) dot.style.display = 'none';
}

document.addEventListener('DOMContentLoaded', () => {
  initGreet();
  renderStats();
  renderFeatured();
  renderGrid();
  initNotifications();
});
