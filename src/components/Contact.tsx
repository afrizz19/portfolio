import { useState } from 'react';
import { MdArrowOutward, MdCheck, MdContentCopy, MdEmail } from 'react-icons/md';
import { CONTACT_LINKS, PROFILE } from '../data/portfolio';

type CopyStatus = 'idle' | 'copied' | 'error';

async function copyText(value: string): Promise<boolean> {
  if (navigator.clipboard && window.isSecureContext) {
    try {
      await navigator.clipboard.writeText(value);
      return true;
    } catch {
      return false;
    }
  }

  try {
    const textarea = document.createElement('textarea');
    textarea.value = value;
    textarea.setAttribute('readonly', '');
    textarea.style.position = 'fixed';
    textarea.style.left = '-9999px';
    document.body.appendChild(textarea);
    textarea.select();
    const ok = document.execCommand('copy');
    document.body.removeChild(textarea);
    return ok;
  } catch {
    return false;
  }
}

const Contact = () => {
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [status, setStatus] = useState<CopyStatus>('idle');

  const handleCopy = async (id: string, value: string) => {
    const ok = await copyText(value);
    setCopiedId(id);
    setStatus(ok ? 'copied' : 'error');
    window.setTimeout(() => {
      setCopiedId((current) => (current === id ? null : current));
      setStatus('idle');
    }, 2200);
  };

  return (
    <section
      id="contact"
      aria-labelledby="contact-heading"
      className="border-t border-[#272b36] py-16 sm:py-24"
    >
      <div className="mx-auto grid max-w-6xl grid-cols-1 gap-12 px-4 sm:px-6 lg:grid-cols-12 lg:gap-12 lg:px-8">
        <div className="lg:col-span-5">
          <p className="font-mono text-xs font-medium text-[#e8a838]">05</p>
          <h2
            id="contact-heading"
            className="mt-2 font-display text-3xl font-bold tracking-tight text-[#f3f4f6] sm:text-4xl"
          >
            Contact
          </h2>
          <p className="mt-4 text-base leading-relaxed text-[#a1a8b8]">
            {PROFILE.availability}. Email is the fastest way to reach me for project inquiries,
            bug reports, or open-source discussions.
          </p>

          <div className="mt-6 flex flex-wrap gap-3">
            <a
              href={`mailto:${PROFILE.email}`}
              className="inline-flex min-h-11 items-center gap-2 rounded-md bg-[#e8a838] px-5 py-2.5 text-sm font-semibold text-[#0a0b0e] transition-colors hover:bg-[#f2ba52]"
            >
              <MdEmail aria-hidden="true" className="h-4 w-4" />
              <span>Send Email</span>
            </a>

            <button
              type="button"
              onClick={() => handleCopy('email', PROFILE.email)}
              className="inline-flex min-h-11 items-center gap-2 rounded-md border border-[#61697c] bg-[#12141a] px-4 py-2.5 text-sm font-medium text-[#f3f4f6] transition-colors hover:border-[#e8a838] hover:text-[#e8a838]"
            >
              {copiedId === 'email' && status === 'copied' ? (
                <>
                  <MdCheck aria-hidden="true" className="h-4 w-4 text-[#e8a838]" />
                  <span>Email copied</span>
                </>
              ) : (
                <>
                  <MdContentCopy aria-hidden="true" className="h-4 w-4" />
                  <span>Copy email</span>
                </>
              )}
            </button>
          </div>

          <p className="mt-3 font-mono text-xs text-[#a1a8b8]">{PROFILE.email}</p>

          <div aria-live="polite" className="mt-2 min-h-5 text-xs text-[#e8a838]">
            {copiedId && status === 'copied' && `Copied ${copiedId === 'email' ? PROFILE.email : PROFILE.discord} to clipboard.`}
            {copiedId && status === 'error' && 'Clipboard access was blocked. Copy the value manually.'}
          </div>
        </div>

        <div className="lg:col-span-7">
          <ul className="divide-y divide-[#272b36] border-y border-[#272b36]">
            {CONTACT_LINKS.map((item) => (
              <li key={item.id}>
                {item.href ? (
                  <a
                    href={item.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group flex min-h-16 items-center justify-between gap-4 py-3 transition-colors hover:text-[#e8a838]"
                  >
                    <div className="min-w-0">
                      <span className="block font-display text-base font-semibold text-[#f3f4f6] group-hover:text-[#e8a838]">
                        {item.label}
                      </span>
                      <span className="block truncate text-sm text-[#a1a8b8]">{item.value}</span>
                    </div>
                    <MdArrowOutward
                      aria-hidden="true"
                      className="h-5 w-5 shrink-0 text-[#a1a8b8] transition-colors group-hover:text-[#e8a838]"
                    />
                  </a>
                ) : (
                  <div className="flex min-h-16 flex-wrap items-center justify-between gap-4 py-3">
                    <div className="min-w-0">
                      <span className="block font-display text-base font-semibold text-[#f3f4f6]">
                        {item.label}
                      </span>
                      <span className="block text-sm text-[#a1a8b8]">
                        {item.value}
                        {item.note ? ` (${item.note})` : ''}
                      </span>
                    </div>
                    <button
                      type="button"
                      onClick={() => handleCopy(item.id, item.copyValue ?? item.value)}
                      className="inline-flex min-h-11 items-center gap-2 rounded-md border border-[#61697c] bg-[#12141a] px-3.5 py-2 text-xs font-medium text-[#f3f4f6] transition-colors hover:border-[#e8a838] hover:text-[#e8a838]"
                    >
                      {copiedId === item.id && status === 'copied' ? (
                        <>
                          <MdCheck aria-hidden="true" className="h-4 w-4 text-[#e8a838]" />
                          <span>Copied</span>
                        </>
                      ) : (
                        <>
                          <MdContentCopy aria-hidden="true" className="h-4 w-4" />
                          <span>Copy handle</span>
                        </>
                      )}
                    </button>
                  </div>
                )}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
};

export default Contact;
