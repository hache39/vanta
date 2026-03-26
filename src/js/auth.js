// ─── Autenticación (simple, sin JWT por ahora) ───
// TODO: conectar con endpoint /auth/token cuando se implemente en la API
const CREDENTIALS = { user: 'admin', pass: 'vanta2024' };

export function initAuth(onSuccess) {
  const form      = document.getElementById('login-form');
  const errorEl   = document.getElementById('login-error');
  if (!form) return;

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const user = document.getElementById('login-user').value.trim();
    const pass = document.getElementById('login-pass').value;

    if (user === CREDENTIALS.user && pass === CREDENTIALS.pass) {
      sessionStorage.setItem('vanta_auth', '1');
      errorEl.style.display = 'none';
      onSuccess();
    } else {
      errorEl.textContent = 'Credenciales incorrectas';
      errorEl.style.display = 'block';
    }
  });
}

export function isAuthenticated() {
  return sessionStorage.getItem('vanta_auth') === '1';
}

export function logout() {
  sessionStorage.removeItem('vanta_auth');
}
