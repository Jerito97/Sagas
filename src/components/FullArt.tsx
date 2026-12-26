import type { ComponentChildren } from 'preact';
import { useRef, useState } from 'preact/hooks';
import { artFor, type ArtFolder } from '../core/art';
import { useSaga } from '../app/saga-context';
import { t } from '../i18n/en';
import { Icon } from './Icon';

/** Botón que abre una imagen a pantalla completa. Un toque en la imagen la amplía; otro la vuelve a su tamaño. */
export function Zoomable({ src, alt, class: cls, children }: { src: string; alt: string; class?: string; children: ComponentChildren }) {
  const dialog = useRef<HTMLDialogElement>(null);
  const [open, setOpen] = useState(false);
  const [zoom, setZoom] = useState(false);
  return (
    <>
      <button
        class={`zoomable ${cls ?? ''}`}
        aria-label={t.viewImage(alt)}
        onClick={() => {
          setOpen(true);
          setZoom(false);
          dialog.current?.showModal();
        }}
      >
        {children}
      </button>
      <dialog
        ref={dialog}
        class={`lightbox ${zoom ? 'is-zoomed' : ''}`}
        aria-label={alt}
        onClose={() => setOpen(false)}
        onClick={(e) => e.target === e.currentTarget && dialog.current?.close()}
      >
        {open && <img src={src} alt={alt} onClick={() => setZoom(!zoom)} />}
        <button class="lightbox-close" aria-label={t.close} onClick={() => dialog.current?.close()}>
          <Icon name="close" />
        </button>
      </dialog>
    </>
  );
}

/** Imagen entera arriba de la ficha; la miniatura recortada queda para las listas. */
export function FullArt({ src, alt }: { src: string; alt: string }) {
  return (
    <figure class="detail-art hero-art">
      <Zoomable src={src} alt={alt}>
        <img src={src} alt={alt} decoding="async" />
      </Zoomable>
    </figure>
  );
}

/** La propia imagen, ampliada y desenfocada: tiñe el fondo de la ficha con sus colores. */
export function Backdrop({ folder, id }: { folder: ArtFolder; id: string }) {
  const { data, progress } = useSaga();
  const src = artFor(data.saga.id, folder, id, !!progress.spoilers);
  return src ? (
    <div class="backdrop" aria-hidden="true">
      <img src={src} alt="" />
    </div>
  ) : null;
}
