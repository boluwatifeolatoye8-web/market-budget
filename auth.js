// MarketBudget split-screen sign-up and sign-in interaction
const authFrame = document.getElementById('auth-frame');
const overlayAction = document.getElementById('overlay-action');
const overlayPrompt = document.getElementById('overlay-prompt');
const overlayHeading = document.getElementById('overlay-heading');
const signupForm = document.getElementById('signup-form');
const signinForm = document.getElementById('signin-form');

function setAuthMode(mode) {
  const signingIn = mode === 'signin';
  authFrame.classList.toggle('is-signin', signingIn);
  overlayPrompt.textContent = signingIn ? 'Need an account?' : 'Already a member?';
  overlayAction.textContent = signingIn ? 'Sign up ↗' : 'Sign in ↗';
  overlayHeading.innerHTML = signingIn ? 'Your plan is<br>waiting.' : 'Make room for<br>what matters.';
  overlayAction.setAttribute('aria-label', signingIn ? 'Switch to sign-up form' : 'Switch to sign-in form');
}
overlayAction.addEventListener('click', () => setAuthMode(authFrame.classList.contains('is-signin') ? 'signup' : 'signin'));
document.querySelectorAll('[data-show]').forEach((button) => {
  button.addEventListener('click', () => setAuthMode(button.dataset.show));
});
document.querySelectorAll('.password-toggle').forEach((button) => {
  button.addEventListener('click', () => {
    const input = document.getElementById(button.dataset.target);
    const visible = input.type === 'password';
    input.type = visible ? 'text' : 'password';
    button.classList.toggle('is-visible', visible);
    button.setAttribute('aria-label', visible ? 'Hide password' : 'Show password');
    button.setAttribute('title', visible ? 'Hide password' : 'Show password');
  });
});
// Fresh Picsum seed on each page load rotates the six-photo bento set.
const imageSeed = 'mb-' + Date.now() + '-' + Math.floor(Math.random() * 100000);
document.querySelectorAll('[data-bento]').forEach((image, index) => {
  image.src = 'https://picsum.photos/seed/' + imageSeed + '-' + index + '/640/480';
});

signupForm.addEventListener('submit', (event) => {
  event.preventDefault();
  const firstName = document.getElementById('firstName').value.trim();
  const lastName = document.getElementById('lastName').value.trim();
  const email = document.getElementById('signup-email').value.trim().toLowerCase();
  const password = document.getElementById('signup-password').value.trim();
  const error = document.getElementById('signup-error');
  error.textContent = '';
  const users = JSON.parse(localStorage.getItem('info')) || [];
  if (!firstName || !lastName || !email || !password) {
    error.textContent = 'Please complete every field.';
    return;
  }
  if (users.some((user) => user.email.toLowerCase() === email)) {
    error.textContent = 'An account with this email already exists. Please sign in.';
    document.getElementById('signin-email').value = email;
    setAuthMode('signin');
    return;
  }
  users.push({ firstName, lastName, email, password });
  localStorage.setItem('info', JSON.stringify(users));
  document.getElementById('signin-email').value = email;
  document.getElementById('signin-error').textContent = '';
  document.getElementById('signup-password').value = '';
  setAuthMode('signin');
});

signinForm.addEventListener('submit', (event) => {
  event.preventDefault();
  const email = document.getElementById('signin-email').value.trim().toLowerCase();
  const password = document.getElementById('signin-password').value.trim();
  const error = document.getElementById('signin-error');
  error.textContent = '';
  const users = JSON.parse(localStorage.getItem('info')) || [];
  const found = users.find((user) => user.email.toLowerCase() === email && user.password === password);
  if (!found) {
    error.textContent = 'That email and password do not match. Please try again.';
    return;
  }
  localStorage.setItem('currentUser', JSON.stringify(found));
  window.location.href = 'dashboard.html';
});
// New visitors always land on the sign-up side.
setAuthMode('signup');
