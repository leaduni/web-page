/** Comportamiento de los formularios del panel en el navegador. */
let contador = Date.now();

// Con la lista al lado es fácil saltar a otra ficha: avisa antes de perder lo escrito.
let sinGuardar = false;
/** Se llama al cargar y cada vez que se cambia la ficha sin recargar la página. */
export const fichaNueva = () => {
  sinGuardar = document.querySelector('form.editor[data-sin-guardar]') !== null;
};
export const puedeSalir = () => {
  if (sinGuardar && confirm('Tienes cambios sin guardar. ¿Salir sin guardarlos?')) {
    sinGuardar = false;
  }
  return !sinGuardar;
};
fichaNueva();
document.addEventListener('input', (e) => {
  if ((e.target as Element).closest('form.editor')) sinGuardar = true;
});
document.addEventListener(
  'click',
  (e) => {
    const enlace = (e.target as Element).closest<HTMLAnchorElement>('a[href]');
    if (!enlace || enlace.target || e.button !== 0) return;
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    if (!puedeSalir()) {
      e.preventDefault();
      e.stopPropagation();
    }
  },
  true,
);
window.addEventListener('beforeunload', (e) => {
  if (sinGuardar) e.preventDefault();
});

document.addEventListener('click', (e) => {
  const boton = (e.target as Element).closest('[data-anadir], [data-quitar]');
  if (!boton) return;
  if (boton.hasAttribute('data-quitar')) {
    sinGuardar = true;
    boton.closest('[data-fila]')!.remove();
    return;
  }
  const lista = boton.closest('[data-lista]')!;
  const html = lista.querySelector('template')!.innerHTML.replaceAll('__i__', String(contador++));
  const filas = lista.querySelector('[data-filas]')!;
  filas.insertAdjacentHTML('beforeend', html);
  // En una galería, el recuadro "+" abre directamente el selector de fotos.
  const fila = filas.lastElementChild!;
  if (fila.firstElementChild?.matches('[data-imagen]')) {
    fila.querySelector<HTMLInputElement>('input[type="file"]')!.click();
  } else sinGuardar = true;
});

// Si se cierra el selector sin elegir nada, no queda un recuadro vacío en la galería.
document.addEventListener('cancel', (e) => {
  const campo = e.target as HTMLInputElement;
  const fila = campo.closest('[data-fila]');
  if (campo.type !== 'file' || !fila?.firstElementChild?.matches('[data-imagen]')) return;
  const guardada = fila.querySelector<HTMLInputElement>('input[name$=".url"]')?.value;
  if (!guardada && !campo.files?.length) fila.remove();
});

// Reduce las fotos grandes antes de subirlas. La web genera sus tamaños WebP al construirse.
document.addEventListener('change', async (e) => {
  const campo = e.target as HTMLInputElement;
  const archivo = campo.type === 'file' ? campo.files?.[0] : undefined;
  if (!archivo) return;
  // Muestra la foto elegida antes de guardar.
  const bloque = campo.closest('[data-imagen]');
  if (bloque) {
    const previa = bloque.querySelector<HTMLImageElement>('.previa img')!;
    previa.src = URL.createObjectURL(archivo);
    previa.hidden = false;
    const boton = bloque.querySelector('[data-elegir]')!;
    boton.textContent = boton.textContent!.replace('Elegir', 'Cambiar');
    const quitar = bloque.querySelector<HTMLInputElement>('input[type="checkbox"]');
    if (quitar) quitar.checked = false;
  }
  const foto = await createImageBitmap(archivo);
  const escala = Math.min(1, 2000 / Math.max(foto.width, foto.height));
  if (escala === 1 && archivo.size < 1024 * 1024) return;
  const lienzo = document.createElement('canvas');
  lienzo.width = Math.round(foto.width * escala);
  lienzo.height = Math.round(foto.height * escala);
  lienzo.getContext('2d')!.drawImage(foto, 0, 0, lienzo.width, lienzo.height);
  const blob = await new Promise<Blob | null>((ok) => lienzo.toBlob(ok, 'image/webp', 0.85));
  if (!blob || blob.type !== 'image/webp') return;
  const lista = new DataTransfer();
  lista.items.add(new File([blob], 'foto.webp', { type: blob.type }));
  campo.files = lista.files;
});

document.addEventListener('submit', (e) => {
  const form = e.target as HTMLFormElement;
  if (form.hasAttribute('data-borrar')) {
    if (confirm('¿Borrar? No se puede deshacer.')) sinGuardar = false;
    else e.preventDefault();
    return;
  }
  const peso = [...form.querySelectorAll<HTMLInputElement>('input[type="file"]')]
    .flatMap((c) => [...(c.files ?? [])])
    .reduce((total, f) => total + f.size, 0);
  if (peso > 5 * 1024 * 1024) {
    e.preventDefault();
    alert('Las fotos pesan demasiado juntas. Guarda con menos fotos y añade el resto después.');
  } else if (form.matches('.editor')) {
    sinGuardar = false;
  }
});
