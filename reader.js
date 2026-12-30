/* ============================================================
   БЫСТРОЕ ПП — страницы бесплатных книг (read-01 / read-02 / read-05)
   Диалоги документов (оферта, политика) и иконки.
   ============================================================ */

'use strict';

/* ---------- Диалоги документов (оферта, политика) ---------- */

function closeDialog(dialog) {
  if (typeof dialog.close === 'function' && dialog.open) dialog.close();
  if (!document.querySelector('dialog[open]')) document.body.classList.remove('no-scroll');
}

document.querySelectorAll('[data-dialog]').forEach((btn) => {
  btn.addEventListener('click', () => {
    const dialog = document.getElementById(btn.dataset.dialog);
    if (dialog) {
      dialog.showModal();
      document.body.classList.add('no-scroll');
    }
  });
});

/* Крестики закрытия: делегирование на document — как на главной */
document.addEventListener('click', (event) => {
  const closer = event.target.closest('[data-close]');
  if (closer && closer.isConnected) closeDialog(closer.closest('dialog'));
});

document.querySelectorAll('dialog').forEach((dialog) => {
  dialog.addEventListener('click', (event) => {
    if (event.target === dialog) closeDialog(dialog);
  });
  dialog.addEventListener('close', () => {
    if (!document.querySelector('dialog[open]')) document.body.classList.remove('no-scroll');
  });
});

/* ---------- Иконки ---------- */

if (window.lucide && typeof window.lucide.createIcons === 'function') {
  window.lucide.createIcons({ attrs: { 'stroke-width': 1.75 } });
}
