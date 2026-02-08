
import React, { useEffect, useState, useRef } from 'react';
import { 
  Github, 
  ArrowRight, 
  ChevronDown, 
  Mail, 
  Phone, 
  X,
  Instagram,
  Send,
  ExternalLink,
  MessageSquare,
  Sparkles
} from 'lucide-react';
import Background3D from './components/Background3D';
import ProjectCard from './components/ProjectCard';
import SkillsSection from './components/SkillsSection';
import ChatWidget from './components/ChatWidget';
import { PROJECTS } from './constants';

type Language = 'uz' | 'en' | 'ru';

const translations = {
  en: {
    nav_about: "About",
    nav_projects: "Projects",
    nav_skills: "Skills",
    nav_contact: "Contact",
    hire_me: "Hire Me",
    hero_badge: "Next-Gen Frontend Architect",
    hero_subtitle: "Specializing in crafting high-performance 3D web experiences, neural interfaces, and futuristic digital products.",
    hero_btn: "View My Work",
    skills_title: "TECHNICAL ARSENAL",
    skills_desc: "The tools and technologies I use to bring digital visions to life.",
    projects_title: "FEATURED WORK",
    projects_desc: "A selection of my most challenging and impactful digital products.",
    contact_title: "ESTABLISH CONNECTION",
    contact_desc: "Ready to launch your next big idea? My terminal is always online.",
    form_name: "Full Name",
    form_email: "Email Address",
    form_subject: "Subject",
    form_message: "Message Content",
    form_btn: "Send Transmission",
    footer_copy: "© 2024 Oybek Davletov. Protocol Zero Enabled.",
    hire_modal_title: "Let's Collaborate",
    hire_modal_desc: "Choose a channel to reach out. I usually respond within 2 hours."
  },
  uz: {
    nav_about: "Haqida",
    nav_projects: "Loyihalar",
    nav_skills: "Ko'nikmalar",
    nav_contact: "Aloqa",
    hire_me: "Bog'lanish",
    hero_badge: "Yangi Avlod Frontend Arxitektori",
    hero_subtitle: "Yuqori samarali 3D veb-tajribalar, neyron interfeyslar va kelajak raqamli mahsulotlarini yaratishga ixtisoslashgan.",
    hero_btn: "Ishlarimni ko'rish",
    skills_title: "TEXNIK ZAXIRA",
    skills_desc: "Raqamli g'oyalarni hayotga tatbiq etish uchun foydalanadigan vositalarim.",
    projects_title: "SO'NGGI ISHLAR",
    projects_desc: "Kod va geometriya orqali raqamli chegaralarni tadqiq qilish.",
    contact_title: "ALOQA O'RNATISH",
    contact_desc: "Yangi g'oyani amalga oshirishga tayyormisiz? Men doim onlaynman.",
    form_name: "Ismingiz",
    form_email: "Emailingiz",
    form_subject: "Mavzu",
    form_message: "Xabar mazmuni",
    form_btn: "Xabarni yuborish",
    footer_copy: "© 2024 Oybek Davletov. Barcha huquqlar himoyalangan.",
    hire_modal_title: "Hamkorlik qilamiz",
    hire_modal_desc: "Menga bog'lanish uchun qulay usulni tanlang. Odatda 2 soat ichida javob beraman."
  },
  ru: {
    nav_about: "О себе",
    nav_projects: "Проекты",
    nav_skills: "Навыки",
    nav_contact: "Контакт",
    hire_me: "Связаться",
    hero_badge: "Фронтенд-архитектор нового поколения",
    hero_subtitle: "Специализируюсь на создании высокопроизводительных 3D-веб-интерфейсов и футуристических цифровых продуктов.",
    hero_btn: "Мои работы",
    skills_title: "ТЕХНИЧЕСКИЙ АРСЕНАЛ",
    skills_desc: "Инструменты и технологии, которые я использую для воплощения цифровых идей.",
    projects_title: "ИЗБРАННЫЕ РАБОТЫ",
    projects_desc: "Подборка моих самых сложных и впечатляющих цифровых продуктов.",
    contact_title: "УСТАНОВИТЬ СВЯЗЬ",
    contact_desc: "Готовы запустить свою следующую большую идею? Мой терминал всегда онлайн.",
    form_name: "Полное имя",
    form_email: "Электронная почта",
    form_subject: "Тема",
    form_message: "Содержание сообщения",
    form_btn: "Отправить сообщение",
    footer_copy: "© 2024 Ойбек Давлетов. Все права защищены.",
    hire_modal_title: "Давайте сотрудничать",
    hire_modal_desc: "Выберите канал для связи. Обычно я отвечаю в течение 2 часов."
  }
};

