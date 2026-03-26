// ─── Navegación entre vistas ───
const views = ['overview', 'usuarios', 'productos'];
const titles = {
  overview:  'Overview',
  usuarios:  'Usuarios',
  productos: 'Productos',
};

let onViewChange = null;

export function initNav(callback) {
  onViewChange = callback;
  const items = document.querySelectorAll('.sidebar__item');

  items.forEach(item => {
    item.addEventListener('click', () => {
      const view = item.dataset.view;
      switchView(view);
    });
  });
}

export function switchView(view) {
  if (!views.includes(view)) return;

  // actualizar sidebar activo
  document.querySelectorAll('.sidebar__item').forEach(el => {
    el.classList.toggle('active', el.dataset.view === view);
  });

  // mostrar/ocultar secciones
  views.forEach(v => {
    const section = document.getElementById(`view-${v}`);
    if (section) section.style.display = v === view ? 'block' : 'none';
  });

  // actualizar título del topbar
  const titleEl = document.getElementById('topbar-title');
  if (titleEl) titleEl.textContent = titles[view] || view;

  if (onViewChange) onViewChange(view);
}
