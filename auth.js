/* ===================== AUTH - Firebase Compatible ===================== */
/* This file is kept for legacy support but Firebase handles auth now */

function getCurrentUser() {
  const u = localStorage.getItem('ev_fb_user');
  return u ? JSON.parse(u) : null;
}
function setCurrentUser(u) { localStorage.setItem('ev_fb_user', JSON.stringify(u)); }
function logout() {
  import('./firebase-config.js').then(m => m.logoutUser());
}
function getBookings() {
  const u = getCurrentUser();
  if (!u) return [];
  return JSON.parse(localStorage.getItem('ev_bookings_' + u.uid) || '[]');
}
function saveBookings(b) {
  const u = getCurrentUser();
  if (!u) return;
  localStorage.setItem('ev_bookings_' + u.uid, JSON.stringify(b));
}
function initNav() {
  const u = getCurrentUser();
  const el = document.getElementById('navUserPill');
  if (el && u) el.textContent = '👤 ' + (u.name||u.displayName||'User').split(' ')[0];
}
document.addEventListener('DOMContentLoaded', initNav);
