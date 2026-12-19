/** Imagen entera arriba de la ficha; la miniatura recortada queda para las listas. */
export function FullArt({ src, alt }: { src: string; alt: string }) {
  return (
    <figure class="detail-art">
      <img src={src} alt={alt} loading="lazy" decoding="async" />
    </figure>
  );
}
