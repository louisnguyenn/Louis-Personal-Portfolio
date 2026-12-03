import { ArrowLeft } from 'lucide-react';
import { Link } from 'react-router-dom';
import { projects } from '../../data/projects';
import { ScrollReveal } from '../animations/ScrollReveal';
import { ProjectGridCard } from './ProjectGridCard';

const BackLink = () => (
  <Link
    to="/"
    className="group inline-flex items-center gap-2 text-sm text-gray-500 transition-colors duration-300 hover:text-[#D4C4B0]"
  >
    <ArrowLeft
      size={16}
      className="transition-transform duration-300 group-hover:-translate-x-0.5"
    />
    Back
  </Link>
);

export const ProjectsPage = () => {
  return (
    // Breaks out of the max-w-3xl column in App.jsx so 3 cards fit per row.
    // Remove the width/left/translate classes to keep the narrow column.
    <main className="relative left-1/2 w-[calc(100vw-3rem)] max-w-5xl -translate-x-1/2 pt-24 pb-20">
      <ScrollReveal>
        <div className="mb-10">
          <BackLink />
        </div>

        <h1 className="mb-12 text-base font-medium tracking-[0.2em] text-gray-400">
          ALL PROJECTS
        </h1>
      </ScrollReveal>

      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {projects.map((project, index) => (
          <ProjectGridCard
            key={project.title}
            project={project}
            index={index}
          />
        ))}
      </div>

      <ScrollReveal>
        <div className="mt-14">
          <BackLink />
        </div>
      </ScrollReveal>
    </main>
  );
};
