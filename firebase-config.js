/* ===================== FIREBASE CONFIG ===================== */
import { initializeApp } from "https://www.gstatic.com/firebasejs/10.12.0/firebase-app.js";
import { getAuth, createUserWithEmailAndPassword, signInWithEmailAndPassword, signOut, onAuthStateChanged, updateProfile } from "https://www.gstatic.com/firebasejs/10.12.0/firebase-auth.js";
import { getFirestore, doc, setDoc, getDoc, collection, addDoc, query, where, getDocs, updateDoc, deleteDoc, orderBy } from "https://www.gstatic.com/firebasejs/10.12.0/firebase-firestore.js";

const firebaseConfig = {
  apiKey: "AIzaSyAitAM1okpbTylwQjaaeRUraCWEloaDZQE",
  authDomain: "eventify-9954d.firebaseapp.com",
  projectId: "eventify-9954d",
  storageBucket: "eventify-9954d.firebasestorage.app",
  messagingSenderId: "986575067541",
  appId: "1:986575067541:web:3843c0c4d88bc39c727e9c",
  measurementId: "G-EPVYKYDGGM"
};

const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
export const db = getFirestore(app);

/* ===================== AUTH FUNCTIONS ===================== */

// Register new user
export async function registerUser(name, email, password, phone) {
  const cred = await createUserWithEmailAndPassword(auth, email, password);
  await updateProfile(cred.user, { displayName: name });
  await setDoc(doc(db, 'users', cred.user.uid), {
    name, email, phone,
    createdAt: new Date().toISOString()
  });
  return cred.user;
}

// Login user
export async function loginUser(email, password) {
  const cred = await signInWithEmailAndPassword(auth, email, password);
  return cred.user;
}

// Logout
export async function logoutUser() {
  await signOut(auth);
  window.location.href = 'login.html';
}

// Get current user profile from Firestore
export async function getUserProfile(uid) {
  const snap = await getDoc(doc(db, 'users', uid));
  return snap.exists() ? snap.data() : null;
}

// Update user profile
export async function updateUserProfile(uid, data) {
  await updateDoc(doc(db, 'users', uid), data);
}

/* ===================== BOOKING FUNCTIONS ===================== */

// Save booking to Firestore
export async function saveBookingToFirestore(booking) {
  const user = auth.currentUser;
  if (!user) return;
  await setDoc(doc(db, 'bookings', booking.id), {
    ...booking,
    userId: user.uid,
    userEmail: user.email,
    createdAt: new Date().toISOString()
  });
}

// Get all bookings for current user
export async function getBookingsFromFirestore() {
  const user = auth.currentUser;
  if (!user) return [];
  const q = query(
    collection(db, 'bookings'),
    where('userId', '==', user.uid),
    orderBy('createdAt', 'desc')
  );
  const snap = await getDocs(q);
  return snap.docs.map(d => d.data());
}

// Cancel booking
export async function cancelBookingInFirestore(bookingId) {
  await updateDoc(doc(db, 'bookings', bookingId), { status: 'Cancelled' });
}

// Clear all bookings
export async function clearAllBookingsInFirestore() {
  const user = auth.currentUser;
  if (!user) return;
  const q = query(collection(db, 'bookings'), where('userId', '==', user.uid));
  const snap = await getDocs(q);
  const deletes = snap.docs.map(d => deleteDoc(doc(db, 'bookings', d.id)));
  await Promise.all(deletes);
}

// Auth state listener
export function onAuthChange(callback) {
  onAuthStateChanged(auth, callback);
}
