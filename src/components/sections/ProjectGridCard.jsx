import { ArrowUpRight, Github } from 'lucide-react';
import { ScrollReveal } from '../animations/ScrollReveal';

export const ProjectGridCard = ({ project, index = 0 }) => {
  return (
    <ScrollReveal
      direction="up"
      distance={24}
      duration={0.6}
      delay={(index % 3) * 0.1}
    >
      <article className="group flex h-full flex-col overflow-hidden rounded-xl border border-white/10 bg-white/[0.02] transition-colors duration-300 hover:border-white/30">
        {/* Project image */}
        {project.image && (
          <a
            href={project.liveLink || project.githubLink}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`Open ${project.title}`}
            className="block aspect-video w-full overflow-hidden border-b border-white/10 bg-white/5"
          >
            <img
              src={project.image}
              alt={project.imageAlt}
              loading="lazy"
              className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
            />
          </a>
        )}

        {/* Project content */}
        <div className="flex flex-1 flex-col p-5">
          <h3 className="text-lg font-medium text-white">
            <a
              href={project.githubLink}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 transition-colors duration-300 hover:text-[#D4C4B0]"
            >
              {project.title}

              <ArrowUpRight
                size={16}
                className="translate-y-0.5 opacity-0 transition-all duration-300 group-hover:translate-x-1 group-hover:-translate-y-0.5 group-hover:opacity-100"
              />
            </a>
          </h3>

          <p className="mt-1 text-sm text-[#D4C4B0]">{project.subtitle}</p>

          <p className="mt-3 text-sm font-light leading-relaxed text-gray-300">
            {project.description}
          </p>

          <p className="mt-4 text-xs leading-relaxed text-gray-500">
            {project.technologies.join(' · ')}
          </p>

          {/* Links pinned to the bottom so cards line up */}
          <div className="mt-auto flex items-center gap-3 pt-5">
            <a
              href={project.githubLink}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`View ${project.title} on GitHub`}
              className="flex h-9 w-9 items-center justify-center rounded-full border border-white/10 text-gray-400 transition-all duration-300 hover:border-white/30 hover:text-white"
            >
              <Github size={17} />
            </a>

            {project.liveLink && (
              <a
                href={project.liveLink}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`View ${project.title} live`}
                className="flex h-9 w-9 items-center justify-center rounded-full border border-white/10 text-gray-400 transition-all duration-300 hover:border-white/30 hover:text-white"
              >
                <ArrowUpRight size={17} />
              </a>
            )}
          </div>
        </div>
      </article>
    </ScrollReveal>
  );
};
