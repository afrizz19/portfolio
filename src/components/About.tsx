import { DOMAINS, PROFILE } from '../data/portfolio';

const About = () => {
  return (
    <section
      id="about"
      aria-labelledby="about-heading"
      className="border-t border-[#272b36] py-16 sm:py-24"
    >
      <div className="mx-auto grid max-w-6xl grid-cols-1 gap-10 px-4 sm:px-6 lg:grid-cols-12 lg:gap-12 lg:px-8">
        <div className="lg:col-span-4">
          <p className="font-mono text-xs font-medium text-[#e8a838]">01</p>
          <h2
            id="about-heading"
            className="mt-2 font-display text-3xl font-bold tracking-tight text-[#f3f4f6] sm:text-4xl"
          >
            About
          </h2>
          <p className="mt-3 text-sm text-[#a1a8b8]">
            {PROFILE.fullName}
            <br />
            {PROFILE.role}, {PROFILE.location}
          </p>
        </div>

        <div className="lg:col-span-8">
          <div className="space-y-4 text-base leading-relaxed text-[#f3f4f6]/90 sm:text-lg">
            <p>
              I like building practical tools I actually run on my own phone and laptop. That
              started with web apps and Discord bots, then pushed into Windows desktop overlays,
              Android SystemUI hooks, and Rust cores bridged into Kotlin.
            </p>
            <p className="text-[#a1a8b8]">
              Most of my recent work sits around two areas: real-time synced lyrics across Android
              and Windows, and fast offline utilities that keep permissions and runtime overhead
              small. I am open to collaborating on open-source repositories and full-stack web
              projects.
            </p>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-x-10 gap-y-8 border-t border-[#272b36] pt-8 sm:grid-cols-2">
            {DOMAINS.map((domain) => (
              <div key={domain.title} className="min-w-0">
                <h3 className="font-display text-lg font-semibold text-[#f3f4f6]">
                  {domain.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[#a1a8b8]">{domain.description}</p>
                <p className="mt-3 font-mono text-xs text-[#e8a838]">{domain.stack}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
