// MarketBudget combined sign-up and sign-in screen
const authStage = document.getElementById('auth-stage');
const signupForm = document.getElementById('signup-form');
const signinForm = document.getElementById('signin-form');

function showSigninAfterSignup() {
  authStage.classList.add('is-swapped');
  document.getElementById('signin-email').focus();
}
function showSignup() {
  authStage.classList.remove('is-swapped');
}
document.querySelectorAll('[data-show]').forEach((button) => {
  button.addEventListener('click', () => {
    if (button.dataset.show === 'signin') showSigninAfterSignup();
    else showSignup();
  });
});
document.querySelectorAll('.password-toggle').forEach((button) => {
  button.addEventListener('click', () => {
    const input = document.getElementById(button.dataset.target);
    const isHidden = input.type === 'password';
    input.type = isHidden ? 'text' : 'password';
    button.textContent = isHidden ? 'Hide' : 'Show';
  });
});
// A new Picsum seed is requested on every page load for a fresh background.
document.querySelector('.auth-background').style.backgroundImage =
  'url("https://picsum.photos/seed/marketbudget-' + Date.now() + '/1920/1080")';

signupForm.addEventListener('submit', (event) => {
  event.preventDefault();
  const firstName = document.getElementById('firstName').value.trim();
  const lastName = document.getElementById('lastName').value.trim();
  const email = document.getElementById('signup-email').value.trim();
  const password = document.getElementById('signup-password').value.trim();
  const error = document.getElementById('signup-error');
  error.textContent = '';
  const users = JSON.parse(localStorage.getItem('info')) || [];
  if (!firstName || !lastName || !email || !password) {
    error.textContent = 'Please complete every field.';
    return;
  }
  if (users.some((user) => user.email === email)) {
    error.textContent = 'An account with this email already exists. Please sign in.';
    showSigninAfterSignup();
    document.getElementById('signin-email').value = email;
    return;
  }
  users.push({ firstName, lastName, email, password });
  localStorage.setItem('info', JSON.stringify(users));
  document.getElementById('signin-email').value = email;
  document.getElementById('signin-error').textContent = '';
  document.getElementById('signup-password').value = '';
  showSigninAfterSignup();
});

signinForm.addEventListener('submit', (event) => {
  event.preventDefault();
  const email = document.getElementById('signin-email').value.trim();
  const password = document.getElementById('signin-password').value.trim();
  const error = document.getElementById('signin-error');
  error.textContent = '';
  const users = JSON.parse(localStorage.getItem('info')) || [];
  const found = users.find((user) => user.email === email && user.password === password);
  if (!found) {
    error.textContent = 'That email and password do not match. Try again.';
    return;
  }
  localStorage.setItem('currentUser', JSON.stringify(found));
  window.location.href = 'dashboard.html';
});