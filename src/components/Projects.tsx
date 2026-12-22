import { useMemo, useState } from 'react';
import { motion } from 'framer-motion';
import { FaGithub, FaPause, FaPlay } from 'react-icons/fa';
import { MdArrowOutward } from 'react-icons/md';
import {
  PROJECTS,
  type ProjectCategory,
  type ProjectItem,
  type ProjectLink,
} from '../data/portfolio';
import { assetUrl } from '../utils/asset';

type FilterValue = 'All' | ProjectCategory;

const FILTER_OPTIONS: FilterValue[] = ['All', 'Android', 'Desktop', 'Web'];

function getInitialReducedMotion(): boolean {
  if (typeof window === 'undefined' || !window.matchMedia) return false;
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
}

const LinkRow = ({ links }: { links: ProjectLink[] }) => (
  <div className="flex flex-wrap gap-3">
    {links.map((link) => {
      const isSource = link.label === 'Source Code';
      return (
        <a
          key={link.href}
          href={link.href}
          target="_blank"
          rel="noopener noreferrer"
          className={
            link.variant === 'primary'
              ? 'inline-flex min-h-11 items-center gap-2 rounded-md bg-[#e8a838] px-4 py-2 text-sm font-semibold text-[#0a0b0e] transition-colors hover:bg-[#f2ba52]'
              : 'inline-flex min-h-11 items-center gap-2 rounded-md border border-[#61697c] bg-[#12141a] px-4 py-2 text-sm font-medium text-[#f3f4f6] transition-colors hover:border-[#e8a838] hover:text-[#e8a838]'
          }
        >
          {isSource ? (
            <FaGithub aria-hidden="true" className="h-4 w-4" />
          ) : (
            <MdArrowOutward aria-hidden="true" className="h-4 w-4" />
          )}
          <span>{link.label}</span>
        </a>
      );
    })}
  </div>
);

const StackList = ({ stack }: { stack: string[] }) => (
  <ul className="flex flex-wrap gap-2" aria-label="Technologies used">
    {stack.map((tech) => (
      <li
        key={tech}
        className="rounded border border-[#272b36] bg-[#0a0b0e] px-2.5 py-1 font-mono text-xs text-[#a1a8b8]"
      >
        {tech}
      </li>
    ))}
  </ul>
);

const StatusBarMedia = ({ project }: { project: ProjectItem }) => {
  const [paused, setPaused] = useState<boolean>(getInitialReducedMotion);
  const [imgError, setImgError] = useState(false);

  const animated = project.animatedImage;
  const fallback = project.staticFallbackImage;
  if (!animated || !fallback) return null;

  return (
    <div className="flex h-full flex-col justify-between gap-4 rounded-md border border-[#272b36] bg-[#0a0b0e] p-4 sm:p-5">
      <div className="flex flex-1 items-center justify-center rounded border border-[#272b36] bg-[#12141a] p-4">
        {imgError ? (
          <p className="text-center text-sm text-[#a1a8b8]">
            Preview image could not be loaded. View screenshots in the GitHub repository.
          </p>
        ) : paused ? (
          <img
            src={assetUrl(fallback.path)}
            width={fallback.width}
            height={fallback.height}
            alt={fallback.alt}
            loading="lazy"
            onError={() => setImgError(true)}
            className="mx-auto max-h-72 w-auto rounded object-contain"
          />
        ) : (
          <img
            src={assetUrl(animated.path)}
            width={animated.width}
            height={animated.height}
            alt={animated.alt}
            loading="lazy"
            onError={() => setImgError(true)}
            className="h-auto w-full rounded object-contain"
          />
        )}
      </div>

      <div className="flex flex-wrap items-center justify-between gap-3">
        <p className="text-xs text-[#a1a8b8]">
          {paused ? 'Static settings screen shown.' : 'Live status bar capture (looping GIF).'}
        </p>
        <button
          type="button"
          onClick={() => {
            setImgError(false);
            setPaused((prev) => !prev);
          }}
          aria-pressed={paused}
          className="inline-flex min-h-11 items-center gap-2 rounded-md border border-[#61697c] bg-[#12141a] px-3.5 py-2 text-xs font-medium text-[#f3f4f6] transition-colors hover:border-[#e8a838] hover:text-[#e8a838]"
        >
          {paused ? (
            <>
              <FaPlay aria-hidden="true" className="h-3 w-3" />
              <span>Play demo GIF</span>
            </>
          ) : (
            <>
              <FaPause aria-hidden="true" className="h-3 w-3" />
              <span>Pause animation</span>
            </>
          )}
        </button>
      </div>
    </div>
  );
};

