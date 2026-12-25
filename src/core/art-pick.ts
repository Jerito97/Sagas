/**
 * Qué archivo usar para una entidad. Los sufijos posibles son:
 *   `<id>`                    imagen cargada por el usuario
 *   `<id>--drawn`             ilustración propia hecha con scripts/art (respaldo)
 *   `<id>--spoiler[--drawn]`  variante que solo se ve con los spoilers activados
 *   `…--full`                 versión grande de cualquiera de las anteriores
 * La del usuario siempre le gana a la dibujada.
 */
export function pickArt(has: (key: string) => boolean, id: string, spoilers: boolean): string | undefined {
  const order = [...(spoilers ? [`${id}--spoiler`, `${id}--spoiler--drawn`] : []), id, `${id}--drawn`];
  return order.find(has);
}
