// 1. Load particles.js from CDN (ensure script tag in HTML head)
// 2. Initialize particle effect

particlesJS('particles-js',
  {
    "particles": {
      "number": { "value": 80 },
      "color": { "value": ["#ffffff", "#fbc2eb", "#a18cd1"] },
      "shape": { "type": "circle" },
      "opacity": { "value": 0.6 },
      "size": { "value": 3 },
      "line_linked": {
        "enable": true,
        "distance": 150,
        "color": "#ffffff",
        "opacity": 0.3,
        "width": 1
      },
      "move": {
        "enable": true,
        "speed": 2,
        "direction": "none",
        "out_mode": "bounce"
      }
    },
    "interactivity": {
      "detect_on": "canvas",
      "events": {
        "onhover": { "enable": true, "mode": "grab" },
        "onclick": { "enable": true, "mode": "push" },
        "resize": true
      },
      "modes": {
        "grab": { "distance": 200, "line_linked": { "opacity": 0.7 } },
        "push": { "particles_nb": 4 }
      }
    },
    "retina_detect": true
  }
);function showResetForm() {
  document.getElementById('login-form').style.display = 'none';
  document.getElementById('reset-form').style.display = 'block';
}

function hideResetForm() {
  document.getElementById('reset-form').style.display = 'none';
  document.getElementById('login-form').style.display = 'block';
}

function resetPassword() {
  const user = document.getElementById('rp-user').value.trim(),
        newPass = document.getElementById('rp-newpass').value,
        msg = document.getElementById('rp-msg'),
        stored = JSON.parse(localStorage.getItem('ctUser') || '{}');

  if (stored.type !== 'email' || user !== stored.u) {
    msg.textContent = 'Username not found';
    return;
  }

  stored.p = newPass;
  localStorage.setItem('ctUser', JSON.stringify(stored));
  msg.style.color = 'green';
  msg.textContent = 'Password reset successful!';

  setTimeout(() => {
    hideResetForm();
    msg.textContent = '';
  }, 2000);
}