const SafeProjectImage = ({
  project,
  className,
}: {
  project: ProjectItem;
  className: string;
}) => {
  const [failed, setFailed] = useState(false);
  if (!project.image) return null;

  if (failed) {
    return (
      <div className="flex h-full min-h-36 items-center justify-center rounded border border-[#272b36] bg-[#0a0b0e] p-4 text-center text-sm text-[#a1a8b8]">
        Preview unavailable. Check the repository for screenshots.
      </div>
    );
  }

  return (
    <img
      src={assetUrl(project.image.path)}
      width={project.image.width}
      height={project.image.height}
      alt={project.image.alt}
      loading="lazy"
      onError={() => setFailed(true)}
      className={className}
    />
  );
};

const FlagshipCard = ({ project }: { project: ProjectItem }) => (
  <motion.article
    initial={{ opacity: 0, y: 16 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true, amount: 0.2 }}
    transition={{ duration: 0.35, ease: 'easeOut' }}
    className="grid grid-cols-1 gap-8 rounded-lg border border-[#272b36] bg-[#12141a] p-6 sm:p-8 lg:grid-cols-12 lg:items-stretch"
  >
    <div className="flex flex-col justify-between gap-6 lg:col-span-6">
      <div>
        <div className="flex items-center justify-between gap-4">
          <span className="font-mono text-xs font-medium text-[#e8a838]">
            Flagship / {project.category}
          </span>
        </div>
        <h3 className="mt-3 font-display text-2xl font-bold tracking-tight text-[#f3f4f6] sm:text-3xl">
          {project.title}
        </h3>
        <p className="mt-4 text-base leading-relaxed text-[#a1a8b8]">{project.summary}</p>
        <div className="mt-6">
          <StackList stack={project.stack} />
        </div>
      </div>

      <LinkRow links={project.links} />
    </div>

    <div className="lg:col-span-6">
      {project.metrics ? (
        <div className="flex h-full flex-col justify-between gap-5 rounded-md border border-[#272b36] bg-[#0a0b0e] p-5">
          <div>
            <p className="font-mono text-xs text-[#a1a8b8]">Measured results</p>
            <dl className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2">
              {project.metrics.map((metric) => (
                <div
                  key={metric.label}
                  className="rounded border border-[#272b36] bg-[#12141a] p-4"
                >
                  <dt className="text-xs font-medium text-[#a1a8b8]">{metric.label}</dt>
                  <dd className="mt-1 font-display text-2xl font-bold text-[#f3f4f6]">
                    {metric.value}
                  </dd>
                  <p className="mt-1 text-xs text-[#a1a8b8]">{metric.detail}</p>
                </div>
              ))}
            </dl>
          </div>
          {project.metricsNote && <p className="text-xs text-[#a1a8b8]">{project.metricsNote}</p>}
        </div>
      ) : (
        <StatusBarMedia project={project} />
      )}
    </div>
  </motion.article>
);

const FeaturedCard = ({ project }: { project: ProjectItem }) => (
  <article className="flex h-full flex-col justify-between gap-6 rounded-lg border border-[#272b36] bg-[#12141a] p-6">
    <div className="space-y-4">
      <div className="flex items-center justify-between gap-4">
        <span className="font-mono text-xs font-medium text-[#e8a838]">{project.category}</span>
      </div>
      <h3 className="font-display text-xl font-bold tracking-tight text-[#f3f4f6] sm:text-2xl">
        {project.title}
      </h3>

      {project.image && (
        <div className="overflow-hidden rounded-md border border-[#272b36] bg-[#0a0b0e] p-3">
          <SafeProjectImage
            project={project}
            className="h-auto w-full rounded object-contain"
          />
        </div>
      )}

      <p className="text-sm leading-relaxed text-[#a1a8b8] sm:text-base">{project.summary}</p>

      {project.highlights && (
        <ul className="space-y-2 border-t border-[#272b36] pt-4 text-sm text-[#f3f4f6]/90">
          {project.highlights.map((line) => (
            <li key={line} className="flex gap-2.5 leading-relaxed">
              <span aria-hidden="true" className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#e8a838]" />
              <span>{line}</span>
            </li>
          ))}
        </ul>
      )}
    </div>

    <div className="space-y-5 pt-2">
      <StackList stack={project.stack} />
      <LinkRow links={project.links} />
    </div>
  </article>
);

