import { MouseEvent, useEffect, useRef, useState } from 'react';
import { ImageDetail } from '../contexts/ContentContext';
import Icon from './Icon';
import './DetailDialog.css';

export type Detail = { title: string } & (
  | { image: ImageDetail; bibtex?: never }
  | { image?: never; bibtex: string }
);

export default function DetailDialog({ title, image, bibtex, onClose }: Detail & { onClose: () => void }) {
  const dialog = useRef<HTMLDialogElement>(null);
  const viewport = useRef<HTMLDivElement>(null);
  const citation = useRef<HTMLPreElement>(null);
  const [enlarged, setEnlarged] = useState(false);
  const [copyLabel, setCopyLabel] = useState('Copy');

  useEffect(() => {
    if (!dialog.current?.open) dialog.current?.showModal();
  }, []);

  function zoom(event?: MouseEvent<HTMLButtonElement>) {
    setEnlarged(!enlarged);
    if (enlarged || !event?.detail) return;
    // Keep the point clicked on the figure centered when zooming in.
    const box = event.currentTarget.getBoundingClientRect();
    const x = (event.clientX - box.left) / box.width;
    const y = (event.clientY - box.top) / box.height;
    requestAnimationFrame(() => {
      const view = viewport.current;
      if (!view) return;
      view.scrollLeft = x * view.scrollWidth - view.clientWidth / 2;
      view.scrollTop = y * view.scrollHeight - view.clientHeight / 2;
    });
  }

  async function copyCitation() {
    if (!bibtex) return;
    try {
      await navigator.clipboard.writeText(bibtex);
      setCopyLabel('Copied');
    } catch {
      if (!citation.current) return;
      window.getSelection()?.selectAllChildren(citation.current);
      setCopyLabel('Press Ctrl/Cmd + C');
    }
  }

  function closeOnBackdrop(event: MouseEvent<HTMLDialogElement>) {
    if (event.target !== event.currentTarget) return;
    const box = event.currentTarget.getBoundingClientRect();
    if (event.clientX < box.left || event.clientX > box.right ||
        event.clientY < box.top || event.clientY > box.bottom) {
      event.currentTarget.close();
    }
  }

  return (
    <dialog
      ref={dialog}
      className={image ? 'viewer' : undefined}
      aria-labelledby="dialog-title"
      onClick={closeOnBackdrop}
      onClose={onClose}
    >
      <div className="dialog-bar">
        <span id="dialog-title">{title}</span>
        <div className="dialog-tools">
          {image ? (
            <button onClick={() => zoom()}>{enlarged ? 'Fit' : 'Zoom in'}</button>
          ) : (
            <button aria-live="polite" onClick={copyCitation}>{copyLabel}</button>
          )}
          <button className="close" aria-label="Close" onClick={() => dialog.current?.close()}>
            <Icon name="close" />
          </button>
        </div>
      </div>
      {image ? (
        <div ref={viewport} className={enlarged ? 'image-view enlarged' : 'image-view'}>
          <button onClick={zoom} aria-label={enlarged ? 'Fit image' : 'Zoom in on image'}>
            <img src={image.src} alt={image.alt} width={image.width} height={image.height} />
          </button>
        </div>
      ) : (
        <pre tabIndex={0} ref={citation}>{bibtex}</pre>
      )}
    </dialog>
  );
}
