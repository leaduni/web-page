/**
 * Secciones del panel ocultas por ahora, también en la web. Sus datos se conservan.
 * `aliados` son solo los logos: el apartado de Únete y la página /aliados se siguen viendo.
 * Para volver a mostrar una, quítala de la lista.
 */
const ocultas: readonly string[] = ['aliados', 'preguntas'];

export const estaOculta = (seccion: string) => ocultas.includes(seccion);
