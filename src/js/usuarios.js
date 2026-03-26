// ─── Módulo de usuarios ───
import { apiUsuarios } from './api.js';
import { openModal, closeModal } from './modal.js';
import { showToast } from './toast.js';

export async function loadUsuarios() {
  const tbody = document.getElementById('usuarios-tbody');
  if (!tbody) return;

  tbody.innerHTML = '<tr><td colspan="4" style="color:var(--color-gray-mid);padding:24px 16px;">Cargando...</td></tr>';

  try {
    const usuarios = await apiUsuarios.getAll();
    renderUsuarios(usuarios);
    return usuarios.length;
  } catch (err) {
    tbody.innerHTML = `<tr><td colspan="4" style="color:var(--color-danger);padding:24px 16px;">${err.message}</td></tr>`;
    return 0;
  }
}

function renderUsuarios(usuarios) {
  const tbody = document.getElementById('usuarios-tbody');
  if (!usuarios.length) {
    tbody.innerHTML = '<tr><td colspan="4" style="color:var(--color-gray-mid);padding:24px 16px;">Sin usuarios registrados</td></tr>';
    return;
  }

  tbody.innerHTML = usuarios.map(u => `
    <tr>
      <td style="color:var(--color-gray-mid)">#${u.id}</td>
      <td>${u.nombre}</td>
      <td>${u.edad}</td>
      <td>
        <div class="data-table__actions">
          <button class="btn btn--ghost btn--sm" onclick="editUsuario(${u.id}, '${u.nombre}', ${u.edad})">Editar</button>
          <button class="btn btn--danger btn--sm" onclick="deleteUsuario(${u.id})">Eliminar</button>
        </div>
      </td>
    </tr>
  `).join('');
}

export function initNuevoUsuario() {
  openModal({
    title: 'Nuevo usuario',
    bodyHTML: `
      <div class="form-group">
        <label>Nombre</label>
        <input type="text" id="modal-nombre" placeholder="Ej: Ana García" />
      </div>
      <div class="form-group">
        <label>Edad</label>
        <input type="number" id="modal-edad" placeholder="Ej: 28" min="1" max="120" />
      </div>
    `,
    onSubmit: async () => {
      const nombre = document.getElementById('modal-nombre').value.trim();
      const edad   = parseInt(document.getElementById('modal-edad').value);
      if (!nombre || !edad) return;

      try {
        await apiUsuarios.create({ nombre, edad });
        closeModal();
        showToast('Usuario creado correctamente');
        loadUsuarios();
      } catch (err) {
        showToast(err.message, 'error');
      }
    },
  });
}

// expuestos al HTML como globales
window.editUsuario = (id, nombre, edad) => {
  openModal({
    title: 'Editar usuario',
    bodyHTML: `
      <div class="form-group">
        <label>Nombre</label>
        <input type="text" id="modal-nombre" value="${nombre}" />
      </div>
      <div class="form-group">
        <label>Edad</label>
        <input type="number" id="modal-edad" value="${edad}" min="1" max="120" />
      </div>
    `,
    onSubmit: async () => {
      const nuevoNombre = document.getElementById('modal-nombre').value.trim();
      const nuevaEdad   = parseInt(document.getElementById('modal-edad').value);
      if (!nuevoNombre || !nuevaEdad) return;

      try {
        await apiUsuarios.update(id, { nombre: nuevoNombre, edad: nuevaEdad });
        closeModal();
        showToast('Usuario actualizado');
        loadUsuarios();
      } catch (err) {
        showToast(err.message, 'error');
      }
    },
  });
};

window.deleteUsuario = async (id) => {
  if (!confirm('¿Eliminar este usuario?')) return;
  try {
    await apiUsuarios.delete(id);
    showToast('Usuario eliminado');
    loadUsuarios();
  } catch (err) {
    showToast(err.message, 'error');
  }
};