const InteractiveText: React.FC<{ text: string; className?: string }> = ({ text, className }) => {
  return (
    <div className={`flex flex-wrap justify-center ${className}`}>
      {text.split("").map((char, i) => (
        <span 
          key={i} 
          className="hover:text-blue-400 hover:-translate-y-4 hover:scale-110 hover:drop-shadow-[0_0_25px_rgba(56,189,248,1)] transition-all duration-300 cursor-default inline-block text-shadow-neon animate-float-slow"
          style={{ 
            whiteSpace: char === " " ? "pre" : "normal",
            animationDelay: `${i * 100}ms`
          }}
        >
          {char}
        </span>
      ))}
    </div>
  );
};

const SpiderCursor: React.FC<{ mousePos: { x: number, y: number } }> = ({ mousePos }) => {
  const [delayedPos, setDelayedPos] = useState({ x: 0, y: 0 });
  const bodyRef = useRef({ x: 0, y: 0 });

  useEffect(() => {
    let animFrame: number;
    const follow = () => {
      bodyRef.current.x += (mousePos.x - bodyRef.current.x) * 0.12;
      bodyRef.current.y += (mousePos.y - bodyRef.current.y) * 0.12;
      setDelayedPos({ x: bodyRef.current.x, y: bodyRef.current.y });
      animFrame = requestAnimationFrame(follow);
    };
    follow();
    return () => cancelAnimationFrame(animFrame);
  }, [mousePos]);

  return (
    <div className="fixed inset-0 pointer-events-none z-[9999]">
      {/* Spider Body */}
      <div 
        className="absolute w-4 h-5 bg-blue-500 rounded-full shadow-[0_0_20px_rgba(37,99,235,1)]"
        style={{ transform: `translate(${delayedPos.x - 8}px, ${delayedPos.y - 10}px)` }}
      />

      {/* Spider Legs */}
      {[...Array(8)].map((_, i) => {
        const angle = (i * 45) * (Math.PI / 180);
        const side = i < 4 ? -1 : 1;
        return (
          <div 
            key={i}
            className="absolute h-[1.5px] bg-blue-400 shadow-[0_0_10px_rgba(37,99,235,0.8)] origin-left"
            style={{ 
              width: '28px',
              left: `${delayedPos.x}px`,
              top: `${delayedPos.y}px`,
              transform: `rotate(${angle + (Math.sin(Date.now() / 150 + i) * 0.4)}rad) scaleX(${side})`,
            }}
          />
        );
      })}
    </div>
  );
};

