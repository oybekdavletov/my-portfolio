
import React from 'react';
import { Project, Skill } from './types';
import { 
  Code2, 
  Cpu, 
  Globe, 
  Layers, 
  Layout, 
  Database, 
  Smartphone, 
  Zap, 
  Palette,
  Wind
} from 'lucide-react';

export const PROJECTS: Project[] = [
  {
    id: 1,
    title: "Metaverse Dashboard",
    description: "A futuristic 3D control panel for decentralized assets using WebGL.",
    image: "https://picsum.photos/seed/meta/800/600",
    tags: ["React", "Three.js", "GSAP"],
    link: "https://threejs.org/"
  },
  {
    id: 2,
    title: "AI Image Generator",
    description: "Cloud-native application that generates stunning visuals using stable diffusion.",
    image: "https://picsum.photos/seed/ai/800/600",
    tags: ["Next.js", "OpenAI", "Tailwind"],
    link: "https://openai.com/dall-e-3"
  },
  {
    id: 3,
    title: "Eco-Tech Marketplace",
    description: "Interactive 3D product viewer for sustainable gadgets.",
    image: "https://picsum.photos/seed/eco/800/600",
    tags: ["Typescript", "Redux", "Framer"],
    link: "https://www.apple.com/environment/"
  },
  {
    id: 7,
    title: "Cyber-Neon Racer",
    description: "High-octane arcade racing game with synthwave aesthetics and real-time physics.",
    image: "https://images.unsplash.com/photo-1550745165-9bc0b252726f?auto=format&fit=crop&q=80&w=800",
    tags: ["Unity", "WebGL", "C#"],
    link: "https://unity.com/"
  },
  {
    id: 8,
    title: "Shadow Blade AR",
    description: "Augmented Reality combat game featuring advanced motion tracking and procedural levels.",
    image: "https://images.unsplash.com/photo-1614850523296-d8c1af93d400?auto=format&fit=crop&q=80&w=800",
    tags: ["ARCore", "React Native", "Three.js"],
    link: "https://ar-js-org.github.io/AR.js-docs/"
  },
  {
    id: 9,
    title: "Galaxy Survival",
    description: "Multiplayer space survival game with a focus on resource management and base building.",
    image: "https://images.unsplash.com/photo-1614728263952-84ea206f99b6?auto=format&fit=crop&q=80&w=800",
    tags: ["Socket.io", "Three.js", "Node.js"],
    link: "https://threejs.org/examples/#webgl_geometry_terrain_raycast"
  },
  {
    id: 4,
    title: "Crypto Wallet VR",
    description: "Virtual Reality interface for managing digital currencies.",
    image: "https://picsum.photos/seed/crypto/800/600",
    tags: ["A-Frame", "React", "Web3"],
    link: "https://metamask.io/"
  },
  {
    id: 5,
    title: "Neural Network Viz",
    description: "Real-time visualization of high-dimensional data structures.",
    image: "https://picsum.photos/seed/neural/800/600",
    tags: ["D3.js", "Canvas", "Math"],
    link: "https://playground.tensorflow.org/"
  },
  {
    id: 6,
    title: "Hyper-Space OS",
    description: "A glassmorphic operating system concept built for the web.",
    image: "https://picsum.photos/seed/os/800/600",
    tags: ["React", "Glassmorphism", "Vite"],
    link: "https://vercel.com/"
  }
];

export const SKILLS: Skill[] = [
  { name: "Frontend", icon: "Layout", level: 95 },
  { name: "3D Graphics", icon: "Layers", level: 85 },
  { name: "AI Integration", icon: "Cpu", level: 90 },
  { name: "Optimization", icon: "Zap", level: 88 },
  { name: "UI/UX", icon: "Palette", level: 92 },
  { name: "Backend", icon: "Database", level: 80 },
];

export const ICON_MAP: Record<string, React.ReactNode> = {
  Layout: <Layout size={24} />,
  Layers: <Layers size={24} />,
  Cpu: <Cpu size={24} />,
  Zap: <Zap size={24} />,
  Palette: <Palette size={24} />,
  Database: <Database size={24} />,
};
