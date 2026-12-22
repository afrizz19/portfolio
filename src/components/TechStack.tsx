import type { ReactNode } from 'react';
import { FaWindows } from 'react-icons/fa';
import {
  SiAndroid,
  SiCss3,
  SiDiscord,
  SiDocker,
  SiElectron,
  SiGit,
  SiGithubactions,
  SiGnubash,
  SiGradle,
  SiHtml5,
  SiJavascript,
  SiJetpackcompose,
  SiKotlin,
  SiLinux,
  SiMysql,
  SiNextdotjs,
  SiNginx,
  SiNodedotjs,
  SiPython,
  SiReact,
  SiRust,
  SiTailwindcss,
  SiTypescript,
  SiVite,
} from 'react-icons/si';
import { TECH_GROUPS } from '../data/portfolio';

const ICON_MAP: Record<string, ReactNode> = {
  rust: <SiRust aria-hidden="true" className="h-4 w-4" />,
  kotlin: <SiKotlin aria-hidden="true" className="h-4 w-4" />,
  typescript: <SiTypescript aria-hidden="true" className="h-4 w-4" />,
  javascript: <SiJavascript aria-hidden="true" className="h-4 w-4" />,
  python: <SiPython aria-hidden="true" className="h-4 w-4" />,
  html5: <SiHtml5 aria-hidden="true" className="h-4 w-4" />,
  css3: <SiCss3 aria-hidden="true" className="h-4 w-4" />,
  react: <SiReact aria-hidden="true" className="h-4 w-4" />,
  nextjs: <SiNextdotjs aria-hidden="true" className="h-4 w-4" />,
  tailwindcss: <SiTailwindcss aria-hidden="true" className="h-4 w-4" />,
  vite: <SiVite aria-hidden="true" className="h-4 w-4" />,
  nodejs: <SiNodedotjs aria-hidden="true" className="h-4 w-4" />,
  mysql: <SiMysql aria-hidden="true" className="h-4 w-4" />,
  android: <SiAndroid aria-hidden="true" className="h-4 w-4" />,
  compose: <SiJetpackcompose aria-hidden="true" className="h-4 w-4" />,
  gradle: <SiGradle aria-hidden="true" className="h-4 w-4" />,
  electron: <SiElectron aria-hidden="true" className="h-4 w-4" />,
  windows: <FaWindows aria-hidden="true" className="h-4 w-4" />,
  docker: <SiDocker aria-hidden="true" className="h-4 w-4" />,
  nginx: <SiNginx aria-hidden="true" className="h-4 w-4" />,
  linux: <SiLinux aria-hidden="true" className="h-4 w-4" />,
  bash: <SiGnubash aria-hidden="true" className="h-4 w-4" />,
  git: <SiGit aria-hidden="true" className="h-4 w-4" />,
  githubactions: <SiGithubactions aria-hidden="true" className="h-4 w-4" />,
  discord: <SiDiscord aria-hidden="true" className="h-4 w-4" />,
};

const TechStack = () => {
  return (
    <section
      id="stack"
      aria-labelledby="stack-heading"
      className="border-t border-[#272b36] py-16 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div>
          <p className="font-mono text-xs font-medium text-[#e8a838]">03</p>
          <h2
            id="stack-heading"
            className="mt-2 font-display text-3xl font-bold tracking-tight text-[#f3f4f6] sm:text-4xl"
          >
            Tech Stack
          </h2>
          <p className="mt-3 max-w-xl text-sm text-[#a1a8b8] sm:text-base">
            Languages, frameworks, and tools used across my current repositories.
          </p>
        </div>

        <div className="mt-10 divide-y divide-[#272b36] border-y border-[#272b36]">
          {TECH_GROUPS.map((group) => (
            <div
              key={group.category}
              className="grid grid-cols-1 gap-5 py-7 md:grid-cols-12 md:items-start md:gap-8"
            >
              <div className="md:col-span-4">
                <h3 className="font-display text-lg font-semibold text-[#f3f4f6]">
                  {group.category}
                </h3>
                <p className="mt-1 text-sm text-[#a1a8b8]">{group.description}</p>
              </div>
              <ul className="flex flex-wrap gap-2.5 md:col-span-8">
                {group.items.map((item) => (
                  <li
                    key={item.name}
                    className="inline-flex items-center gap-2 rounded-md border border-[#272b36] bg-[#12141a] px-3.5 py-2 text-sm font-medium text-[#f3f4f6] transition-colors hover:border-[#e8a838]/70"
                  >
                    <span className="text-[#e8a838]">{ICON_MAP[item.iconKey]}</span>
                    <span>{item.name}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default TechStack;
