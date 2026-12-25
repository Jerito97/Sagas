import type { ComponentChildren } from 'preact';
import { useRef, useState } from 'preact/hooks';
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
    <figure class="detail-art">
      <Zoomable src={src} alt={alt}>
        <img src={src} alt={alt} decoding="async" />
      </Zoomable>
    </figure>
  );
}
