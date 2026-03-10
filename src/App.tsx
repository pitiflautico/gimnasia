import React, { useState, useEffect, useMemo } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Calendar, 
  MapPin, 
  Users, 
  Trophy, 
  Clock, 
  ChevronRight, 
  Menu, 
  X, 
  Instagram, 
  Facebook, 
  Youtube,
  ArrowUpRight,
  Play,
  Download,
  Info,
  ArrowRight,
  Filter,
  Search,
  ChevronDown
} from 'lucide-react';
import { cn } from './lib/utils';

// --- Mock Data ---

const CATEGORIES = [
  { id: 1, name: 'Individual Masculino', level: 'Nivel 1-8', group: 'Individual' },
  { id: 2, name: 'Individual Femenino', level: 'Nivel 1-8', group: 'Individual' },
  { id: 3, name: 'Parejas Mixtas', level: 'Base / Élite', group: 'Parejas' },
  { id: 4, name: 'Tríos Benjamín', level: 'Base', group: 'Tríos' },
  { id: 5, name: 'Tríos Alevín', level: 'Base', group: 'Tríos' },
  { id: 6, name: 'Tríos Infantil', level: 'Élite', group: 'Tríos' },
  { id: 7, name: 'Tríos Junior', level: 'Élite', group: 'Tríos' },
  { id: 8, name: 'Tríos Senior', level: 'Élite', group: 'Tríos' },
  { id: 9, name: 'Grupos Infantil', level: 'Base', group: 'Grupos' },
  { id: 10, name: 'Grupos Junior', level: 'Élite', group: 'Grupos' },
  { id: 11, name: 'Grupos Senior', level: 'Élite', group: 'Grupos' },
  { id: 12, name: 'Aerodance Junior', level: 'Open', group: 'Aerodance' },
  { id: 13, name: 'Aerodance Senior', level: 'Open', group: 'Aerodance' },
  { id: 14, name: 'Step Junior', level: 'Open', group: 'Step' },
  { id: 15, name: 'Step Senior', level: 'Open', group: 'Step' },
  { id: 16, name: 'Pre-Benjamín Individual', level: 'Promoción', group: 'Individual' },
];

const SCHEDULE_DATA = [
  { 
    day: '24 MAY', 
    label: 'Viernes',
    events: [
      { id: 1, time: '08:00', title: 'Apertura de Instalaciones', cat: 'General', location: 'Pabellón Principal' },
      { id: 2, time: '09:00', title: 'Entrenamientos Oficiales - Grupo A', cat: 'Entrenos', location: 'Pista 1' },
      { id: 3, time: '10:30', title: 'Entrenamientos Oficiales - Grupo B', cat: 'Entrenos', location: 'Pista 1' },
      { id: 4, time: '12:00', title: 'Reunión Técnica de Jueces', cat: 'Técnico', location: 'Sala VIP' },
      { id: 5, time: '14:00', title: 'Control de Licencias y Música', cat: 'Admin', location: 'Acreditaciones' },
      { id: 6, time: '16:00', title: 'Ceremonia de Apertura y Desfile', cat: 'Evento', location: 'Pista Central' },
      { id: 7, time: '17:30', title: 'Clasificatorias Individual Masculino N1-4', cat: 'Competición', location: 'Pista Central' },
      { id: 8, time: '19:00', title: 'Clasificatorias Individual Masculino N5-8', cat: 'Competición', location: 'Pista Central' },
      { id: 9, time: '20:30', title: 'Fin de Jornada 1', cat: 'General', location: '-' },
    ]
  },
  { 
    day: '25 MAY', 
    label: 'Sábado',
    events: [
      { id: 10, time: '09:00', title: 'Clasificatorias Tríos Benjamín/Alevín', cat: 'Competición', location: 'Pista Central' },
      { id: 11, time: '10:30', title: 'Clasificatorias Tríos Infantil/Junior', cat: 'Competición', location: 'Pista Central' },
      { id: 12, time: '12:00', title: 'Clasificatorias Tríos Senior', cat: 'Competición', location: 'Pista Central' },
      { id: 13, time: '13:30', title: 'Pausa Almuerzo', cat: 'General', location: 'Zona Restauración' },
      { id: 14, time: '15:00', title: 'Clasificatorias Individual Femenino N1-3', cat: 'Competición', location: 'Pista Central' },
      { id: 15, time: '16:30', title: 'Clasificatorias Individual Femenino N4-6', cat: 'Competición', location: 'Pista Central' },
      { id: 16, time: '18:00', title: 'Clasificatorias Individual Femenino N7-8', cat: 'Competición', location: 'Pista Central' },
      { id: 17, time: '19:30', title: 'Clasificatorias Aerodance & Step', cat: 'Competición', location: 'Pista Central' },
      { id: 18, time: '21:00', title: 'Fin de Jornada 2', cat: 'General', location: '-' },
    ]
  },
  { 
    day: '26 MAY', 
    label: 'Domingo',
    events: [
      { id: 19, time: '09:00', title: 'Finales Niveles Base (Individual)', cat: 'Finales', location: 'Pista Central' },
      { id: 20, time: '10:30', title: 'Finales Niveles Élite (Individual)', cat: 'Finales', location: 'Pista Central' },
      { id: 21, time: '12:00', title: 'Finales Tríos y Grupos', cat: 'Finales', location: 'Pista Central' },
      { id: 22, time: '13:30', title: 'Finales Aerodance y Step', cat: 'Finales', location: 'Pista Central' },
      { id: 23, time: '15:00', title: 'Gala de Exhibición de Campeones', cat: 'Evento', location: 'Pista Central' },
      { id: 24, time: '16:30', title: 'Ceremonia de Premiación y Clausura', cat: 'Ceremonia', location: 'Pista Central' },
    ]
  }
];

