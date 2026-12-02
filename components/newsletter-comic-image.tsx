'use client'

import { useEffect, useId, useRef, useState } from 'react'

type NewsletterComicImageProps = {
  src: string
  alt: string
  title: string
  variant?: 'thumb' | 'feature'
}

export function NewsletterComicImage({ src, alt, title, variant = 'thumb' }: NewsletterComicImageProps) {
  const dialogRef = useRef<HTMLDialogElement>(null)
  const labelId = useId()
  const [open, setOpen] = useState(false)

  useEffect(() => {
    const dialog = dialogRef.current
    if (!dialog) return
    if (open && !dialog.open) dialog.showModal()
    if (!open && dialog.open) dialog.close()
  }, [open])

  return (
    <>
      <button
        type="button"
        className={variant === 'feature' ? 'doc-comic-feature' : 'doc-comic-thumb'}
        onClick={() => setOpen(true)}
        aria-haspopup="dialog"
        aria-label={`View comic for ${title}`}
      >
        <img
          className={variant === 'feature' ? 'doc-art-image' : 'doc-thumb'}
          src={src}
          alt={alt || ''}
          loading="lazy"
        />
        <span className="doc-comic-hint">Click to view</span>
      </button>
      <dialog
        ref={dialogRef}
        className="doc-comic-dialog"
        aria-labelledby={labelId}
        onClose={() => setOpen(false)}
        onClick={(event) => {
          if (event.target === dialogRef.current) setOpen(false)
        }}
      >
        <div className="doc-comic-dialog-panel">
          <div className="doc-comic-dialog-bar">
            <p id={labelId}>{title}</p>
            <button type="button" className="doc-comic-close" onClick={() => setOpen(false)}>
              Close
            </button>
          </div>
          <img src={src} alt={alt || `Comic illustration for ${title}`} />
          {alt ? <p className="doc-comic-caption">{alt}</p> : null}
        </div>
      </dialog>
    </>
  )
}