const App: React.FC = () => {
  const [scrolled, setScrolled] = useState(false);
  const [lang, setLang] = useState<Language>('en'); 
  const [isHireModalOpen, setIsHireModalOpen] = useState(false);
  const [isMounted, setIsMounted] = useState(false);
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });
  
  const formRef = useRef<HTMLFormElement>(null);
  const t = translations[lang];

  useEffect(() => {
    setIsMounted(true);
    const handleScroll = () => setScrolled(window.scrollY > 50);
    const handleMouseMove = (e: MouseEvent) => setMousePos({ x: e.clientX, y: e.clientY });
    
    window.addEventListener('scroll', handleScroll);
    window.addEventListener('mousemove', handleMouseMove);
    
    return () => {
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('mousemove', handleMouseMove);
    };
  }, []);

  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formRef.current) return;
    
    const formData = new FormData(formRef.current);
    const name = formData.get('name');
    const email = formData.get('email');
    const subject = formData.get('subject');
    const message = formData.get('message');
    
    const mailtoLink = `mailto:jasuebekrajabov@gmail.com?subject=${encodeURIComponent(subject as string)}&body=${encodeURIComponent(`Name: ${name}\nEmail: ${email}\n\n${message}`)}`;
    window.location.href = mailtoLink;
  };

  return (
    <div className={`min-h-screen text-white selection:bg-blue-500/30 transition-opacity duration-1000 ${isMounted ? 'opacity-100' : 'opacity-0'} cursor-default bg-[#000814]`}>
      <Background3D />
      <SpiderCursor mousePos={mousePos} />
      <ChatWidget currentLang={lang} />

      {/* Hire Me Modal */}
      {isHireModalOpen && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-6 bg-black/95 backdrop-blur-md animate-in fade-in duration-300 cursor-default">
          <div className="relative w-full max-w-lg bg-neutral-900 border border-blue-500/20 rounded-[2.5rem] p-10 shadow-[0_0_50px_rgba(37,99,235,0.2)] animate-in zoom-in-95 duration-300 overflow-hidden">
            <div className="absolute top-0 right-0 w-48 h-48 bg-blue-500/10 blur-[100px] rounded-full -mr-16 -mt-16" />
            
            <button onClick={() => setIsHireModalOpen(false)} className="absolute top-8 right-8 text-neutral-400 hover:text-white transition-colors">
              <X size={28} />
            </button>
            
            <h3 className="text-4xl font-black mb-4 tracking-tighter drop-shadow-neon text-blue-400">{t.hire_modal_title}</h3>
            <p className="text-blue-100/40 mb-10 text-lg leading-relaxed">{t.hire_modal_desc}</p>
            
            <div className="grid grid-cols-1 gap-5">
              {[
                { name: 'Telegram', icon: <Send />, val: '@odavletov', link: 'https://t.me/odavletov', color: 'bg-blue-600' },
                { name: 'Instagram', icon: <Instagram />, val: '@davlletov.1', link: 'https://instagram.com/davlletov.1', color: 'bg-pink-600' },
                { name: 'Github', icon: <Github />, val: '@oybekdavletov', link: 'https://github.com/oybekdavletov', color: 'bg-neutral-800' },
                { name: 'Call Me', icon: <Phone />, val: '+998 91 429 85 45', link: 'tel:+998914298545', color: 'bg-green-600' }
              ].map((item, i) => (
                <a key={i} href={item.link} target="_blank" rel="noopener noreferrer" className="flex items-center justify-between p-5 bg-white/5 hover:bg-white/10 border border-white/5 rounded-3xl transition-all group overflow-hidden relative">
                   <div className={`absolute left-0 top-0 w-1 h-full ${item.color} opacity-0 group-hover:opacity-100 transition-opacity`} />
                  <div className="flex items-center gap-5">
                    <div className={`w-14 h-14 flex items-center justify-center ${item.color} rounded-2xl text-white shadow-lg`}>
                      {item.icon}
                    </div>
                    <div>
                      <p className="text-sm font-black uppercase tracking-widest text-white">{item.name}</p>
                      <p className="text-blue-100/40 text-xs">{item.val}</p>
                    </div>
                  </div>
                  <ArrowRight className="text-neutral-600 group-hover:text-blue-400 transition-colors" />
                </a>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* Navigation */}
      <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-700 ${scrolled ? 'py-4 bg-black/40 backdrop-blur-2xl border-b border-white/5' : 'py-8 bg-transparent'} ${isMounted ? 'translate-y-0' : '-translate-y-full'}`}>
        <div className="container mx-auto px-6 flex justify-between items-center">
          <div onClick={() => window.scrollTo({top: 0, behavior: 'smooth'})} className="text-2xl font-black tracking-tighter hover:scale-105 transition-transform cursor-pointer text-blue-400 drop-shadow-neon">
            OYBEK<span className="text-white">.</span>D
          </div>
          
          <div className="hidden lg:flex items-center gap-10 text-xs font-bold uppercase tracking-widest">
            {['about', 'skills', 'projects', 'contact'].map(item => (
              <a key={item} href={`#${item}`} onClick={(e) => { e.preventDefault(); scrollToSection(item); }} className="hover:text-blue-400 transition-all relative group py-2">
                {t[`nav_${item}` as keyof typeof t]}
                <span className="absolute bottom-0 left-0 w-0 h-[2px] bg-blue-500 transition-all group-hover:w-full shadow-[0_0_10px_rgba(37,99,235,1)]" />
              </a>
            ))}
          </div>

          <div className="flex items-center gap-4">
             <div className="flex bg-white/5 p-1 rounded-full border border-white/10">
              {(['en', 'uz', 'ru'] as const).map((l) => (
                <button
                  key={l}
                  onClick={() => setLang(l)}
                  className={`px-3 py-1 rounded-full text-[10px] font-bold uppercase transition-all ${lang === l ? 'bg-blue-600 text-white shadow-lg' : 'text-neutral-500 hover:text-white'}`}
                >
                  {l}
                </button>
              ))}
            </div>
            <button 
              onClick={() => setIsHireModalOpen(true)}
              className="bg-blue-600 hover:bg-blue-500 text-white px-6 py-2 rounded-full text-xs font-black uppercase tracking-widest transition-all shadow-xl shadow-blue-600/30 active:scale-95 border border-blue-400/50"
            >
              {t.hire_me}
            </button>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section id="about" className="relative h-screen flex flex-col items-center justify-center px-6 text-center overflow-hidden">
        <div className="absolute inset-0 bg-radial-gradient from-blue-600/10 via-transparent to-transparent pointer-events-none" />
        
        <div className={`space-y-10 transition-all duration-1000 delay-500 ${isMounted ? 'opacity-100 translate-y-0 scale-100' : 'opacity-0 translate-y-20 scale-95'} w-full`}>
          <div className="inline-flex items-center gap-3 py-2 px-5 rounded-full border border-blue-500/30 bg-blue-500/5 text-blue-400 text-[10px] font-black tracking-widest uppercase mb-4 animate-pulse">
            <span className="w-2 h-2 rounded-full bg-blue-500 animate-ping" />
            {t.hero_badge}
          </div>
          
          <div className="relative group">
            <div className="absolute -inset-4 bg-blue-500/10 blur-[80px] rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-1000" />
            <InteractiveText 
              text="OYBEK DAVLETOV" 
              className="text-[12vw] md:text-[8vw] font-black tracking-tight leading-[0.85] text-white select-none drop-shadow-2xl"
            />
          </div>
          
          <p className="max-w-3xl mx-auto text-blue-100/60 text-lg md:text-2xl font-light leading-relaxed px-4 tracking-wide">
            {t.hero_subtitle}
          </p>
          
          <div className="pt-16 flex flex-col sm:flex-row items-center justify-center gap-10">
            <button 
              onClick={() => scrollToSection('projects')}
              className="w-full sm:w-auto flex items-center justify-center gap-4 bg-white text-black px-14 py-6 rounded-full font-black uppercase tracking-widest transition-all group shadow-[0_20px_50px_rgba(255,255,255,0.15)] hover:bg-blue-600 hover:text-white hover:-translate-y-2 active:scale-95"
            >
              {t.hero_btn} <ArrowRight className="group-hover:translate-x-3 transition-transform" />
            </button>
            
            <div className="flex items-center gap-10 px-10 py-5 rounded-full border border-white/5 backdrop-blur-3xl bg-white/5 shadow-2xl">
              <a href="https://t.me/odavletov" target="_blank" rel="noopener noreferrer" className="text-neutral-400 hover:text-blue-400 hover:scale-150 transition-all drop-shadow-neon"><Send size={24} /></a>
              <a href="https://instagram.com/davlletov.1" target="_blank" rel="noopener noreferrer" className="text-neutral-400 hover:text-pink-500 hover:scale-150 transition-all drop-shadow-neon"><Instagram size={24} /></a>
              <a href="https://github.com/oybekdavletov" target="_blank" rel="noopener noreferrer" className="text-neutral-400 hover:text-white hover:scale-150 transition-all drop-shadow-neon"><Github size={24} /></a>
            </div>
          </div>
        </div>

        <div className="absolute bottom-12 left-1/2 -translate-x-1/2 animate-bounce opacity-30 text-blue-400">
          <ChevronDown size={32} />
        </div>
      </section>

      {/* Skills Showcase */}
      <section id="skills" className="py-40 relative">
        <div className="container mx-auto px-6">
          <div className="mb-24 flex flex-col items-center text-center">
            <h2 className="text-6xl md:text-8xl font-black mb-6 tracking-tighter uppercase drop-shadow-neon text-blue-500 text-center">
              {t.skills_title}
            </h2>
            <p className="text-blue-200/40 max-w-xl mx-auto text-lg uppercase tracking-[0.3em] font-bold text-center">{t.skills_desc}</p>
            <div className="h-1 w-40 bg-gradient-to-r from-transparent via-blue-500 to-transparent mt-10 shadow-[0_0_20px_rgba(37,99,235,0.8)] mx-auto" />
          </div>
          <SkillsSection />
        </div>
      </section>

      {/* Projects Grid */}
      <section id="projects" className="py-40 relative">
        <div className="container mx-auto px-6">
          <div className="mb-24 flex flex-col items-center text-center">
            <h2 className="text-6xl md:text-8xl font-black mb-6 tracking-tighter uppercase drop-shadow-neon text-blue-500 text-center">
              {t.projects_title}
            </h2>
            <p className="text-blue-200/40 max-w-xl mx-auto text-lg uppercase tracking-[0.3em] font-bold text-center">{t.projects_desc}</p>
            <div className="h-1 w-40 bg-gradient-to-r from-transparent via-blue-500 to-transparent mt-10 shadow-[0_0_20px_rgba(37,99,235,0.8)] mx-auto" />
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-12">
            {PROJECTS.map((project) => (
              <ProjectCard key={project.id} project={project} />
            ))}
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-40 relative">
        <div className="container mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-32 items-center">
            <div className="space-y-16">
              <div className="space-y-8">
                <h2 className="text-5xl md:text-7xl font-black tracking-tighter uppercase leading-none text-blue-400 drop-shadow-neon">
                  {t.contact_title}
                </h2>
                <p className="text-blue-100/40 text-2xl font-light leading-relaxed">
                  {t.contact_desc}
                </p>
              </div>
              
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-12">
                {[
                  { icon: <Send />, label: "Telegram", val: "@odavletov", link: "https://t.me/odavletov" },
                  { icon: <Instagram />, label: "Instagram", val: "@davlletov.1", link: "https://instagram.com/davlletov.1" },
                  { icon: <Mail />, label: "Email", val: "jasuebekrajabov@gmail.com", link: "mailto:jasuebekrajabov@gmail.com" },
                  { icon: <Phone />, label: "Phone", val: "+998 91 429 85 45", link: "tel:+998914298545" }
                ].map((item, i) => (
                  <a key={i} href={item.link} target="_blank" rel="noopener noreferrer" className="group space-y-4 block hover:translate-x-3 transition-all">
                    <div className="w-16 h-16 flex items-center justify-center bg-blue-600/10 rounded-2xl group-hover:bg-blue-600 group-hover:text-white transition-all shadow-xl border border-blue-500/20">
                      {item.icon}
                    </div>
                    <div>
                      <p className="text-[10px] text-blue-500/60 font-black uppercase tracking-[0.2em] mb-1">{item.label}</p>
                      <p className="text-xl font-bold group-hover:text-blue-400 transition-colors">{item.val}</p>
                    </div>
                  </a>
                ))}
              </div>
            </div>

            <div className="bg-blue-900/10 border border-blue-500/10 p-12 rounded-[3rem] backdrop-blur-3xl relative shadow-2xl">
              <form ref={formRef} className="space-y-10 relative z-10" onSubmit={handleSubmit}>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
                  <div className="space-y-3">
                    <label className="text-[10px] font-black uppercase text-blue-400/50 tracking-[0.2em]">{t.form_name}</label>
                    <input name="name" type="text" required className="w-full bg-transparent border-b-2 border-white/5 hover:border-blue-500/50 px-0 py-4 focus:outline-none focus:border-blue-500 transition-all font-bold text-lg" placeholder="John Doe" />
                  </div>
                  <div className="space-y-3">
                    <label className="text-[10px] font-black uppercase text-blue-400/50 tracking-[0.2em]">{t.form_email}</label>
                    <input name="email" type="email" required className="w-full bg-transparent border-b-2 border-white/5 hover:border-blue-500/50 px-0 py-4 focus:outline-none focus:border-blue-500 transition-all font-bold text-lg" placeholder="john@example.com" />
                  </div>
                </div>
                <div className="space-y-3">
                  <label className="text-[10px] font-black uppercase text-blue-400/50 tracking-[0.2em]">{t.form_subject}</label>
                  <input name="subject" type="text" required className="w-full bg-transparent border-b-2 border-white/5 hover:border-blue-500/50 px-0 py-4 focus:outline-none focus:border-blue-500 transition-all font-bold text-lg" placeholder="Business Inquiry" />
                </div>
                <div className="space-y-3">
                  <label className="text-[10px] font-black uppercase text-blue-400/50 tracking-[0.2em]">{t.form_message}</label>
                  <textarea name="message" rows={4} required className="w-full bg-transparent border-b-2 border-white/5 hover:border-blue-500/50 px-0 py-4 focus:outline-none focus:border-blue-500 transition-all font-bold text-lg resize-none" placeholder="Your message here..."></textarea>
                </div>
                <button type="submit" className="w-full bg-blue-600 hover:bg-blue-500 py-7 rounded-3xl font-black uppercase tracking-[0.3em] transition-all flex items-center justify-center gap-5 shadow-2xl shadow-blue-600/40 active:scale-95 group border border-blue-400/30">
                  {t.form_btn} <Send className="group-hover:translate-x-2 group-hover:-translate-y-2 transition-transform" />
                </button>
              </form>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-24 border-t border-white/5 container mx-auto px-6 bg-black/20">
        <div className="flex flex-col md:flex-row justify-between items-center gap-16">
          <div className="space-y-4 text-center md:text-left">
            <div className="text-3xl font-black tracking-tighter uppercase text-blue-400 drop-shadow-neon">OYBEK<span className="text-white">.</span>DAVLETOV</div>
            <p className="text-sm text-neutral-600 font-bold uppercase tracking-widest">{t.footer_copy}</p>
          </div>
          <div className="flex gap-16 text-xs font-black uppercase tracking-[0.4em]">
            <a href="https://t.me/odavletov" target="_blank" rel="noopener noreferrer" className="hover:text-blue-400 transition-all">Telegram</a>
            <a href="https://instagram.com/davlletov.1" target="_blank" rel="noopener noreferrer" className="hover:text-pink-500 transition-all">Instagram</a>
            <a href="https://github.com/oybekdavletov" target="_blank" rel="noopener noreferrer" className="hover:text-white transition-all">GitHub</a>
          </div>
        </div>
      </footer>

      <style>{`
        .drop-shadow-neon {
          filter: drop-shadow(0 0 10px rgba(37,99,235,0.7)) drop-shadow(0 0 20px rgba(37,99,235,0.4));
        }
        .text-shadow-neon {
          text-shadow: 0 0 10px rgba(37,99,235,0.5), 0 0 20px rgba(37,99,235,0.2);
        }
        @keyframes float-slow {
          0%, 100% { transform: translateY(0) rotate(0); }
          50% { transform: translateY(-10px) rotate(1deg); }
        }
        .animate-float-slow {
          animation: float-slow 4s ease-in-out infinite;
        }
        html { scroll-behavior: smooth; }
      `}</style>
    </div>
  );
};

export default App;
