'use client';

import { useState, useEffect, useRef, FormEvent } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Background3D from '../components/Background3D';
import Services from "@/components/Services";

const BASE_PATH = process.env.NODE_ENV === 'production' ? '/Visual-Creators' : '';

interface Project {
  id: number;
  category: '3d' | 'graphic';
  title: string;
  tools: string;
  label: string;
  images: string[]; // supports multiple views (Front, Left, Right, Back)
  desc: string;
}

const PROJECTS: Project[] = [
  // ── 3D Architectural Exteriors & 2D CAD Plans ────────────────────────────
  {
    id: 1,
    category: '3d',
    title: '45×80 ft Contemporary Villa — Full 360° Exterior Study',
    tools: 'Blender · AutoCAD · Multi-View Rendering',
    label: '[ 45×80 ft · 4 Views + 2D Plan ]',
    images: [
      '"images/45x80-front.png',
      '"images/45x80-left.png',
      '"images/45x80-right.png',
      '"images/45x80-back.png',
      '"images/45x80-plan.png',
    ],
    desc: 'Complete 360-degree residential exterior visualization featuring front, left, right, and rear elevations modeled in Blender directly from a full 45×80 ft AutoCAD ground, first, and roof floor plan.',
  },
  {
    id: 2,
    category: '3d',
    title: '30×45 ft Nocturne Facade & Gatehouse',
    tools: 'Blender · AutoCAD · Architectural Lighting',
    label: '[ 30×45 ft · Night Elevation + Plans ]',
    images: [
      '"images/p1-1.png',
      '"images/p1-2.png',
      '"images/p1-3.png',
    ],
    desc: 'Compact modern residence combining crisp architectural fins, recessed warm lighting, pergola detailing, and a custom steel entrance gate paired with scaled ground and first-floor layouts.',
  },
  {
    id: 3,
    category: '3d',
    title: '30×60 ft Dual-Story Residence (Series I)',
    tools: 'Blender · SketchUp Pro · AutoCAD',
    label: '[ 30×60 ft · Exterior + Floor Plans ]',
    images: [
      '"images/p2-1.jpg',
      '"images/p2-2.png',
      '"images/p2-3.png',
    ],
    desc: 'Two-story residential elevation paired with drafted ground and first-floor AutoCAD layouts, optimizing bedroom zoning, porch clearance, and natural ventilation across a 30×60 ft plot.',
  },
  {
    id: 4,
    category: '3d',
    title: '30×60 ft Fins & Vines Elevation',
    tools: 'Blender · AutoCAD · Biophilic Exterior',
    label: '[ 30×60 ft · Fins & Vines ]',
    images: [
      '"images/p3-1.jpg',
      '"images/p3-2.png',
      '"images/p3-3.png',
    ],
    desc: 'Contemporary exterior study blending vertical architectural fins with integrated greenery and cascading vines, backed by complete ground and first-floor technical plans.',
  },
  {
    id: 5,
    category: '3d',
    title: '30×60 ft Louvres & Fins Residence',
    tools: 'SketchUp Pro · Enscape · AutoCAD',
    label: '[ 30×60 ft · Louvres & Fins ]',
    images: [
      '"images/p4-1.jpg',
      '"images/p4-2.png',
      '"images/p4-3.png',
    ],
    desc: 'Clean geometric facade defined by rhythmic louvres and vertical fins for solar shading and depth, delivered alongside complete 2D room-dimension floor plans.',
  },
  {
    id: 6,
    category: '3d',
    title: '30×60 ft Blush & Vines Modern House',
    tools: 'Blender · AutoCAD · Exterior Visualization',
    label: '[ 30×60 ft · Blush & Vines ]',
    images: [
      '"images/p5-1.jpg',
      '"images/p5-2.png',
      '"images/p5-3.png',
    ],
    desc: 'Warm contemporary residence balancing muted blush exterior tones with soft foliage accents and practical two-story residential circulation.',
  },
  {
    id: 7,
    category: '3d',
    title: '30×60 ft Night Render & Dusk Lighting Study',
    tools: 'Blender · Enscape · AutoCAD',
    label: '[ 30×60 ft · Night Render ]',
    images: [
      '"images/p6-1.jpg',
      '"images/p6-2.png',
      '"images/p6-3.png',
    ],
    desc: 'Evening architectural presentation highlighting warm facade uplighting, shadowed depth, and interior glow across a balanced 30×60 ft residential plan.',
  },
  {
    id: 8,
    category: '3d',
    title: '36×60 ft Executive House — Multi-Angle Study',
    tools: 'SketchUp Pro · Enscape · AutoCAD',
    label: '[ 36×60 ft · 6 Exterior Views ]',
    images: [
      '"images/p7-1.jpg',
      '"images/p7-2.jpg',
      '"images/p7-3.jpg',
      '"images/p7-4.jpg',
      '"images/p7-5.jpg',
      '"images/p7-6.jpg',
    ],
    desc: 'Six-angle exterior visualization exploring massing, balcony proportions, boundary wall rhythm, and natural daylight behavior on a 36×60 ft residential plot.',
  },
  {
    id: 9,
    category: '3d',
    title: '36×60 ft Orange Fins Signature Elevation',
    tools: 'SketchUp Pro · Enscape · AutoCAD',
    label: '[ 36×60 ft · Orange Fins · 6 Views ]',
    images: [
      '"images/p8-1.jpg',
      '"images/p8-2.jpg',
      '"images/p8-3.jpg',
      '"images/p8-4.jpg',
      '"images/p8-5.jpg',
      '"images/p8-6.jpg',
    ],
    desc: 'Bold contemporary house exterior anchored by contrasting orange architectural fins, presented across six camera angles for full spatial clarity.',
  },

  // ── Graphic Design, Posters, UI & Mockups ────────────────────────────────
  {
    id: 10,
    category: 'graphic',
    title: 'Commercial Campaign & Tech Posters',
    tools: 'Adobe Photoshop · Adobe Illustrator',
    label: '[ Automotive & Tech Posters ]',
    images: [
      '"images/sports-car-poster.png',
      '"images/ferrari-poster.png',
      '"images/smart-watch-poster.png',
      '"images/apple-watch-poster.png',
      '"images/gaming-headphone-poster.png',
      '"images/earphone-poster.png',
    ],
    desc: 'High-contrast promotional posters crafted across automotive and consumer electronics brands with bold typographic hierarchy and studio-grade compositing.',
  },
  {
    id: 11,
    category: 'graphic',
    title: 'Food, Beverage & Lifestyle Posters',
    tools: 'Adobe Photoshop · Adobe Illustrator',
    label: '[ F&B · Real Estate · Travel ]',
    images: [
      '"images/burger-poster.png',
      '"images/burger.png',
      '"images/coffee-poster.png',
      '"images/coffee-presentation.png',
      '"images/coffee.jpg',
      '"images/real-estate-poster.png',
      '"images/travel-poster.jpg',
      '"images/ladies-night-flyer.jpg',
    ],
    desc: 'Versatile campaign creatives spanning fast-food ads, cafe branding, real estate listings, travel agency promos, and event flyers.',
  },
  {
    id: 12,
    category: 'graphic',
    title: 'Furniture & Interior Promo Posters',
    tools: 'Adobe Photoshop · Adobe Illustrator',
    label: '[ Furniture Campaign Series ]',
    images: [
      '"images/sofa-poster.png',
      '"images/furniture-poster-1.jpg',
      '"images/furniture-poster-2.jpg',
    ],
    desc: 'Minimalist commercial poster layouts tailored for modern furniture collections, focusing on clean product staging and clear promotional callouts.',
  },
  {
    id: 13,
    category: 'graphic',
    title: 'Digital Product & Landing Page UI Concepts',
    tools: 'UI/UX Design · Adobe Photoshop',
    label: '[ Web & E-Commerce UI ]',
    images: [
      '"images/gaming-console-ui.png',
      '"images/nike-shoes-ui.png',
      '"images/motorola-landing-page.png',
      '"images/pizza-landing-page.jpg',
      '"images/pizza-ui.png',
    ],
    desc: 'Clean e-commerce product pages and promotional landing page concepts spanning gaming hardware, footwear, consumer audio, and restaurant ordering.',
  },
  {
    id: 14,
    category: 'graphic',
    title: 'Multi-Device & Stationery Mockup Suite',
    tools: 'Adobe Photoshop · Brand Presentation',
    label: '[ Device & Print Mockups ]',
    images: [
      '"images/devices-mockup.png',
      '"images/modern-laptop-mockup.png',
      '"images/macbook-pro-mockup.png',
      '"images/imac-screen-mockup.png',
      '"images/ipad-pro-mockup.png',
      '"images/tablet-in-hand-mockup.png',
      '"images/instagram-screen-mockup.png',
      '"images/twitter-post-mockup.png',
      '"images/facebook-post-mockup.png',
      '"images/notebook-mockup.png',
      '"images/clean-notebook-mockup.png',
      '"images/iphone-x-case-mockup.png',
      '"images/iphone-psd-case-mockup.png',
      '"images/iphone-case-mockup.png',
    ],
    desc: 'Photorealistic hardware, social media, and stationery mockup presentations built to showcase digital interfaces and visual identities in real-world contexts.',
  },
];

