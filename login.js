// login.js (updated)
document.addEventListener('DOMContentLoaded', () => {
  const form = document.getElementById('loginForm');
  const usernameInput = document.getElementById('li-username');
  const passwordInput = document.getElementById('li-password');
  const errorEl     = document.getElementById('li-error');

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const stored = JSON.parse(localStorage.getItem('cybertechUser') || '{}');
    const user    = usernameInput.value.trim();
    const pass    = passwordInput.value;

    if (user === stored.username && pass === stored.password) {
      // Redirect to main page after login
      window.location.href = 'main.html';
    } else {
      errorEl.textContent = 'Invalid username or password.';
    }
  });
});