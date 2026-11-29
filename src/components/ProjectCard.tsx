import { Link } from 'react-router-dom';
import { ArrowRight, Clock, MapPin } from 'lucide-react';
import { Project } from '../data/projects';

interface ProjectCardProps {
  project: Project;
}

export function ProjectCard({ project }: ProjectCardProps) {
  return (
    <article className="group bg-white border border-[#12263F]/15 rounded-sm overflow-hidden shadow-sm hover:shadow-md hover:border-[#12263F]/40 transition-all flex flex-col">
      <Link to={`/projects/${project.slug}`} className="block relative aspect-[16/10] overflow-hidden bg-[#E6ECF2]">
        <img
          src={project.heroImage}
          alt={project.heroAlt}
          loading="lazy"
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
        />
        <span className="absolute top-3 left-3 bg-[#12263F] text-[#F7F3EA] text-xs font-bold uppercase tracking-wider px-2.5 py-1 rounded-sm">
          {project.trade}
        </span>
      </Link>
      <div className="p-5 flex-1 flex flex-col justify-between">
        <div>
          <div className="flex flex-wrap items-center gap-3 text-xs font-semibold text-[#1F2937]/80 mb-2">
            <span className="inline-flex items-center gap-1">
              <MapPin className="w-3.5 h-3.5 text-[#B8382E]" aria-hidden="true" />
              {project.city}, {project.state}
            </span>
            <span className="inline-flex items-center gap-1">
              <Clock className="w-3.5 h-3.5 text-[#12263F]" aria-hidden="true" />
              {project.timeline}
            </span>
          </div>
          <h3 className="font-serif text-lg font-bold text-[#12263F] group-hover:text-[#B8382E] transition-colors leading-snug">
            <Link to={`/projects/${project.slug}`}>{project.title}</Link>
          </h3>
          <p className="mt-2 text-sm text-[#1F2937] leading-relaxed">{project.summary}</p>
        </div>
        <div className="mt-4 pt-3.5 border-t border-[#12263F]/10 flex items-center justify-between">
          <span className="text-xs font-semibold text-[#12263F] bg-[#E6ECF2] px-2 py-0.5 rounded-sm">
            {project.serviceName}
          </span>
          <Link
            to={`/projects/${project.slug}`}
            className="inline-flex items-center gap-1 text-sm font-bold text-[#B8382E] hover:text-[#12263F] transition-colors"
          >
            <span>Case Study</span>
            <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" aria-hidden="true" />
          </Link>
        </div>
      </div>
    </article>
  );
}
