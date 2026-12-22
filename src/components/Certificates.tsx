import { useEffect, useRef, useState } from 'react';
import { MdClose } from 'react-icons/md';
import { PiCertificate } from 'react-icons/pi';
import { CERTIFICATES, type CertificateItem } from '../data/portfolio';
import { assetUrl } from '../utils/asset';

const Certificates = () => {
  const [selected, setSelected] = useState<CertificateItem | null>(null);
  const [imageState, setImageState] = useState<'loading' | 'loaded' | 'error'>('loading');
  const dialogRef = useRef<HTMLDivElement | null>(null);
  const closeButtonRef = useRef<HTMLButtonElement | null>(null);
  const lastTriggerRef = useRef<HTMLButtonElement | null>(null);

  const openCertificate = (cert: CertificateItem, trigger: HTMLButtonElement) => {
    lastTriggerRef.current = trigger;
    setImageState('loading');
    setSelected(cert);
  };

  const closeModal = () => {
    setSelected(null);
  };

  useEffect(() => {
    if (!selected) {
      lastTriggerRef.current?.focus();
      return;
    }

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    closeButtonRef.current?.focus();

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        closeModal();
        return;
      }

      if (event.key === 'Tab') {
        const dialog = dialogRef.current;
        if (!dialog) return;

        const focusables = Array.from(
          dialog.querySelectorAll<HTMLElement>(
            'button:not([disabled]), [href], input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])'
          )
        );

        if (focusables.length <= 1) {
          event.preventDefault();
          (focusables[0] ?? dialog).focus();
          return;
        }

        const first = focusables[0];
        const last = focusables[focusables.length - 1];
        const active = document.activeElement as HTMLElement | null;

        if (event.shiftKey && (active === first || !dialog.contains(active))) {
          event.preventDefault();
          last.focus();
        } else if (!event.shiftKey && (active === last || !dialog.contains(active))) {
          event.preventDefault();
          first.focus();
        }
      }
    };

    const handleFocusIn = (event: FocusEvent) => {
      const dialog = dialogRef.current;
      if (dialog && !dialog.contains(event.target as Node)) {
        (closeButtonRef.current ?? dialog).focus();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    document.addEventListener('focusin', handleFocusIn);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
      document.removeEventListener('focusin', handleFocusIn);
    };
  }, [selected]);

  return (
    <>
      <section
        id="certificates"
        aria-labelledby="certificates-heading"
        className="border-t border-[#272b36] py-16 sm:py-24"
      >
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div>
            <p className="font-mono text-xs font-medium text-[#e8a838]">04</p>
            <h2
              id="certificates-heading"
              className="mt-2 font-display text-3xl font-bold tracking-tight text-[#f3f4f6] sm:text-4xl"
            >
              Certificates
            </h2>
            <p className="mt-3 max-w-xl text-sm text-[#a1a8b8] sm:text-base">
              Verified completions from Dicoding, freeCodeCamp, and Cisco Networking Academy. Select
              any entry to preview the certificate image.
            </p>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-3">
            {CERTIFICATES.map((cert) => (
              <button
                key={cert.id}
                type="button"
                onClick={(event) => openCertificate(cert, event.currentTarget)}
                className="group flex min-h-44 flex-col justify-between rounded-lg border border-[#61697c]/80 bg-[#12141a] p-6 text-left transition-colors hover:border-[#e8a838] hover:bg-[#181b23]"
              >
                <div>
                  <div className="flex items-start justify-between gap-3">
                    <span className="font-mono text-xs font-medium text-[#e8a838]">
                      {cert.issuer}
                    </span>
                    <PiCertificate
                      aria-hidden="true"
                      className="h-5 w-5 shrink-0 text-[#a1a8b8] transition-colors group-hover:text-[#e8a838]"
                    />
                  </div>
                  <h3 className="mt-3 font-display text-lg font-bold text-[#f3f4f6] group-hover:text-[#f3f4f6]">
                    {cert.name}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#a1a8b8]">{cert.description}</p>
                </div>

                <span className="mt-5 inline-flex text-sm font-medium text-[#e8a838] underline decoration-[#e8a838]/40 underline-offset-4 group-hover:decoration-[#e8a838]">
                  View certificate
                </span>
              </button>
            ))}
          </div>
        </div>
      </section>

      {selected && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="cert-modal-title"
          onClick={closeModal}
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#0a0b0e]/90 p-4 sm:p-6"
        >
          <div
            ref={dialogRef}
            tabIndex={-1}
            onClick={(event) => event.stopPropagation()}
            className="flex max-h-[90svh] w-full max-w-4xl flex-col overflow-hidden rounded-lg border border-[#272b36] bg-[#12141a]"
          >
            <div className="flex items-start justify-between gap-4 border-b border-[#272b36] px-5 py-4">
              <div className="min-w-0">
                <p className="font-mono text-xs text-[#e8a838]">{selected.issuer}</p>
                <h3
                  id="cert-modal-title"
                  className="mt-1 font-display text-lg font-bold text-[#f3f4f6] sm:text-xl"
                >
                  {selected.name}
                </h3>
              </div>
              <button
                ref={closeButtonRef}
                type="button"
                onClick={closeModal}
                aria-label="Close certificate preview"
                className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-md border border-[#61697c] bg-[#0a0b0e] text-[#f3f4f6] transition-colors hover:border-[#e8a838] hover:text-[#e8a838]"
              >
                <MdClose aria-hidden="true" className="h-5 w-5" />
              </button>
            </div>

            <div className="relative flex min-h-64 flex-1 items-center justify-center overflow-auto bg-[#0a0b0e] p-4 sm:p-6">
              {imageState === 'loading' && (
                <p className="absolute text-sm text-[#a1a8b8]">Loading certificate image...</p>
              )}

              {imageState === 'error' ? (
                <div className="max-w-md text-center">
                  <p className="text-base font-medium text-[#f3f4f6]">
                    Could not load this certificate image.
                  </p>
                  <p className="mt-2 text-sm text-[#a1a8b8]">
                    Close the dialog and try again, or open the file directly from the repository.
                  </p>
                </div>
              ) : (
                <img
                  src={assetUrl(selected.image.path)}
                  width={selected.image.width}
                  height={selected.image.height}
                  alt={selected.image.alt}
                  onLoad={() => setImageState('loaded')}
                  onError={() => setImageState('error')}
                  className={`max-h-[72svh] w-auto rounded object-contain transition-opacity ${
                    imageState === 'loaded' ? 'opacity-100' : 'opacity-0'
                  }`}
                />
              )}
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default Certificates;
