import { useEffect, useRef, type ReactNode } from 'react';

interface Props {
  id: string;
  title: string;
  open: boolean;
  onClose: () => void;
  children: ReactNode;
}

/** A pop-up on the same page (no new page), using the browser's native modal dialog. */
export default function NoticeDialog({ id, title, open, onClose, children }: Props) {
  const ref = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const d = ref.current;
    if (!d) return;
    if (open && !d.open) d.showModal();
    if (!open && d.open) d.close();
  }, [open]);

  // Keep the page behind the pop-up from scrolling.
  useEffect(() => {
    if (!open) return;
    const previous = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = previous;
    };
  }, [open]);

  return (
    <dialog
      ref={ref}
      className="ec-modal"
      aria-labelledby={`${id}-title`}
      onClose={onClose}
      // The dialog itself only receives a click when the dimmed backdrop is clicked.
      onClick={(e) => { if (e.target === e.currentTarget) onClose(); }}
    >
      <div className="ec-modal-panel">
        <div className="ec-modal-head">
          <h2 className="ec-h2" id={`${id}-title`}>{title}</h2>
          <button type="button" className="ec-modal-close" onClick={onClose} aria-label={`Close ${title}`}>
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="square" aria-hidden="true">
              <path d="M5 5l14 14M19 5L5 19" />
            </svg>
          </button>
        </div>
        <div className="ec-modal-body">{children}</div>
      </div>
    </dialog>
  );
}
