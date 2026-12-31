/** Columna de la lista: recuerda su posición y abre cada ficha al lado, sin recargar la página. */
import { fichaNueva, puedeSalir } from './panel-cliente';

const columna = document.querySelector<HTMLElement>('.columna-lista')!;
const ficha = document.querySelector<HTMLElement>('[data-ficha]')!;
const ancha = window.matchMedia('(width >= 64rem)');

// Al guardar o recargar, la lista vuelve a donde estaba y deja a la vista la ficha abierta.
const clave = `lista:${location.pathname.split('/')[2]}`;
columna.scrollTop = Number(sessionStorage.getItem(clave) ?? 0);
const abierta = columna.querySelector('.filas [aria-current]');
if (abierta) {
  const alto = columna.querySelector<HTMLElement>('.columna-cabecera')!.offsetHeight;
  const marco = columna.getBoundingClientRect();
  const fila = abierta.getBoundingClientRect();
  if (fila.top < marco.top + alto) columna.scrollTop -= marco.top + alto - fila.top;
  else if (fila.bottom > marco.bottom) columna.scrollTop += fila.bottom - marco.bottom;
}
window.addEventListener('pagehide', () => sessionStorage.setItem(clave, String(columna.scrollTop)));

let visible = location.href;
let pedido: AbortController | undefined;

function marcar(ruta: string) {
  for (const enlace of columna.querySelectorAll('a')) {
    if (enlace.pathname === ruta) enlace.setAttribute('aria-current', 'page');
    else enlace.removeAttribute('aria-current');
  }
}

async function abrir(url: string) {
  pedido?.abort();
  const { signal } = (pedido = new AbortController());
  marcar(new URL(url).pathname);
  // Mientras llega la nueva, la ficha anterior sigue a la vista pero no se puede editar.
  ficha.inert = true;
  ficha.ariaBusy = 'true';
  try {
    const respuesta = await fetch(url, { signal, headers: { 'X-Solo-Ficha': '1' } });
    const pagina = new DOMParser().parseFromString(await respuesta.text(), 'text/html');
    const nueva = pagina.querySelector('[data-ficha]');
    // Sesión vencida, registro borrado o fallo: que lo resuelva una carga normal.
    if (!respuesta.ok || respuesta.redirected || !nueva) throw new Error();
    ficha.replaceChildren(...nueva.childNodes);
    ficha.className = nueva.className;
    columna.classList.toggle('max-lg:hidden', new URL(url).pathname.split('/').length > 3);
    document.title = pagina.title;
    visible = url;
    ficha.scrollTop = 0;
    fichaNueva();
    ficha.inert = false;
    ficha.ariaBusy = null;
  } catch {
    if (!signal.aborted) location.assign(url);
  }
}

columna.addEventListener('click', (e) => {
  const enlace = (e.target as Element).closest('a');
  // En celular la lista y la ficha son pantallas distintas: navegación normal.
  if (!enlace || !ancha.matches || e.defaultPrevented || e.button !== 0) return;
  if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
  e.preventDefault();
  if (enlace.href !== location.href) history.pushState(null, '', enlace.href);
  abrir(enlace.href);
});

window.addEventListener('popstate', () => {
  if (!puedeSalir()) history.pushState(null, '', visible);
  else if (ancha.matches) abrir(location.href);
  else location.reload();
});
