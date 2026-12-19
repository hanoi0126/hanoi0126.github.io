import { MouseEvent, useEffect, useRef, useState } from 'react';
import { Publication } from '../../contexts/ContentContext';
import Icon from '../Icon';

interface Props {
  paper: Publication;
  mode: 'figure' | 'citation';
  onClose: () => void;
}

export default function PaperDialog({ paper, mode, onClose }: Props) {
  const dialog = useRef<HTMLDialogElement>(null);
  const viewport = useRef<HTMLDivElement>(null);
  const citation = useRef<HTMLPreElement>(null);
  const [enlarged, setEnlarged] = useState(false);
  const [copyLabel, setCopyLabel] = useState('Copy');
  const viewing = mode === 'figure';
  const { figure } = paper;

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
    if (!paper.bibtex) return;
    try {
      await navigator.clipboard.writeText(paper.bibtex);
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
      className={viewing ? 'viewer' : undefined}
      aria-labelledby="dialog-title"
      onClick={closeOnBackdrop}
      onClose={onClose}
    >
      <div className="dialog-bar">
        <span id="dialog-title">
          {viewing ? `${paper.venue} · ${figure.caption}` : `BibTeX · ${paper.links[0].label}`}
        </span>
        <div className="dialog-tools">
          {viewing ? (
            <button onClick={() => zoom()}>{enlarged ? 'Fit' : 'Zoom in'}</button>
          ) : (
            <button aria-live="polite" onClick={copyCitation}>{copyLabel}</button>
          )}
          <button className="close" aria-label="Close" onClick={() => dialog.current?.close()}>
            <Icon name="close" />
          </button>
        </div>
      </div>
      {viewing ? (
        <div ref={viewport} className={enlarged ? 'image-view enlarged' : 'image-view'}>
          <button onClick={zoom} aria-label={enlarged ? 'Fit figure' : 'Zoom in on figure'}>
            <img src={figure.src} alt={figure.alt} width={figure.width} height={figure.height} />
          </button>
        </div>
      ) : (
        <pre tabIndex={0} ref={citation}>{paper.bibtex}</pre>
      )}
    </dialog>
  );
}
