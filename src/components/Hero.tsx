import { motion } from 'framer-motion';
import { FaGithub } from 'react-icons/fa';
import { PROFILE, SNAPSHOT_ITEMS } from '../data/portfolio';

const Hero = () => {
  return (
    <section
      id="home"
      className="mx-auto max-w-6xl px-4 pb-16 pt-12 sm:px-6 sm:pb-24 sm:pt-20 lg:flex lg:min-h-[calc(100svh-4rem)] lg:items-center lg:px-8 lg:py-24"
    >
      <div className="grid w-full grid-cols-1 items-end gap-12 lg:grid-cols-12 lg:gap-10">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, ease: 'easeOut' }}
          className="lg:col-span-7"
        >
          <h1 className="font-display text-[clamp(2.35rem,5.2vw,4.25rem)] font-bold leading-[1.06] tracking-tight text-[#f3f4f6]">
            Afrizz builds software across Web, Desktop, and Android.
          </h1>
          <p className="mt-6 max-w-xl text-base leading-relaxed text-[#a1a8b8] sm:text-lg">
            Full-stack and software developer based in {PROFILE.location}. I work on Next.js web
            apps, native Rust desktop overlays for Windows, and Kotlin Android tools including
            LSPosed modules and offline document readers.
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-3">
            <a
              href="#projects"
              className="inline-flex min-h-11 items-center justify-center rounded-md bg-[#e8a838] px-6 py-2.5 text-sm font-semibold text-[#0a0b0e] transition-colors hover:bg-[#f2ba52] active:bg-[#d89828]"
            >
              Browse Projects
            </a>
            <a
              href="#contact"
              className="inline-flex min-h-11 items-center justify-center rounded-md border border-[#61697c] bg-[#12141a] px-6 py-2.5 text-sm font-medium text-[#f3f4f6] transition-colors hover:border-[#e8a838] hover:text-[#e8a838]"
            >
              Get in Touch
            </a>
            <a
              href={PROFILE.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-11 items-center gap-2 px-3 py-2.5 text-sm font-medium text-[#a1a8b8] transition-colors hover:text-[#f3f4f6]"
            >
              <FaGithub aria-hidden="true" className="h-4 w-4" />
              <span>github.com/afrizz19</span>
            </a>
          </div>
        </motion.div>

        <motion.aside
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, delay: 0.1, ease: 'easeOut' }}
          aria-label="Developer snapshot"
          className="rounded-lg border border-[#272b36] bg-[#12141a] p-6 sm:p-7 lg:col-span-5"
        >
          <p className="font-mono text-xs font-medium text-[#e8a838]">Snapshot</p>
          <dl className="mt-4 divide-y divide-[#272b36]">
            {SNAPSHOT_ITEMS.map((item) => (
              <div key={item.label} className="py-3.5 first:pt-0 last:pb-0">
                <dt className="text-xs font-medium text-[#a1a8b8]">{item.label}</dt>
                <dd className="mt-1 text-sm font-medium text-[#f3f4f6]">{item.value}</dd>
              </div>
            ))}
          </dl>
          <div className="mt-5 flex flex-wrap gap-x-5 gap-y-2 border-t border-[#272b36] pt-4 text-sm">
            <a
              href="https://github.com/afrizz19/DocsView/releases/tag/release"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-11 items-center font-medium text-[#e8a838] underline decoration-[#e8a838]/40 underline-offset-4 transition-colors hover:text-[#f2ba52] hover:decoration-[#f2ba52]"
            >
              Docs View release
            </a>
            <a
              href="https://github.com/afrizz19/io.github.afrizz19.statusbarlyric/releases/latest"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-11 items-center font-medium text-[#e8a838] underline decoration-[#e8a838]/40 underline-offset-4 transition-colors hover:text-[#f2ba52] hover:decoration-[#f2ba52]"
            >
              Status Bar Lyric v1.2.1
            </a>
          </div>
        </motion.aside>
      </div>
    </section>
  );
};

export default Hero;