const ArchiveRow = ({ project }: { project: ProjectItem }) => (
  <article className="flex flex-col gap-5 py-6 sm:flex-row sm:items-center sm:justify-between">
    <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:gap-5">
      {project.image && (
        <div className="w-full shrink-0 overflow-hidden rounded border border-[#272b36] bg-[#12141a] sm:w-44">
          <SafeProjectImage
            project={project}
            className="aspect-video h-auto w-full object-cover"
          />
        </div>
      )}
      <div className="min-w-0">
        <span className="font-mono text-xs text-[#a1a8b8]">{project.category}</span>
        <h3 className="mt-1 font-display text-lg font-bold text-[#f3f4f6]">{project.title}</h3>
        <p className="mt-1.5 max-w-xl text-sm leading-relaxed text-[#a1a8b8]">{project.summary}</p>
        <div className="mt-3">
          <StackList stack={project.stack} />
        </div>
      </div>
    </div>

    <div className="shrink-0">
      <LinkRow links={project.links} />
    </div>
  </article>
);

const Projects = () => {
  const [filter, setFilter] = useState<FilterValue>('All');

  const counts = useMemo(() => {
    const map: Record<FilterValue, number> = {
      All: PROJECTS.length,
      Android: 0,
      Desktop: 0,
      Web: 0,
    };
    for (const p of PROJECTS) {
      map[p.category] += 1;
    }
    return map;
  }, []);

  const filtered = useMemo(() => {
    if (filter === 'All') return PROJECTS;
    return PROJECTS.filter((project) => project.category === filter);
  }, [filter]);

  const flagship = filtered.filter((p) => p.tier === 'flagship');
  const featured = filtered.filter((p) => p.tier === 'featured');
  const archive = filtered.filter((p) => p.tier === 'archive');

  return (
    <section
      id="projects"
      aria-labelledby="projects-heading"
      className="border-t border-[#272b36] py-16 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="font-mono text-xs font-medium text-[#e8a838]">02</p>
            <h2
              id="projects-heading"
              className="mt-2 font-display text-3xl font-bold tracking-tight text-[#f3f4f6] sm:text-4xl"
            >
              Selected Work
            </h2>
            <p className="mt-3 max-w-xl text-sm text-[#a1a8b8] sm:text-base">
              Open-source Android, Windows, and web projects from my GitHub profile.
            </p>
          </div>

          <div
            role="group"
            aria-label="Filter projects by platform"
            className="flex flex-wrap gap-2"
          >
            {FILTER_OPTIONS.map((option) => {
              const active = filter === option;
              return (
                <button
                  key={option}
                  type="button"
                  aria-pressed={active}
                  onClick={() => setFilter(option)}
                  className={`inline-flex min-h-11 items-center rounded-md border px-3.5 text-sm font-medium transition-colors ${
                    active
                      ? 'border-[#e8a838] bg-[#e8a838] text-[#0a0b0e]'
                      : 'border-[#61697c] bg-[#12141a] text-[#a1a8b8] hover:border-[#e8a838] hover:text-[#f3f4f6]'
                  }`}
                >
                  {option} ({counts[option]})
                </button>
              );
            })}
          </div>
        </div>

        {filtered.length === 0 ? (
          <div className="mt-10 rounded-lg border border-[#272b36] bg-[#12141a] p-8 text-center">
            <p className="text-base text-[#f3f4f6]">No projects match the selected filter.</p>
            <button
              type="button"
              onClick={() => setFilter('All')}
              className="mt-4 inline-flex min-h-11 items-center rounded-md bg-[#e8a838] px-4 py-2 text-sm font-semibold text-[#0a0b0e] hover:bg-[#f2ba52]"
            >
              Show all projects
            </button>
          </div>
        ) : (
          <div className="mt-10 space-y-10">
            {flagship.length > 0 && (
              <div className="space-y-6">
                {flagship.map((project) => (
                  <FlagshipCard key={project.id} project={project} />
                ))}
              </div>
            )}

            {featured.length > 0 && (
              <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
                {featured.map((project) => (
                  <FeaturedCard key={project.id} project={project} />
                ))}
              </div>
            )}

            {archive.length > 0 && (
              <div className="pt-4">
                <h3 className="font-mono text-xs font-medium text-[#a1a8b8]">Earlier Work</h3>
                <div className="mt-3 divide-y divide-[#272b36] border-y border-[#272b36]">
                  {archive.map((project) => (
                    <ArchiveRow key={project.id} project={project} />
                  ))}
                </div>
              </div>
            )}
          </div>
        )}
      </div>
    </section>
  );
};

export default Projects;
