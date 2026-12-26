/** Comportamiento de los formularios del panel en el navegador. */
let contador = Date.now();

document.addEventListener('click', (e) => {
  const boton = (e.target as Element).closest('[data-anadir], [data-quitar]');
  if (!boton) return;
  if (boton.hasAttribute('data-quitar')) return boton.closest('[data-fila]')!.remove();
  const lista = boton.closest('[data-lista]')!;
  const html = lista.querySelector('template')!.innerHTML.replaceAll('__i__', String(contador++));
  lista.querySelector('[data-filas]')!.insertAdjacentHTML('beforeend', html);
});

// Reduce las fotos grandes antes de subirlas. La web genera sus tamaños WebP al construirse.
document.addEventListener('change', async (e) => {
  const campo = e.target as HTMLInputElement;
  const archivo = campo.type === 'file' ? campo.files?.[0] : undefined;
  if (!archivo) return;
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
    if (!confirm('¿Borrar? No se puede deshacer.')) e.preventDefault();
    return;
  }
  const peso = [...form.querySelectorAll<HTMLInputElement>('input[type="file"]')]
    .flatMap((c) => [...(c.files ?? [])])
    .reduce((total, f) => total + f.size, 0);
  if (peso > 5 * 1024 * 1024) {
    e.preventDefault();
    alert('Las fotos pesan demasiado juntas. Guarda con menos fotos y añade el resto después.');
  }
});
