import { useEffect, useRef, useState, type CSSProperties } from 'react';
import { createPortal } from 'react-dom';
import { media, type MediaEntry, type MediaId } from '../content/media';

/* A photo or video place, read from the media list by id (src/content/media.ts).
   mode: 'still' a photo, or a muted clip that plays while the place is hovered or focused
         'hover' a clip that plays while its card ([data-hover]) is hovered or focused
         'player' a play button that opens the full video, with sound, in a dialog
         'loop'   a muted clip that plays by itself while on screen and replays (page openings,
                  revision of 3 December 2026)
   Until a file exists the place shows a hatched panel with its id and brief. Nothing autoplays with
   reduced motion. */
type Props = {
  id: MediaId;
  mode?: 'still' | 'hover' | 'player' | 'loop';
  ratio?: string;
  className?: string;
  label?: boolean;
  style?: CSSProperties;
};

const reduced = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches;

export function Slot({ id, mode = 'still', ratio, className = '', label = true, style }: Props) {
  const entry: MediaEntry = media[id];
  const box = useRef<HTMLDivElement>(null);
  const video = useRef<HTMLVideoElement>(null);
  const [open, setOpen] = useState(false);
  const isVideo = entry.kind === 'video' && entry.src;

  // Work-in-progress stage (3 December 2026): no video plays by itself. Every clip shows its first
  // frame and plays only while its card (or the place itself) is hovered or focused.
  useEffect(() => {
    const v = video.current;
    if (!v || reduced()) return;
    if (mode === 'loop') {
      const io = new IntersectionObserver(([e]) => (e.isIntersecting ? v.play().catch(() => {}) : v.pause()), { threshold: 0.15 });
      io.observe(v);
      return () => io.disconnect();
    }
    if (mode === 'still' || mode === 'hover') {
      const host = box.current?.closest<HTMLElement>('[data-hover]') ?? box.current;
      if (!host) return;
      const play = () => v.play().catch(() => {});
      const stop = () => v.pause();
      host.addEventListener('pointerenter', play);
      host.addEventListener('pointerleave', stop);
      host.addEventListener('focusin', play);
      host.addEventListener('focusout', stop);
      return () => {
        host.removeEventListener('pointerenter', play);
        host.removeEventListener('pointerleave', stop);
        host.removeEventListener('focusin', play);
        host.removeEventListener('focusout', stop);
      };
    }
    return undefined;
  }, [mode, entry.src]);

  const filled = Boolean(entry.src || entry.poster);

  return (
    <div ref={box} className={`slot slot--${entry.kind}${filled ? ' is-filled' : ''} ${className}`} style={{ ...(ratio ? { aspectRatio: ratio } : {}), ...style }}>
      {isVideo && mode !== 'player' ? (
        <video
          ref={video}
          src={mode === 'loop' ? entry.src : `${entry.src}#t=0.1`}
          poster={entry.poster}
          muted
          loop
          playsInline
          preload={mode === 'loop' ? 'auto' : 'metadata'}
          aria-hidden="true"
          tabIndex={-1}
        />
      ) : entry.poster ? (
        <img src={entry.poster} alt="" loading="lazy" />
      ) : null}

      {label ? (
        <span className="slot__label mono" aria-hidden="true">
          <span className="slot__kind">
            {entry.kind === 'video' ? '▶ Video' : '◻ Photo'}
            {entry.kind === 'video' ? ` · ${mode === 'player' ? 'click to play' : 'plays on hover'}` : ''}
          </span>
          <span className="slot__id">{id}</span>
          {!filled ? <span className="slot__brief">{entry.label}</span> : null}
        </span>
      ) : null}

      {mode === 'player' ? (
        <>
          <button type="button" className="slot__play" onClick={() => setOpen(true)} aria-label={`Play video: ${entry.label}`}>
            <span aria-hidden="true">▶</span>
          </button>
          <Player open={open} onClose={() => setOpen(false)} entry={entry} id={id} />
        </>
      ) : null}
    </div>
  );
}

function Player({ open, onClose, entry, id }: { open: boolean; onClose: () => void; entry: MediaEntry; id: string }) {
  const ref = useRef<HTMLDialogElement>(null);
  useEffect(() => {
    const d = ref.current;
    if (!d) return;
    if (open && !d.open) d.showModal();
    if (!open && d.open) d.close();
  }, [open]);

  return createPortal(
    <dialog ref={ref} className="player" aria-label={entry.label} onClose={onClose} onClick={(e) => e.target === ref.current && onClose()}>
      <div className="player__frame">
        {open && entry.src ? (
          <video src={entry.src} poster={entry.poster} controls autoPlay playsInline />
        ) : (
          <div className="player__empty">
            <span className="mono">The full video plays here</span>
            <strong>{entry.label}</strong>
            <span className="mono">{id}</span>
          </div>
        )}
        <button type="button" className="player__close" onClick={onClose} aria-label="Close video">
          ✕
        </button>
      </div>
    </dialog>,
    document.body,
  );
}