export default function Home() {
  const [filter, setFilter] = useState<'all' | '3d' | 'graphic'>('all');
const [selectedProject, setSelectedProject] = useState<Project | null>(null);
const [activeImageIndex, setActiveImageIndex] = useState<number>(0);
const [isFullscreen, setIsFullscreen] = useState<boolean>(false);
const [formStatus, setFormStatus] = useState<string>('');
const [mobileMenuOpen, setMobileMenuOpen] = useState<boolean>(false);

  const filteredProjects =
    filter === 'all'
      ? PROJECTS
      : PROJECTS.filter((p) => p.category === filter);

  // GSAP animations
  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    const ctx = gsap.context(() => {
      gsap.from('.hero-stagger', {
        y: 30,
        opacity: 0,
        duration: 1,
        stagger: 0.15,
        ease: 'power3.out',
      });

      gsap.utils.toArray<HTMLElement>('.reveal').forEach((el) => {
        gsap.from(el, {
          y: 40,
          opacity: 0,
          duration: 0.9,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: el,
            start: 'top 85%',
            toggleActions: 'play none none none',
          },
        });
      });
    });

    return () => ctx.revert();
  }, []);

  // Close modal with Escape key
  // Close modal or mobile menu with Escape key
 // Keyboard controls: Escape to close, ArrowLeft / ArrowRight to browse views
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setSelectedProject(null);
        setMobileMenuOpen(false);
      } else if (selectedProject && selectedProject.images.length > 1) {
        if (e.key === 'ArrowRight') {
          setActiveImageIndex(
            (prev) => (prev + 1) % selectedProject.images.length
          );
        } else if (e.key === 'ArrowLeft') {
          setActiveImageIndex((prev) =>
            prev === 0 ? selectedProject.images.length - 1 : prev - 1
          );
        }
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [selectedProject]);

 const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
  e.preventDefault();
  const formData = new FormData(e.currentTarget);
  const name = encodeURIComponent(String(formData.get('name') ?? ''));
  const email = encodeURIComponent(String(formData.get('email') ?? ''));
  const message = encodeURIComponent(String(formData.get('message') ?? ''));

  window.location.href = `mailto:ahmedfaraz1466@gmail.com?subject=Project%20Inquiry%20from%20${name}&body=${message}%0A%0AReply%20to:%20${email}`;
};


