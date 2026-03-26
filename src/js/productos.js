// ─── Módulo de productos ───
import { apiProductos } from './api.js';
import { openModal, closeModal } from './modal.js';
import { showToast } from './toast.js';

export async function loadProductos() {
  const tbody = document.getElementById('productos-tbody');
  if (!tbody) return;

  tbody.innerHTML = '<tr><td colspan="5" style="color:var(--color-gray-mid);padding:24px 16px;">Cargando...</td></tr>';

  try {
    const productos = await apiProductos.getAll();
    renderProductos(productos);
    return productos.length;
  } catch (err) {
    tbody.innerHTML = `<tr><td colspan="5" style="color:var(--color-danger);padding:24px 16px;">${err.message}</td></tr>`;
    return 0;
  }
}

function renderProductos(productos) {
  const tbody = document.getElementById('productos-tbody');
  if (!productos.length) {
    tbody.innerHTML = '<tr><td colspan="5" style="color:var(--color-gray-mid);padding:24px 16px;">Sin productos en catálogo</td></tr>';
    return;
  }

  tbody.innerHTML = productos.map(p => `
    <tr>
      <td style="color:var(--color-gray-mid)">#${p.id}</td>
      <td>${p.nombre}</td>
      <td style="color:var(--color-gold)">$${Number(p.precio).toFixed(2)}</td>
      <td>${p.stock}</td>
      <td>
        <div class="data-table__actions">
          <button class="btn btn--ghost btn--sm" onclick="editProducto(${p.id}, '${p.nombre}', ${p.precio}, ${p.stock})">Editar</button>
          <button class="btn btn--danger btn--sm" onclick="deleteProducto(${p.id})">Eliminar</button>
        </div>
      </td>
    </tr>
  `).join('');
}

export function initNuevoProducto() {
  openModal({
    title: 'Nuevo producto',
    bodyHTML: `
      <div class="form-group">
        <label>Nombre</label>
        <input type="text" id="modal-nombre" placeholder="Ej: Camiseta negra" />
      </div>
      <div class="form-group">
        <label>Precio</label>
        <input type="number" id="modal-precio" placeholder="Ej: 29.99" min="0" step="0.01" />
      </div>
      <div class="form-group">
        <label>Stock</label>
        <input type="number" id="modal-stock" placeholder="Ej: 50" min="0" />
      </div>
    `,
    onSubmit: async () => {
      const nombre = document.getElementById('modal-nombre').value.trim();
      const precio = parseFloat(document.getElementById('modal-precio').value);
      const stock  = parseInt(document.getElementById('modal-stock').value);
      if (!nombre || isNaN(precio) || isNaN(stock)) return;

      try {
        await apiProductos.create({ nombre, precio, stock });
        closeModal();
        showToast('Producto creado correctamente');
        loadProductos();
      } catch (err) {
        showToast(err.message, 'error');
      }
    },
  });
}

window.editProducto = (id, nombre, precio, stock) => {
  openModal({
    title: 'Editar producto',
    bodyHTML: `
      <div class="form-group">
        <label>Nombre</label>
        <input type="text" id="modal-nombre" value="${nombre}" />
      </div>
      <div class="form-group">
        <label>Precio</label>
        <input type="number" id="modal-precio" value="${precio}" min="0" step="0.01" />
      </div>
      <div class="form-group">
        <label>Stock</label>
        <input type="number" id="modal-stock" value="${stock}" min="0" />
      </div>
    `,
    onSubmit: async () => {
      const nuevoNombre = document.getElementById('modal-nombre').value.trim();
      const nuevoPrecio = parseFloat(document.getElementById('modal-precio').value);
      const nuevoStock  = parseInt(document.getElementById('modal-stock').value);
      if (!nuevoNombre || isNaN(nuevoPrecio) || isNaN(nuevoStock)) return;

      try {
        await apiProductos.update(id, { nombre: nuevoNombre, precio: nuevoPrecio, stock: nuevoStock });
        closeModal();
        showToast('Producto actualizado');
        loadProductos();
      } catch (err) {
        showToast(err.message, 'error');
      }
    },
  });
};

window.deleteProducto = async (id) => {
  if (!confirm('¿Eliminar este producto?')) return;
  try {
    await apiProductos.delete(id);
    showToast('Producto eliminado');
    loadProductos();
  } catch (err) {
    showToast(err.message, 'error');
  }
};
