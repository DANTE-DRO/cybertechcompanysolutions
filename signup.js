document.addEventListener('DOMContentLoaded', () => {
  const form = document.getElementById('signupForm');
  const usernameInput = document.getElementById('su-username');
  const passwordInput = document.getElementById('su-password');
  const passwordStrength = document.getElementById('passwordStrength');
  const toggleBtn = document.getElementById('togglePassword');
  const errorEl = document.getElementById('su-error');

  toggleBtn.addEventListener('click', () => {
    const type = passwordInput.type === 'password' ? 'text' : 'password';
    passwordInput.type = type;
    toggleBtn.textContent = type === 'password' ? 'Show' : 'Hide';
  });

  passwordInput.addEventListener('input', () => {
    const val = passwordInput.value;
    let strength = 'weak';
    if (val.length >= 8 && /[A-Z]/.test(val) && /\d/.test(val) && /\W/.test(val)) {
      strength = 'strong';
    } else if (val.length >= 6) {
      strength = 'medium';
    }
    passwordStrength.textContent = strength;
    passwordStrength.style.color = strength === 'strong' ? '#0f0' : strength === 'medium' ? '#ff0' : '#f00';
  });

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    clearError(errorEl);

    const username = usernameInput.value.trim();
    const password = passwordInput.value;

    if (!username || !password) {
      showError(errorEl, 'Please fill out both fields.');
      return;
    }

    saveUser(username, password);
    alert('Account created! Redirecting to login…');
    window.location.href = 'login.html';
  });
});