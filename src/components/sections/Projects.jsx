import { ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { ScrollReveal } from '../animations/ScrollReveal';
import { projects } from '../../data/projects';
import { ProjectCard } from './ProjectCard';

export const Projects = () => {
  const featured = projects.filter((project) => project.featured);

  return (
    <section id="projects" className="pt-24">
      <div className="w-full px-4 sm:px-6">
        <ScrollReveal>
          <h2 className="mb-12 text-base font-medium tracking-[0.2em] text-gray-400">
            PROJECTS
          </h2>
        </ScrollReveal>

        <div className="border-t border-white/10">
          {featured.map((project, index) => (
            <ProjectCard key={project.title} project={project} index={index} />
          ))}
        </div>

        <ScrollReveal delay={0.1}>
          <div className="mt-10">
            <Link
              to="/projects"
              className="group inline-flex items-center gap-3 rounded-full border border-white/10 py-2.5 pl-5 pr-3 text-sm text-gray-400 transition-all duration-300 hover:border-white/30 hover:text-[#D4C4B0]"
            >
              See more
              <span className="flex h-7 w-7 items-center justify-center rounded-full border border-white/10 transition-all duration-300 group-hover:border-white/30">
                <ArrowRight
                  size={15}
                  className="transition-transform duration-300 group-hover:translate-x-0.5"
                />
              </span>
            </Link>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
};
