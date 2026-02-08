
import React, { useEffect, useState } from 'react';

const Background3D: React.FC = () => {
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      setMousePos({
        x: (e.clientX / window.innerWidth - 0.5) * 30,
        y: (e.clientY / window.innerHeight - 0.5) * 30,
      });
    };
    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  return (
    <div className="fixed inset-0 -z-10 overflow-hidden bg-[#00050a]">
      {/* Background Gradient */}
      <div className="absolute inset-0 bg-radial-gradient from-blue-900/20 via-[#000814] to-[#00050a]" />

      {/* Cinematic Scanner Line */}
      <div className="absolute inset-0 z-50 pointer-events-none overflow-hidden">
        <div className="w-full h-[1px] bg-blue-400/30 shadow-[0_0_15px_rgba(56,189,248,0.6)] absolute top-0 animate-scan" />
      </div>

      {/* Grid with Depth */}
      <div 
        className="absolute inset-0 opacity-10 transition-transform duration-1000 ease-out"
        style={{ transform: `translate(${mousePos.x * -0.3}px, ${mousePos.y * -0.3}px)` }}
      >
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#0ea5e91a_1px,transparent_1px),linear-gradient(to_bottom,#0ea5e91a_1px,transparent_1px)] bg-[size:60px_60px] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_50%,#000_70%,transparent_100%)]" />
      </div>

      {/* Main 3D Object */}
      <div className="absolute inset-0 flex items-center justify-center perspective-1000">
        <div 
          className="relative w-[600px] h-[600px] transition-transform duration-700 ease-out preserve-3d"
          style={{ transform: `rotateY(${mousePos.x}deg) rotateX(${-mousePos.y}deg)` }}
        >
          <svg viewBox="0 0 200 200" className="w-full h-full opacity-20 filter drop-shadow-[0_0_50px_rgba(37,99,235,0.4)]">
            <defs>
              <linearGradient id="mainGlow" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#0ea5e9" stopOpacity="0.8" />
                <stop offset="100%" stopColor="#2563eb" stopOpacity="0.2" />
              </linearGradient>
            </defs>
            {/* Geometric Structure */}
            <circle cx="100" cy="100" r="80" stroke="#0ea5e9" strokeWidth="0.5" fill="none" opacity="0.3" strokeDasharray="4 4" className="animate-spin-slow" />
            <path d="M100 20 L180 100 L100 180 L20 100 Z" stroke="url(#mainGlow)" strokeWidth="1" fill="none" className="animate-pulse" />
            <circle cx="100" cy="100" r="2" fill="#0ea5e9" className="animate-ping" />
          </svg>
          
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[400px] h-[400px] bg-blue-600/5 blur-[120px] rounded-full animate-pulse" />
        </div>
      </div>

      {/* Floating Starfield */}
      <div className="absolute inset-0 pointer-events-none">
        {[...Array(40)].map((_, i) => (
          <div 
            key={i}
            className="absolute bg-white rounded-full blur-[0.5px] animate-flicker"
            style={{
              width: Math.random() * 2 + 'px',
              height: Math.random() * 2 + 'px',
              left: Math.random() * 100 + '%',
              top: Math.random() * 100 + '%',
              animationDelay: Math.random() * 5 + 's',
              opacity: Math.random() * 0.4
            }}
          />
        ))}
      </div>

      <style>{`
        @keyframes scan {
          0% { top: -10%; }
          100% { top: 110%; }
        }
        .animate-scan {
          animation: scan 6s linear infinite;
        }
        @keyframes flicker {
          0%, 100% { opacity: 0.1; transform: scale(1); }
          50% { opacity: 0.6; transform: scale(1.5); }
        }
        .animate-flicker {
          animation: flicker 3s ease-in-out infinite;
        }
        .animate-spin-slow {
          animation: spin 30s linear infinite;
        }
        @keyframes spin {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }
      `}</style>
    </div>
  );
};

export default Background3D;
