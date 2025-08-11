function saveUser(username, password) {
  localStorage.setItem('user', JSON.stringify({ username, password }));
}

function getUser() {
  return JSON.parse(localStorage.getItem('user') || '{}');
}

function showError(element, message) {
  element.textContent = message;
}

function clearError(element) {
  element.textContent = '';
}