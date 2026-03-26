// ─── Vanta — Entry point ───
import '../sass/styles.scss';
import { initAuth, isAuthenticated, logout } from './js/auth.js';
import { initModal } from './js/modal.js';
import { initNav, switchView } from './js/nav.js';
import { loadUsuarios, initNuevoUsuario } from './js/usuarios.js';
import { loadProductos, initNuevoProducto } from './js/productos.js';

const loginScreen    = document.getElementById('login-screen');
const dashboardScreen = document.getElementById('dashboard-screen');

// ─── Mostrar dashboard ───
function showDashboard() {
  loginScreen.style.display    = 'none';
  dashboardScreen.style.display = 'grid';

  initModal();
  initNav(onViewChange);
  loadStats();

  // botón cerrar sesión
  document.getElementById('logout-btn').addEventListener('click', () => {
    logout();
    dashboardScreen.style.display = 'none';
    loginScreen.style.display     = 'flex';
  });

  // botón "Nuevo" — delega según la vista activa
  document.getElementById('new-btn').addEventListener('click', () => {
    const activeItem = document.querySelector('.sidebar__item.active');
    const view = activeItem?.dataset.view;
    if (view === 'usuarios')  initNuevoUsuario();
    if (view === 'productos') initNuevoProducto();
  });
}

// ─── Callback al cambiar de vista ───
function onViewChange(view) {
  if (view === 'usuarios')  loadUsuarios();
  if (view === 'productos') loadProductos();
}

// ─── Stats del overview ───
async function loadStats() {
  const [usuarios, productos] = await Promise.allSettled([
    loadUsuarios(),
    loadProductos(),
  ]);

  const statU = document.getElementById('stat-usuarios');
  const statP = document.getElementById('stat-productos');

  if (statU) statU.textContent = usuarios.status === 'fulfilled' ? usuarios.value ?? '—' : '—';
  if (statP) statP.textContent = productos.status === 'fulfilled' ? productos.value ?? '—' : '—';

  // trigger reveal en stat cards
  document.querySelectorAll('.reveal').forEach(el => el.classList.add('visible'));
}

// ─── Init ───
document.addEventListener('DOMContentLoaded', () => {
  if (isAuthenticated()) {
    showDashboard();
  } else {
    initAuth(showDashboard);
  }
});
