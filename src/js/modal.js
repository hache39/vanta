// ─── Control del modal ───
const overlay   = () => document.getElementById('modal-overlay');
const titleEl   = () => document.getElementById('modal-title');
const bodyEl    = () => document.getElementById('modal-body');
const submitBtn = () => document.getElementById('modal-submit');

let submitHandler = null;

export function openModal({ title, bodyHTML, onSubmit }) {
  titleEl().textContent = title;
  bodyEl().innerHTML = bodyHTML;
  overlay().classList.add('open');

  // reemplazar el listener anterior
  const btn = submitBtn();
  const newBtn = btn.cloneNode(true);
  btn.parentNode.replaceChild(newBtn, btn);
  submitHandler = onSubmit;
  newBtn.addEventListener('click', () => onSubmit());
}

export function closeModal() {
  overlay().classList.remove('open');
}

export function initModal() {
  const cancelBtn = document.getElementById('modal-cancel');
  const closeBtn  = document.getElementById('modal-close');
  if (!cancelBtn || !closeBtn) return;

  cancelBtn.addEventListener('click', closeModal);
  closeBtn.addEventListener('click', closeModal);

  // cerrar al hacer click en el overlay
  overlay().addEventListener('click', (e) => {
    if (e.target === overlay()) closeModal();
  });
}
