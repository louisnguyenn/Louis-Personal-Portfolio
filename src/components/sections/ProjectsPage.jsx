import { useEffect } from 'react';
import { ArrowLeft } from 'lucide-react';
import { Link } from 'react-router-dom';
import { ScrollReveal } from '../animations/ScrollReveal';
import { projects } from '../../data/projects';
import { ProjectCard } from './ProjectCard';

export const ProjectsPage = () => {
  // Start at the top when arriving from the home page
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <main className="pt-24 pb-20">
      <div className="w-full px-4 sm:px-6">
        <ScrollReveal>
          <Link
            to="/"
            className="group mb-10 inline-flex items-center gap-2 text-sm text-gray-500 transition-colors duration-300 hover:text-[#D4C4B0]"
          >
            <ArrowLeft
              size={16}
              className="transition-transform duration-300 group-hover:-translate-x-0.5"
            />
            Back
          </Link>

          <h1 className="mb-12 text-base font-medium tracking-[0.2em] text-gray-400">
            ALL PROJECTS
          </h1>
        </ScrollReveal>

        <div className="border-t border-white/10">
          {projects.map((project, index) => (
            <ProjectCard key={project.title} project={project} index={index} />
          ))}
        </div>
      </div>
    </main>
  );
};
