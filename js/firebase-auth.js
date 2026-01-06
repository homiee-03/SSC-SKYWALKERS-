// Firebase Authentication (Email/Password) for SSC SKYWalkers
// Uses Firebase CDN (no bundler) to support GitHub Pages hosting.

const firebaseConfig = {
  apiKey: "AIzaSyAk8H5KXBGc16OveSbTIzrrRQtaUua9T",
  authDomain: "ssc-skywalkers.firebaseapp.com",
  projectId: "ssc-skywalkers",
  storageBucket: "ssc-skywalkers.appspot.com",
  messagingSenderId: "21796057492",
  appId: "1:21796057492:web:54cf47e623dfd04fe28281",
  measurementId: "G-ZX7VX3Y36H",
};

firebase.initializeApp(firebaseConfig);
const auth = firebase.auth();
const basePrefix = window.location.pathname.includes('/auth/')
  ? '..'
  : window.location.pathname.includes('/dashboard/')
  ? '..'
  : '.';

const showMessage = (element, message, isError = false) => {
  if (!element) return;
  element.textContent = message;
  element.classList.toggle('error', isError);
  element.style.display = 'block';
};

const hideMessage = (element) => {
  if (!element) return;
  element.style.display = 'none';
  element.textContent = '';
  element.classList.remove('error');
};

const loginForm = document.querySelector('#login-form');
const signupForm = document.querySelector('#signup-form');
const dashboardEmail = document.querySelector('#dashboard-email');
const authMessage = document.querySelector('.form-message');

if (signupForm) {
  signupForm.addEventListener('submit', (event) => {
    event.preventDefault();
    hideMessage(authMessage);

    const email = signupForm.querySelector('#signup-email').value.trim();
    const password = signupForm.querySelector('#signup-password').value.trim();

    if (!email || password.length < 6) {
      showMessage(authMessage, 'Please enter a valid email and password (min 6 characters).', true);
      return;
    }

    auth
      .createUserWithEmailAndPassword(email, password)
      .then(() => {
        window.location.href = '../index.html';
      })
      .catch((error) => {
        showMessage(authMessage, error.message, true);
      });
  });
}

if (loginForm) {
  loginForm.addEventListener('submit', (event) => {
    event.preventDefault();
    hideMessage(authMessage);

    const email = loginForm.querySelector('#login-email').value.trim();
    const password = loginForm.querySelector('#login-password').value.trim();

    if (!email || password.length < 6) {
      showMessage(authMessage, 'Please enter a valid email and password (min 6 characters).', true);
      return;
    }

    auth
      .signInWithEmailAndPassword(email, password)
      .then(() => {
        window.location.href = '../index.html';
      })
      .catch((error) => {
        showMessage(authMessage, error.message, true);
      });
  });
}

const handleLogout = () => {
  auth.signOut().then(() => {
    window.location.href = `${basePrefix}/auth/login.html`;
  });
};

const logoutButtons = document.querySelectorAll('[data-logout]');
logoutButtons.forEach((button) => {
  button.addEventListener('click', (event) => {
    event.preventDefault();
    handleLogout();
  });
});

const updateNavbarAuth = (user) => {
  const guestItems = document.querySelectorAll('[data-auth="guest"]');
  const userItems = document.querySelectorAll('[data-auth="user"]');

  guestItems.forEach((item) => item.classList.toggle('hidden', !!user));
  userItems.forEach((item) => item.classList.toggle('hidden', !user));
};

const protectDashboard = (user) => {
  const isDashboard = document.body.dataset.page === 'dashboard';
  if (isDashboard && !user) {
    window.location.href = `${basePrefix}/auth/login.html`;
  }
};

auth.onAuthStateChanged((user) => {
  updateNavbarAuth(user);
  protectDashboard(user);
  if (dashboardEmail) {
    dashboardEmail.textContent = user ? user.email : '';
  }
});