const openProjectModal = (project: Project) => {
  setSelectedProject(project);
  setActiveImageIndex(0);
  setIsFullscreen(false);
};

  const nextImage = () => {
    if (!selectedProject || selectedProject.images.length <= 1) return;
    setActiveImageIndex((prev) => (prev + 1) % selectedProject.images.length);
  };

  const prevImage = () => {
    if (!selectedProject || selectedProject.images.length <= 1) return;
    setActiveImageIndex((prev) =>
      prev === 0 ? selectedProject.images.length - 1 : prev - 1
    );
  };

  const touchStartX = useRef<number | null>(null);
  const touchEndX = useRef<number | null>(null);
  const minSwipeDistance = 50; // minimum px to count as a swipe

  const handleTouchStart = (e: React.TouchEvent<HTMLDivElement>) => {
    touchEndX.current = null;
    touchStartX.current = e.targetTouches[0].clientX;
  };

  const handleTouchMove = (e: React.TouchEvent<HTMLDivElement>) => {
    touchEndX.current = e.targetTouches[0].clientX;
  };

  const handleTouchEnd = () => {
    if (touchStartX.current === null || touchEndX.current === null) return;
    if (!selectedProject || selectedProject.images.length <= 1) return;

    const distance = touchStartX.current - touchEndX.current;
    if (distance > minSwipeDistance) {
      nextImage(); // swiped left -> next image
    } else if (distance < -minSwipeDistance) {
      prevImage(); // swiped right -> previous image
    }

    touchStartX.current = null;
    touchEndX.current = null;
  };
  return (
    <>
      <Background3D />

      {/* Navigation */}
      <nav className="fixed top-0 w-full z-50 border-b border-white/10 bg-[#0a0a0a]/85 backdrop-blur-md">
        <div className="max-w-6xl mx-auto px-6 py-4 flex justify-between items-center">
        <a
            href="#"
            onClick={() => setMobileMenuOpen(false)}
            className="flex items-center gap-3 text-sm font-semibold tracking-[0.25em] uppercase text-white"
          >
            <img
              src=""images/logo.png"
              alt="HAN DĪD Visuals"
              className="w-8 h-8 rounded-full object-cover"
            />
            <span>
              HDV <span className="text-zinc-500">·</span> HAN DĪD
            </span>
          </a>

         {/* Desktop Links */}
          <div className="hidden md:flex gap-8 text-xs tracking-widest uppercase text-zinc-400">
            <a href="#work" className="hover:text-white transition-colors">
              Work
            </a>
            <a href="#services" className="hover:text-white transition-colors">
              Services
            </a>
            <a href="#process" className="hover:text-white transition-colors">
              Process
            </a>
            <a href="#contact" className="hover:text-white transition-colors">
              Contact
            </a>
          </div>

          {/* Mobile Hamburger / Close Button */}
          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-label={mobileMenuOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={mobileMenuOpen}
            className="md:hidden text-xs uppercase tracking-[0.2em] text-zinc-300 hover:text-white transition-colors"
          >
            {mobileMenuOpen ? 'Close ✕' : 'Menu ☰'}
          </button>
        </div>

        {/* Mobile Dropdown Menu */}
        {mobileMenuOpen && (
          <div className="md:hidden border-t border-white/10 bg-[#0a0a0a]/95 backdrop-blur-md px-6 py-6 flex flex-col gap-5 text-xs tracking-[0.25em] uppercase text-zinc-300">
            <a
              href="#work"
              onClick={() => setMobileMenuOpen(false)}
              className="hover:text-white transition-colors"
            >
              Work
            </a>
            <a
              href="#services"
              onClick={() => setMobileMenuOpen(false)}
              className="hover:text-white transition-colors"
            >
              Services
            </a>
            <a
              href="#contact"
              onClick={() => setMobileMenuOpen(false)}
              className="hover:text-white transition-colors"
            >
              Contact
            </a>
            <a
              href="#process"
              onClick={() => setMobileMenuOpen(false)}
              className="hover:text-white transition-colors"
            >
              Process
            </a>
          </div>
        )}
      </nav>

      

      {/* Hero Section */}
      <header className="relative z-10 min-h-screen flex flex-col justify-center max-w-6xl mx-auto px-6 pt-20">
        <p className="hero-stagger text-xs uppercase tracking-[0.35em] text-zinc-500 mb-4">
          Visual Creators
        </p>
        <h1 className="hero-stagger text-5xl md:text-7xl font-light tracking-tight text-white leading-tight max-w-3xl">
          HAN DĪD Visuals
        </h1>
        <p className="hero-stagger mt-6 text-zinc-400 max-w-xl text-base md:text-lg leading-relaxed">
          3D architectural exterior visualization, Blender modeling, and
          matte-minimalist graphic design crafted with precision and quiet
          strength.
        </p>
        <div className="hero-stagger mt-10 flex gap-4">
          <a
            href="#work"
            className="px-6 py-3 bg-white text-black text-xs uppercase tracking-widest font-medium hover:bg-zinc-200 transition-colors"
          >
            View Work
          </a>
          <a
            href="#contact"
            className="px-6 py-3 border border-white/20 text-white text-xs uppercase tracking-widest hover:border-white transition-colors"
          >
            Get in Touch
          </a>
        </div>
      </header>

      {/* Portfolio Work Section */}
      <section id="work" className="relative z-10 max-w-6xl mx-auto px-6 py-24">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <h2 className="reveal text-xs uppercase tracking-[0.3em] text-zinc-500">
            Selected Projects
          </h2>

          {/* Filter Buttons */}
          <div className="reveal flex flex-wrap gap-3 text-xs uppercase tracking-widest">
            {(
              [
                { id: 'all', label: 'All' },
                { id: '3d', label: '3D Architectural' },
                { id: 'graphic', label: 'Graphic Design' },
              ] as const
            ).map((btn) => (
              <button
                key={btn.id}
                onClick={() => setFilter(btn.id)}
                className={`px-4 py-2 border transition-colors ${
                  filter === btn.id
                    ? 'border-white/40 text-white bg-white/10'
                    : 'border-white/10 text-zinc-400 hover:text-white hover:border-white/30'
                }`}
              >
                {btn.label}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">

          {filteredProjects.map((project) => (
            <div
              key={project.id}
              onClick={() => openProjectModal(project)}
              className="reveal group cursor-pointer border border-white/10 bg-[#111111]/80 p-6 hover:border-white/30 transition-all"
            >
              <div className="aspect-video bg-[#181818] mb-5 flex items-center justify-center text-zinc-600 text-xs tracking-widest uppercase group-hover:text-zinc-400 transition-colors overflow-hidden">
                {project.images.length > 0 ? (
                  <img
                    src={project.images[0]}
                    alt={project.title}
                   className="w-full h-full object-cover"
                  />
                ) : (
                  <span>{project.label}</span>
                )}
              </div>
              <h3 className="text-lg font-normal text-white">{project.title}</h3>
              <p className="text-sm text-zinc-400 mt-2">{project.tools}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Services Section */}
      {/* Process / Workflow Section */}
      <section
        id="process"
        className="relative z-10 max-w-6xl mx-auto px-6 py-24 border-t border-white/10"
      >
        <h2 className="reveal text-xs uppercase tracking-[0.3em] text-zinc-500 mb-12">
          Workflow
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div className="reveal border-t border-white/15 pt-5">
            <span className="text-[11px] tracking-[0.25em] text-zinc-500 uppercase">
              01
            </span>
            <h3 className="text-white text-base mt-2 mb-2">Brief &amp; CAD Setup</h3>
            <p className="text-zinc-400 text-sm leading-relaxed">
              Reviewing plot dimensions, 2D floor plans, elevation references,
              and overall design direction.
            </p>
          </div>
          <div className="reveal border-t border-white/15 pt-5">
            <span className="text-[11px] tracking-[0.25em] text-zinc-500 uppercase">
              02
            </span>
            <h3 className="text-white text-base mt-2 mb-2">3D Modeling</h3>
            <p className="text-zinc-400 text-sm leading-relaxed">
              Clean architectural geometry, custom gates, facades, and site
              detailing built in Blender or SketchUp.
            </p>
          </div>
          <div className="reveal border-t border-white/15 pt-5">
            <span className="text-[11px] tracking-[0.25em] text-zinc-500 uppercase">
              03
            </span>
            <h3 className="text-white text-base mt-2 mb-2">Shaders &amp; Lighting</h3>
            <p className="text-zinc-400 text-sm leading-relaxed">
              Procedural materials, Geometry Nodes landscaping, and balanced
              HDRI daylight or dusk passes.
            </p>
          </div>
          <div className="reveal border-t border-white/15 pt-5">
            <span className="text-[11px] tracking-[0.25em] text-zinc-500 uppercase">
              04
            </span>
            <h3 className="text-white text-base mt-2 mb-2">Final Delivery</h3>
            <p className="text-zinc-400 text-sm leading-relaxed">
              High-resolution multi-angle renders, crisp color grading, and
              organized source assets ready to present.
            </p>
          </div>
        </div>
      </section>
      {/* Contact Section */}
      <footer
        id="contact"
        className="relative z-10 max-w-6xl mx-auto px-6 py-24 border-t border-white/10"
      >
        <div className="reveal flex flex-col md:flex-row justify-between items-start md:items-end gap-8">
          <div>
            <h2 className="text-xs uppercase tracking-[0.3em] text-zinc-500 mb-4">
              Contact
            </h2>
            <a
              href="mailto:ahmedfaraz1466@gmail.com"
              className="text-2xl md:text-3xl font-light text-white hover:text-zinc-300 transition-colors"
            >
              ahmedfaraz1466@gmail.com
            </a>
          </div>
          <div className="flex gap-6 text-xs uppercase tracking-widest text-zinc-400">
            <a
              href="https://linktr.ee/ahmedfaraz1466"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-white transition-colors"
            >
              Linktree
            </a>
            <a
              href="https://farazhan1466.github.io/VisualCreators/"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-white transition-colors"
            >
              Portfolio
            </a>
          </div>
        </div>

        {/* Contact Form */}
        {/* Contact Form */}
        <form onSubmit={handleSubmit} className="reveal mt-16 max-w-2xl space-y-5">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            <input
              type="text"
              name="name"
              required
              placeholder="Your Name"
              className="w-full bg-[#111111] border border-white/15 px-4 py-3 text-sm text-white placeholder-zinc-500 focus:outline-none focus:border-white/50 transition-colors"
            />
            <input
              type="email"
              name="email"
              required
              placeholder="Your Email"
              className="w-full bg-[#111111] border border-white/15 px-4 py-3 text-sm text-white placeholder-zinc-500 focus:outline-none focus:border-white/50 transition-colors"
            />
          </div>
          <textarea
            name="message"
            rows={4}
            required
            placeholder="Tell me about your project..."
            className="w-full bg-[#111111] border border-white/15 px-4 py-3 text-sm text-white placeholder-zinc-500 focus:outline-none focus:border-white/50 transition-colors resize-none"
          />
          <div className="flex items-center gap-4">
            <button
              type="submit"
              className="px-8 py-3 bg-white text-black text-xs uppercase tracking-widest font-medium hover:bg-zinc-200 transition-colors"
            >
              Send Message
            </button>
            {formStatus && (
              <p className="text-xs text-zinc-400">{formStatus}</p>
            )}
          </div>
        </form>

        <p className="mt-20 pt-8 border-t border-white/10 text-xs text-zinc-600">
          © 2026 HAN DĪD Visuals. All rights reserved.
        </p>
      </footer>

     {/* Project Preview Modal (Clean In-App Fullscreen Lightbox) */}
      {selectedProject && (
        <div
          onClick={() => {
            if (isFullscreen) {
              setIsFullscreen(false);
            } else {
              setSelectedProject(null);
            }
          }}
          className="fixed inset-0 z-50 flex flex-col bg-black/95 backdrop-blur-md transition-all duration-200"
        >
          {/* Top Bar (Hidden in Fullscreen) */}
          {!isFullscreen && (
            <div
              onClick={(e) => e.stopPropagation()}
              className="flex items-center justify-between gap-4 border-b border-white/10 px-6 py-4"
            >
              <div className="min-w-0">
                <h3 className="text-base md:text-lg font-light text-white truncate">
                  {selectedProject.title}
                </h3>
                <p className="text-[11px] uppercase tracking-[0.2em] text-zinc-400 truncate mt-0.5">
                  {selectedProject.tools}
                </p>
              </div>

              <button
                type="button"
                onClick={() => setSelectedProject(null)}
                className="px-3.5 py-1.5 border border-white/20 text-[11px] uppercase tracking-[0.2em] text-zinc-200 hover:bg-white hover:text-black transition-colors shrink-0"
              >
                Close ✕
              </button>
            </div>
          )}

          {/* Center Image Area (Click / Tap to Toggle Edge-to-Edge Fullscreen) */}
          <div
          onClick={(e) => e.stopPropagation()}
            onTouchStart={handleTouchStart}
            onTouchMove={handleTouchMove}
            onTouchEnd={handleTouchEnd}
            className={`relative flex-1 flex items-center justify-center min-h-0 overflow-hidden touch-pan-y ${
              isFullscreen ? 'p-2 md:p-4' : 'px-4 md:px-14 py-6'
            }`}
          >
            {selectedProject.images.length > 0 ? (
              <>
                <img
                  src={selectedProject.images[activeImageIndex]}
                  alt={`${selectedProject.title} — View ${activeImageIndex + 1}`}
                  onClick={() => setIsFullscreen((prev) => !prev)}
                  title={isFullscreen ? 'Click to exit fullscreen' : 'Click for fullscreen view'}
                  className={`max-w-full w-auto h-auto object-contain select-none transition-all duration-200 ${
                    isFullscreen
                      ? 'max-h-[96vh] cursor-zoom-out'
                      : 'max-h-[70vh] cursor-zoom-in'
                  }`}
                />

                {selectedProject.images.length > 1 && (
                  <>
                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        prevImage();
                      }}
                      aria-label="Previous image"
                      className="absolute left-3 md:left-6 top-1/2 -translate-y-1/2 px-3.5 py-2.5 bg-black/70 border border-white/20 text-white text-sm hover:bg-white hover:text-black transition-colors"
                    >
                      ←
                    </button>
                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        nextImage();
                      }}
                      aria-label="Next image"
                      className="absolute right-3 md:right-6 top-1/2 -translate-y-1/2 px-3.5 py-2.5 bg-black/70 border border-white/20 text-white text-sm hover:bg-white hover:text-black transition-colors"
                    >
                      →
                    </button>
                  </>
                )}
              </>
            ) : (
              <span className="text-zinc-500 text-xs tracking-widest uppercase">
                [ High-Res Preview Placeholder ]
              </span>
            )}
          </div>

          {/* Bottom Bar (Hidden in Fullscreen) */}
          {!isFullscreen && (
            <div
              onClick={(e) => e.stopPropagation()}
              className="border-t border-white/10 px-6 py-4 flex flex-col gap-3"
            >
              <div className="flex flex-col md:flex-row md:items-center justify-between gap-2">
                <p className="text-xs md:text-sm text-zinc-400 leading-relaxed max-w-4xl">
                  {selectedProject.desc}
                </p>

                {selectedProject.images.length > 1 && (
                  <span className="text-[11px] uppercase tracking-[0.2em] text-zinc-300 shrink-0">
                    {activeImageIndex + 1} / {selectedProject.images.length}
                  </span>
                )}
              </div>

              {selectedProject.images.length > 1 && (
                <div className="flex flex-wrap justify-center gap-2">
                  {selectedProject.images.map((_, idx) => (
                    <button
                      key={idx}
                      type="button"
                      onClick={() => setActiveImageIndex(idx)}
                      aria-label={`Show view ${idx + 1}`}
                      className={`h-1.5 transition-all ${
                        idx === activeImageIndex
                          ? 'w-7 bg-white'
                          : 'w-2 bg-zinc-600 hover:bg-zinc-400'
                      }`}
                    />
                  ))}
                </div>
              )}
            </div>
          )}
        </div>
      )}
    </>
  );
}