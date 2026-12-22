import { PROFILE } from '../data/portfolio';

const Footer = () => (
  <footer className="border-t border-[#272b36] py-8">
    <div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-4 px-4 text-sm text-[#a1a8b8] sm:flex-row sm:items-center sm:px-6 lg:px-8">
      <p>&copy; {new Date().getFullYear()} {PROFILE.name}. Built with React, TypeScript, and Tailwind CSS.</p>
      <div className="flex items-center gap-6">
        <a
          href={PROFILE.portfolioRepoUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex min-h-11 items-center font-medium text-[#a1a8b8] transition-colors hover:text-[#e8a838]"
        >
          View Source
        </a>
        <a
          href="#home"
          className="inline-flex min-h-11 items-center font-medium text-[#f3f4f6] transition-colors hover:text-[#e8a838]"
        >
          Back to top
        </a>
      </div>
    </div>
  </footer>
);

export default Footer;
