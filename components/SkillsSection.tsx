
import React from 'react';
import { SKILLS, ICON_MAP } from '../constants';

const SkillsSection: React.FC = () => {
  return (
    <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6">
      {SKILLS.map((skill) => (
        <div 
          key={skill.name}
          className="group relative p-6 bg-neutral-900/30 border border-neutral-800/50 rounded-2xl hover:border-blue-500/40 transition-all duration-300 hover:-translate-y-2 overflow-hidden backdrop-blur-sm"
        >
          <div className="absolute -right-4 -top-4 w-16 h-16 bg-blue-500/5 rounded-full blur-2xl group-hover:bg-blue-500/10 transition-colors"></div>
          
          <div className="relative z-10 flex flex-col items-center text-center">
            <div className="w-12 h-12 flex items-center justify-center bg-neutral-800/50 border border-white/5 rounded-xl mb-4 group-hover:scale-110 transition-transform group-hover:text-blue-400">
              {ICON_MAP[skill.icon]}
            </div>
            <h4 className="font-semibold mb-1 tracking-tight text-neutral-200 group-hover:text-white">{skill.name}</h4>
            <div className="w-full bg-neutral-800/50 h-1.5 rounded-full mt-2 overflow-hidden border border-white/5">
              <div 
                className="h-full bg-gradient-to-r from-blue-600 to-indigo-400 rounded-full transition-all duration-1000 delay-300 shadow-[0_0_8px_rgba(37,99,235,0.5)]" 
                style={{ width: `${skill.level}%` }}
              />
            </div>
            <span className="text-[10px] text-neutral-500 mt-2 font-bold uppercase tracking-widest">{skill.level}% Proficiency</span>
          </div>
        </div>
      ))}
    </div>
  );
};

export default SkillsSection;
