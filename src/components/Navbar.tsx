import { useEffect, useRef, useState } from 'react';
import { FaGithub } from 'react-icons/fa';
import { MdClose, MdMenu } from 'react-icons/md';
import { NAV_ITEMS, PROFILE } from '../data/portfolio';

const Navbar = () => {
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeId, setActiveId] = useState<string>('');
  const triggerRef = useRef<HTMLButtonElement | null>(null);

  useEffect(() => {
    const sections = NAV_ITEMS.map((item) => document.getElementById(item.id)).filter(
      (el): el is HTMLElement => el !== null
    );

    if (sections.length === 0) return;

    const updateActive = () => {
      const scrollMarker = window.innerHeight * 0.3;
      let current = '';

      for (const section of sections) {
        const rect = section.getBoundingClientRect();
        if (rect.top <= scrollMarker) {
          current = section.id;
        }
      }

      if (window.scrollY < 80) {
        current = '';
      }

      const nearBottom =
        window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 40;
      if (nearBottom) {
        current = sections[sections.length - 1].id;
      }

      setActiveId(current);
    };

    updateActive();
    window.addEventListener('scroll', updateActive, { passive: true });
    window.addEventListener('resize', updateActive, { passive: true });
    return () => {
      window.removeEventListener('scroll', updateActive);
      window.removeEventListener('resize', updateActive);
    };
  }, []);

  useEffect(() => {
    if (!menuOpen) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setMenuOpen(false);
        triggerRef.current?.focus();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [menuOpen]);

  const closeMenu = () => {
    setMenuOpen(false);
  };

  return (
    <header className="sticky top-0 z-50 border-b border-[#272b36] bg-[#0a0b0e]/95 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <a
          href="#home"
          onClick={closeMenu}
          className="inline-flex min-h-11 items-center font-display text-xl font-bold tracking-tight text-[#f3f4f6] transition-colors hover:text-[#e8a838]"
        >
          afrizz<span className="text-[#e8a838]">.</span>
        </a>

        <nav aria-label="Primary navigation" className="hidden items-center gap-1 md:flex">
          {NAV_ITEMS.map((item) => {
            const isActive = activeId === item.id;
            return (
              <a
                key={item.id}
                href={`#${item.id}`}
                aria-current={isActive ? 'true' : undefined}
                className={`inline-flex min-h-11 items-center rounded-md px-3.5 text-sm font-medium transition-colors ${
                  isActive
                    ? 'bg-[#181b23] text-[#e8a838]'
                    : 'text-[#a1a8b8] hover:bg-[#12141a] hover:text-[#f3f4f6]'
                }`}
              >
                {item.label}
              </a>
            );
          })}
          <a
            href={PROFILE.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Afrizz on GitHub"
            className="ml-2 inline-flex min-h-11 items-center gap-2 rounded-md border border-[#61697c] px-3.5 text-sm font-medium text-[#f3f4f6] transition-colors hover:border-[#e8a838] hover:text-[#e8a838]"
          >
            <FaGithub aria-hidden="true" className="h-4 w-4" />
            <span>GitHub</span>
          </a>
        </nav>

        <button
          ref={triggerRef}
          type="button"
          onClick={() => setMenuOpen((open) => !open)}
          aria-expanded={menuOpen}
          aria-controls="mobile-nav"
          className="inline-flex min-h-11 min-w-11 items-center gap-2 rounded-md border border-[#61697c] bg-[#12141a] px-3 text-sm font-medium text-[#f3f4f6] transition-colors hover:border-[#e8a838] hover:text-[#e8a838] md:hidden"
        >
          {menuOpen ? (
            <>
              <MdClose aria-hidden="true" className="h-5 w-5" />
              <span>Close</span>
            </>
          ) : (
            <>
              <MdMenu aria-hidden="true" className="h-5 w-5" />
              <span>Menu</span>
            </>
          )}
        </button>
      </div>

      {menuOpen && (
        <nav
          id="mobile-nav"
          aria-label="Mobile navigation"
          className="border-t border-[#272b36] bg-[#0a0b0e] px-4 py-3 md:hidden"
        >
          <div className="flex flex-col gap-1">
            {NAV_ITEMS.map((item) => {
              const isActive = activeId === item.id;
              return (
                <a
                  key={item.id}
                  href={`#${item.id}`}
                  onClick={closeMenu}
                  aria-current={isActive ? 'true' : undefined}
                  className={`flex min-h-11 items-center rounded-md px-3 text-base font-medium transition-colors ${
                    isActive
                      ? 'bg-[#181b23] text-[#e8a838]'
                      : 'text-[#f3f4f6] hover:bg-[#12141a] hover:text-[#e8a838]'
                  }`}
                >
                  {item.label}
                </a>
              );
            })}
            <a
              href={PROFILE.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              onClick={closeMenu}
              className="mt-2 flex min-h-11 items-center gap-2 rounded-md border border-[#61697c] bg-[#12141a] px-3 text-base font-medium text-[#f3f4f6] transition-colors hover:border-[#e8a838] hover:text-[#e8a838]"
            >
              <FaGithub aria-hidden="true" className="h-4 w-4" />
              <span>GitHub Profile</span>
            </a>
          </div>
        </nav>
      )}
    </header>
  );
};

export default Navbar;