// --- Components ---

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Categorías', href: '#categorias' },
    { name: 'Horarios', href: '#horarios' },
    { name: 'Resultados', href: '#resultados' },
    { name: 'Sede', href: '#sede' },
  ];

  return (
    <nav className={cn(
      "fixed top-0 left-0 right-0 z-50 transition-all duration-500 px-8 py-6",
      isScrolled ? "bg-white/90 backdrop-blur-md py-4 border-b border-neutral-100" : "bg-transparent"
    )}>
      <div className="max-w-[1800px] mx-auto flex items-center justify-between">
        <div className="flex items-center gap-12">
          <a href="#" className="text-2xl font-black tracking-tighter uppercase">
            Aerogym<span className="font-light">®</span>
          </a>
          
          <div className="hidden lg:flex items-center gap-10">
            {navLinks.map((link) => (
              <a 
                key={link.name} 
                href={link.href} 
                className="text-[11px] font-bold uppercase tracking-[0.2em] hover:opacity-50 transition-opacity"
              >
                {link.name}
              </a>
            ))}
          </div>
        </div>

        <div className="flex items-center gap-8">
          <button className="hidden sm:block text-[11px] font-bold uppercase tracking-[0.2em] border-b border-black pb-1 hover:opacity-50 transition-opacity">
            Inscripciones
          </button>
          <button className="lg:hidden" onClick={() => setMobileMenuOpen(!mobileMenuOpen)}>
            {mobileMenuOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div 
            initial={{ opacity: 0, x: '100%' }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: '100%' }}
            transition={{ type: 'spring', damping: 25, stiffness: 200 }}
            className="fixed inset-0 bg-white z-[60] p-12 flex flex-col justify-center"
          >
            <button className="absolute top-8 right-8" onClick={() => setMobileMenuOpen(false)}>
              <X size={32} />
            </button>
            <div className="flex flex-col gap-8">
              {navLinks.map((link) => (
                <a 
                  key={link.name} 
                  href={link.href} 
                  className="text-5xl font-black uppercase tracking-tighter hover:italic transition-all"
                  onClick={() => setMobileMenuOpen(false)}
                >
                  {link.name}
                </a>
              ))}
              <a href="#" className="text-2xl font-bold uppercase tracking-widest mt-8 border-b-2 border-black inline-block w-fit">
                Inscripciones
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

const Hero = () => {
  return (
    <section className="relative min-h-screen flex items-center pt-20">
      <div className="container mx-auto px-8 grid lg:grid-cols-2 gap-16 items-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          className="z-10"
        >
          <div className="text-[10px] font-bold uppercase tracking-[0.4em] mb-8 text-neutral-400">
            Campeonato Nacional 2026
          </div>
          <h1 className="text-[12vw] lg:text-[10vw] editorial-heading mb-10">
            Aero<br />gym<span className="italic font-light">26</span>
          </h1>
          <p className="text-xl text-neutral-500 max-w-md mb-12 leading-relaxed font-light">
            La máxima expresión de la gimnasia aeróbica. Un evento diseñado para desafiar los límites de la fuerza, la flexibilidad y el arte.
          </p>
          <div className="flex flex-col sm:flex-row gap-4">
            <button className="btn-black">
              Registrar Club
            </button>
            <button className="btn-white">
              Ver Horarios
            </button>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
          className="relative h-[70vh] lg:h-[85vh]"
        >
          <img 
            src="https://images.unsplash.com/photo-1517836357463-d25dfeac3438?auto=format&fit=crop&q=80&w=1200" 
            alt="Aerobic Gymnastics" 
            className="w-full h-full object-cover grayscale brightness-90"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 border-[20px] border-white/10 pointer-events-none" />
          
          <div className="absolute -bottom-12 -right-12 bg-black text-white p-12 hidden xl:block max-w-xs">
            <div className="text-4xl font-black mb-4 italic">500+</div>
            <p className="text-[10px] uppercase tracking-widest leading-loose opacity-60">
              Atletas de élite compitiendo por el título nacional en Madrid Arena.
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

const SectionHeader = ({ title, subtitle }: { title: string, subtitle: string }) => (
  <div className="mb-12">
    <h2 className="text-6xl md:text-8xl editorial-heading mb-6">{title}</h2>
    <p className="text-lg text-neutral-400 max-w-xl font-light">{subtitle}</p>
  </div>
);

const Categories = () => {
  const [filter, setFilter] = useState('Todas');
  const groups = ['Todas', ...Array.from(new Set(CATEGORIES.map(c => c.group)))];

  const filteredCategories = useMemo(() => {
    if (filter === 'Todas') return CATEGORIES;
    return CATEGORIES.filter(c => c.group === filter);
  }, [filter]);

  return (
    <section id="categorias" className="py-32 bg-[#F8F8F8]">
      <div className="container mx-auto px-8">
        <SectionHeader 
          title="Categorías" 
          subtitle="Un ecosistema diverso de competición. Filtra por modalidad para encontrar tu división."
        />

        {/* Filter Bar */}
        <div className="flex flex-wrap gap-4 mb-12 border-b border-neutral-200 pb-8">
          {groups.map((group) => (
            <button
              key={group}
              onClick={() => setFilter(group)}
              className={cn(
                "text-[10px] font-bold uppercase tracking-widest px-6 py-3 transition-all",
                filter === group 
                  ? "bg-black text-white" 
                  : "bg-white text-black border border-neutral-200 hover:border-black"
              )}
            >
              {group}
            </button>
          ))}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-px bg-neutral-200 border border-neutral-200">
          <AnimatePresence mode="popLayout">
            {filteredCategories.map((cat) => (
              <motion.div 
                layout
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                key={cat.id} 
                className="bg-white p-10 group hover:bg-black transition-colors duration-500"
              >
                <div className="text-[10px] font-bold uppercase tracking-widest text-neutral-400 mb-4 group-hover:text-neutral-600">
                  {cat.group} — {cat.level}
                </div>
                <h3 className="text-2xl font-black uppercase leading-tight group-hover:text-white group-hover:italic transition-all">
                  {cat.name}
                </h3>
                <div className="mt-8 opacity-0 group-hover:opacity-100 transition-opacity">
                  <button className="text-[10px] font-bold uppercase tracking-widest text-white border-b border-white pb-1">
                    Ver Normativa
                  </button>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
};

const Schedule = () => {
  const [activeDay, setActiveDay] = useState(0);
  const currentDay = SCHEDULE_DATA[activeDay];

  return (
    <section id="horarios" className="py-32">
      <div className="container mx-auto px-8">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 mb-20">
          <SectionHeader 
            title="Horarios" 
            subtitle="Navega por la agenda completa del campeonato. Selecciona un día para ver el desglose detallado."
          />
          
          {/* Day Selector */}
          <div className="flex gap-4 bg-neutral-50 p-2 border border-neutral-100 w-fit">
            {SCHEDULE_DATA.map((day, idx) => (
              <button
                key={day.day}
                onClick={() => setActiveDay(idx)}
                className={cn(
                  "px-8 py-4 text-xs font-bold uppercase tracking-widest transition-all",
                  activeDay === idx 
                    ? "bg-black text-white" 
                    : "text-neutral-400 hover:text-black"
                )}
              >
                {day.day}
              </button>
            ))}
          </div>
        </div>

        <div className="border border-neutral-100">
          <div className="grid grid-cols-12 bg-neutral-50 border-b border-neutral-100 p-6 text-[10px] font-bold uppercase tracking-widest text-neutral-400 hidden md:grid">
            <div className="col-span-2">Hora</div>
            <div className="col-span-5">Evento</div>
            <div className="col-span-3">Categoría</div>
            <div className="col-span-2 text-right">Ubicación</div>
          </div>

          <div className="divide-y divide-neutral-100">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeDay}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.3 }}
              >
                {currentDay.events.map((event) => (
                  <div key={event.id} className="grid grid-cols-1 md:grid-cols-12 p-6 md:p-8 items-center hover:bg-neutral-50 transition-colors group">
                    <div className="col-span-2 text-2xl font-black italic mb-2 md:mb-0">{event.time}</div>
                    <div className="col-span-5">
                      <h4 className="text-xl font-bold uppercase group-hover:italic transition-all">{event.title}</h4>
                    </div>
                    <div className="col-span-3 mt-4 md:mt-0">
                      <span className="text-[10px] font-bold uppercase tracking-widest px-3 py-1 bg-neutral-100 group-hover:bg-black group-hover:text-white transition-colors">
                        {event.cat}
                      </span>
                    </div>
                    <div className="col-span-2 text-right mt-4 md:mt-0 text-[10px] font-bold uppercase tracking-widest text-neutral-400">
                      {event.location}
                    </div>
                  </div>
                ))}
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
        
        <div className="mt-12 flex justify-center">
          <button className="btn-white flex items-center gap-4">
            Descargar PDF Completo <Download size={16} />
          </button>
        </div>
      </div>
    </section>
  );
};

const Results = () => {
  return (
    <section id="resultados" className="py-32 border-t border-neutral-100">
      <div className="container mx-auto px-8">
        <div className="grid lg:grid-cols-2 gap-24 items-center">
          <div>
            <SectionHeader 
              title="Live Score" 
              subtitle="Resultados en directo. Sigue cada décima, cada penalización y cada triunfo al instante."
            />
            <div className="space-y-12">
              <div className="border-l-2 border-black pl-8">
                <div className="text-4xl font-black italic mb-2">21.850</div>
                <p className="text-xs uppercase tracking-widest text-neutral-400">Puntuación récord actual — Senior Individual</p>
              </div>
              <button className="btn-black flex items-center gap-4">
                Acceder al Panel <ArrowRight size={16} />
              </button>
            </div>
          </div>
          <div className="bg-neutral-50 p-12 border border-neutral-100">
            <div className="space-y-6">
              {[1, 2, 3].map((i) => (
                <div key={i} className="flex justify-between items-center border-b border-neutral-200 pb-6 last:border-0 last:pb-0">
                  <div>
                    <div className="text-[10px] font-bold uppercase tracking-widest text-neutral-400 mb-1">Puesto 0{i}</div>
                    <div className="text-xl font-bold uppercase">Club Deportivo Aerogym</div>
                  </div>
                  <div className="text-2xl font-black italic">20.{950 - i * 150}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

const Footer = () => {
  return (
    <footer className="bg-black text-white py-32">
      <div className="container mx-auto px-8">
        <div className="grid lg:grid-cols-2 gap-24 mb-24">
          <div>
            <h2 className="text-7xl font-black uppercase tracking-tighter mb-12">
              Stay<br />In<br />Motion<span className="text-neutral-600">.</span>
            </h2>
            <div className="flex gap-8">
              <a href="#" className="text-xs font-bold uppercase tracking-widest hover:opacity-50 transition-opacity">Instagram</a>
              <a href="#" className="text-xs font-bold uppercase tracking-widest hover:opacity-50 transition-opacity">Facebook</a>
              <a href="#" className="text-xs font-bold uppercase tracking-widest hover:opacity-50 transition-opacity">Youtube</a>
            </div>
          </div>
          <div className="grid grid-cols-2 gap-12">
            <div>
              <h4 className="text-[10px] font-bold uppercase tracking-[0.3em] text-neutral-600 mb-8">Competición</h4>
              <ul className="space-y-4 text-sm font-light">
                <li><a href="#" className="hover:opacity-50 transition-opacity">Inscripciones</a></li>
                <li><a href="#" className="hover:opacity-50 transition-opacity">Normativa</a></li>
                <li><a href="#" className="hover:opacity-50 transition-opacity">Sede</a></li>
                <li><a href="#" className="hover:opacity-50 transition-opacity">Contacto</a></li>
              </ul>
            </div>
            <div>
              <h4 className="text-[10px] font-bold uppercase tracking-[0.3em] text-neutral-600 mb-8">Legal</h4>
              <ul className="space-y-4 text-sm font-light">
                <li><a href="#" className="hover:opacity-50 transition-opacity">Privacidad</a></li>
                <li><a href="#" className="hover:opacity-50 transition-opacity">Términos</a></li>
                <li><a href="#" className="hover:opacity-50 transition-opacity">Cookies</a></li>
              </ul>
            </div>
          </div>
        </div>
        <div className="pt-12 border-t border-neutral-900 flex justify-between items-center text-[10px] uppercase tracking-widest text-neutral-600">
          <div>Aerogym Championship 2026</div>
          <div>Madrid, España</div>
        </div>
      </div>
    </footer>
  );
};

export default function App() {
  return (
    <div className="min-h-screen">
      <Navbar />
      <Hero />
      
      <main>
        {/* Marquee */}
        <div className="border-y border-neutral-100 py-10 overflow-hidden whitespace-nowrap bg-white">
          <motion.div 
            animate={{ x: [0, -1000] }}
            transition={{ duration: 30, repeat: Infinity, ease: "linear" }}
            className="flex gap-20 font-black uppercase text-7xl italic opacity-5"
          >
            <span>Aerogym 2026</span>
            <span>Aerogym 2026</span>
            <span>Aerogym 2026</span>
            <span>Aerogym 2026</span>
            <span>Aerogym 2026</span>
          </motion.div>
        </div>

        <Categories />
        <Schedule />
        
        {/* Location Section */}
        <section id="sede" className="py-32 bg-[#F8F8F8]">
          <div className="container mx-auto px-8">
            <div className="grid lg:grid-cols-2 gap-24 items-center">
              <div className="order-2 lg:order-1 relative">
                <div className="aspect-square bg-neutral-100 overflow-hidden grayscale">
                  <iframe 
                    src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3037.668449794354!2d-3.738314684604113!3d40.41620897936551!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0xd4228697966827d%3A0x6784d720b609c13e!2sMadrid%20Arena!5e0!3m2!1ses!2ses!4v1652345678901!5m2!1ses!2ses" 
                    width="100%" 
                    height="100%" 
                    style={{ border: 0 }} 
                    allowFullScreen 
                    loading="lazy" 
                    referrerPolicy="no-referrer-when-downgrade"
                  />
                </div>
                <div className="absolute -bottom-8 -left-8 bg-black text-white p-8 hidden lg:block">
                  <div className="text-xs font-bold uppercase tracking-widest mb-2">Sede Oficial</div>
                  <div className="text-2xl font-black italic">Madrid Arena</div>
                </div>
              </div>
              <div className="order-1 lg:order-2">
                <SectionHeader 
                  title="La Sede" 
                  subtitle="Madrid Arena se convierte en el epicentro de la gimnasia aeróbica nacional. Un escenario a la altura de los mejores atletas."
                />
                <div className="space-y-12">
                  <div className="flex gap-8">
                    <div className="text-[10px] font-bold uppercase tracking-widest text-neutral-400 pt-1">01</div>
                    <div>
                      <h4 className="text-xl font-bold uppercase mb-2">Ubicación</h4>
                      <p className="text-neutral-500 font-light">Av. de Portugal, s/n, 28011 Madrid, España</p>
                    </div>
                  </div>
                  <div className="flex gap-8">
                    <div className="text-[10px] font-bold uppercase tracking-widest text-neutral-400 pt-1">02</div>
                    <div>
                      <h4 className="text-xl font-bold uppercase mb-2">Accesos</h4>
                      <p className="text-neutral-500 font-light">Metro Lago (L10) y Alto de Extremadura (L6). Parking disponible en el recinto.</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        <Results />
      </main>

      <Footer />
    </div>
  );
}
