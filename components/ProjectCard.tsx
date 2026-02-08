
import React, { useState } from 'react';
import { Project } from '../types';
import { ExternalLink, Github } from 'lucide-react';

interface ProjectCardProps {
  project: Project;
}

const ProjectCard: React.FC<ProjectCardProps> = ({ project }) => {
  const [rotate, setRotate] = useState({ x: 0, y: 0 });

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const card = e.currentTarget;
    const rect = card.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const centerX = rect.width / 2;
    const centerY = rect.height / 2;
    const rotateX = (y - centerY) / 10;
    const rotateY = (centerX - x) / 10;

    setRotate({ x: rotateX, y: rotateY });
  };

  const handleMouseLeave = () => {
    setRotate({ x: 0, y: 0 });
  };

  const handleCardClick = () => {
    if (project.link && project.link !== "#") {
      window.open(project.link, '_blank', 'noopener,noreferrer');
    }
  };

  return (
    <div 
      className="group relative perspective-1000 w-full h-[400px] cursor-pointer"
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      onClick={handleCardClick}
      role="button"
      aria-label={`View project: ${project.title}`}
    >
      <div 
        className="relative w-full h-full transition-transform duration-200 ease-out preserve-3d bg-neutral-900/50 border border-neutral-800 rounded-2xl overflow-hidden backdrop-blur-sm group-hover:border-blue-500/50"
        style={{ 
          transform: `rotateX(${rotate.x}deg) rotateY(${rotate.y}deg)`,
          boxShadow: '0 25px 50px -12px rgba(0, 0, 0, 0.5)'
        }}
      >
        <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/40 to-transparent z-10" />
        
        <img 
          src={project.image} 
          alt={project.title} 
          className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
        />

        <div className="absolute bottom-0 left-0 right-0 p-6 z-20 translate-z-[50px]">
          <div className="flex gap-2 mb-3">
            {project.tags.map(tag => (
              <span key={tag} className="text-[10px] uppercase tracking-wider bg-white/10 backdrop-blur-md px-2 py-1 rounded text-white/80 border border-white/10">
                {tag}
              </span>
            ))}
          </div>
          <h3 className="text-2xl font-bold mb-2 text-white group-hover:text-blue-400 transition-colors">
            {project.title}
          </h3>
          <p className="text-sm text-neutral-400 line-clamp-2 mb-4 group-hover:text-neutral-300">
            {project.description}
          </p>
          
          <div className="flex items-center gap-4 opacity-0 translate-y-4 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-300">
            <span className="flex items-center gap-2 text-sm font-medium text-blue-400 hover:text-blue-300 transition-colors">
              <ExternalLink size={16} /> Live Demo
            </span>
            <span className="flex items-center gap-2 text-sm font-medium text-neutral-400 hover:text-white transition-colors" onClick={(e) => e.stopPropagation()}>
              <Github size={16} /> Source
            </span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProjectCard;
