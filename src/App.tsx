import React, { useState, useEffect, useRef } from 'react';
import { 
  Sparkles, Calendar, Scissors, Clock, MapPin, Phone, Mail, ArrowRight, 
  CheckCircle2, X, User, ShieldCheck, Heart, Star, Palette, Award, 
  Sliders, ChevronRight, Menu, Trash2, Edit3, Check, RefreshCw, Settings,
  Instagram, Facebook, Eye, Layers, DollarSign
} from 'lucide-react';
import * as THREE from 'three';

// Types
interface Service {
  id: string;
  name: string;
  category: 'manicure' | 'pedicure' | 'extensions' | 'art' | 'spa';
  price: number;
  duration: string;
  description: string;
  image: string;
  highlights: string[];
}

interface Artist {
  id: string;
  name: string;
  role: string;
  image: string;
  specialties: string[];
  rating: number;
}

interface Booking {
  id: string;
  clientName: string;
  phone: string;
  email: string;
  serviceId: string;
  serviceName: string;
  artistId: string;
  artistName: string;
  date: string;
  time: string;
  addOns: string[];
  notes: string;
  status: 'Confirmed' | 'Completed' | 'Cancelled';
  createdAt: string;
}

const SERVICES: Service[] = [
  {
    id: 'gel-mani',
    name: 'Gel Manicure Couture',
    category: 'manicure',
    price: 85,
    duration: '60 min',
    description: 'Immaculate Russian cuticle care, custom nail shaping, strengthening builder gel base, and high-shine ultra-durable gel color.',
    image: 'https://images.unsplash.com/photo-1632345031435-8727f6897d53?auto=format&fit=crop&q=80&w=800',
    highlights: ['Cuticle conditioning', 'Builder gel reinforcement', '50+ luxury gel shades', 'Hand massage']
  },
  {
    id: 'acrylic-ext',
    name: 'Sculpted Acrylic Extensions',
    category: 'extensions',
    price: 140,
    duration: '120 min',
    description: 'Custom length and apex sculpting using premium low-odor acrylic formulations tailored for flawless strength and architectural elegance.',
    image: 'https://images.unsplash.com/photo-1519014816548-bf5fe059798b?auto=format&fit=crop&q=80&w=800',
    highlights: ['Custom form fitting', 'Flawless apex balance', 'Any shape & length', 'Gel color finish']
  },
  {
    id: 'bespoke-art',
    name: 'Bespoke Nail Art Studio',
    category: 'art',
    price: 110,
    duration: '90 min',
    description: 'Hand-painted avant-garde designs, 3D Swarovski charms, airbrush gradients, encapsulation, and intricate micro-detailing.',
    image: 'https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?auto=format&fit=crop&q=80&w=800',
    highlights: ['Hand-painted artistry', 'Luxury charms & crystals', 'Airbrush gradients', 'Customized to your vision']
  },
  {
    id: 'french-mani',
    name: 'Modern French Manicure',
    category: 'manicure',
    price: 95,
    duration: '75 min',
    description: 'The timeless classic redefined. Crisp micro-lines, double swoops, or color-blocked contemporary French aesthetics.',
    image: 'https://images.unsplash.com/photo-1607779097040-26e80aa78e66?auto=format&fit=crop&q=80&w=800',
    highlights: ['Precision micro-lines', 'Milky or sheer base', 'Custom tip colors', 'Long-lasting top coat']
  },
  {
    id: 'spa-mani',
    name: 'Velvet Signature Spa Manicure',
    category: 'spa',
    price: 110,
    duration: '75 min',
    description: 'Exfoliating rose-petal botanical scrub, warm paraffin wax hydration infusion, deep lymphatic hand massage, and pristine natural finish.',
    image: 'https://images.unsplash.com/photo-1512496015851-a90fb38ba796?auto=format&fit=crop&q=80&w=800',
    highlights: ['Rose petal scrub', 'Paraffin wax hydration', 'Deep therapeutic massage', 'Nail health treatment']
  },
  {
    id: 'gel-pedi',
    name: 'Rejuvenating Gel Pedicure',
    category: 'pedicure',
    price: 105,
    duration: '75 min',
    description: 'Botanical eucalyptus foot soak, gentle callous refinement, organic sugar scrub, nail perfection, and flawless gel application.',
    image: 'https://images.unsplash.com/photo-1519699047748-de8e457a634e?auto=format&fit=crop&q=80&w=800',
    highlights: ['Eucalyptus soak', 'Callous refinement', 'Sugar exfoliation', 'Long-wear gel toes']
  }
];

const ARTISTS: Artist[] = [
  {
    id: 'elena',
    name: 'Elena Rostova',
    role: 'Creative Director & 3D Specialist',
    image: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=600',
    specialties: ['Avant-Garde Art', 'Builder Gel', 'Swarovski Sculpting'],
    rating: 5.0
  },
  {
    id: 'chloe',
    name: 'Chloe Chen',
    role: 'Master Sculptor & Chrome Expert',
    image: 'https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&q=80&w=600',
    specialties: ['Liquid Chrome', 'Acrylic Extensions', 'Clean Lines'],
    rating: 4.9
  },
  {
    id: 'sienna',
    name: 'Sienna Miller',
    role: 'Botanical Art & Spa Specialist',
    image: 'https://images.unsplash.com/photo-1524504388940-b1c1722653e1?auto=format&fit=crop&q=80&w=600',
    specialties: ['Pressed Florals', 'Luxury Spa Care', 'Minimalist French'],
    rating: 4.9
  },
  {
    id: 'marcus',
    name: 'Marcus Vance',
    role: 'Precision Shaping & Structural Expert',
    image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=600',
    specialties: ['Russian Manicure', 'Structured Gel', 'Men\'s Grooming'],
    rating: 4.8
  }
];

const GALLERY_ITEMS = [
  { id: 1, title: 'Modern French Tip', category: 'french', image: 'https://images.unsplash.com/photo-1604654894610-df63bc536371?auto=format&fit=crop&q=80&w=800', artist: 'Elena Rostova' },
  { id: 2, title: 'Liquid Gold Chrome', category: 'chrome', image: 'https://images.unsplash.com/photo-1632345031435-8727f6897d53?auto=format&fit=crop&q=80&w=800', artist: 'Chloe Chen' },
  { id: 3, title: 'Milky Nude Glass', category: 'minimalist', image: 'https://images.unsplash.com/photo-1519014816548-bf5fe059798b?auto=format&fit=crop&q=80&w=800', artist: 'Sienna Miller' },
  { id: 4, title: 'Velvet Bordeaux', category: 'classic', image: 'https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?auto=format&fit=crop&q=80&w=800', artist: 'Elena Rostova' },
  { id: 5, title: 'Glazed Strawberry Pearl', category: 'chrome', image: 'https://images.unsplash.com/photo-1607779097040-26e80aa78e66?auto=format&fit=crop&q=80&w=800', artist: 'Chloe Chen' },
  { id: 6, title: 'Botanical Pressed Flora', category: 'art', image: 'https://images.unsplash.com/photo-1512496015851-a90fb38ba796?auto=format&fit=crop&q=80&w=800', artist: 'Sienna Miller' }
];

export default function App() {
  const canvasRef = useRef<HTMLDivElement>(null);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeCategory, setActiveCategory] = useState<string>('all');
  const [galleryFilter, setGalleryFilter] = useState<string>('all');
  
  // Booking state
  const [selectedService, setSelectedService] = useState<Service>(SERVICES[0]);
  const [selectedArtist, setSelectedArtist] = useState<string>('any');
  const [clientName, setClientName] = useState('');
  const [clientPhone, setClientPhone] = useState('');
  const [clientEmail, setClientEmail] = useState('');
  const [bookingDate, setBookingDate] = useState('');
  const [bookingTime, setBookingTime] = useState('10:00');
  const [addOns, setAddOns] = useState<string[]>([]);
  const [clientNotes, setClientNotes] = useState('');
  const [bookings, setBookings] = useState<Booking[]>([]);
  const [successModal, setSuccessModal] = useState<Booking | null>(null);

  // Admin Modal
  const [adminOpen, setAdminOpen] = useState(false);

  // AI Generator State
  const [aiPrompt, setAiPrompt] = useState('coquette pink bow with pearl accents and chrome sheen');
  const [aiVibe, setAiVibe] = useState('Coquette & Delicate');
  const [aiLoading, setAiLoading] = useState(false);
  const [aiResult, setAiResult] = useState<{
    title: string;
    description: string;
    colors: string[];
    techniques: string[];
    recommendedArtist: string;
  } | null>({
    title: 'Ethereal Rose Quartz & Pearl Ribbon',
    description: 'A romantic translucent blush base layered with shimmering chrome glaze, delicate hand-sculpted 3D bows, and luminescent freshwater pearls.',
    colors: ['#F4D9DF', '#FFFFFF', '#D4AF37', '#E8B6C0'],
    techniques: ['Airbrush gradient', '3D gel sculpting', 'Pearl chrome rub'],
    recommendedArtist: 'Elena Rostova'
  });

  // Lightbox State
  const [lightboxItem, setLightboxItem] = useState<typeof GALLERY_ITEMS[0] | null>(null);

  // Load bookings from localStorage on mount
  useEffect(() => {
    const saved = localStorage.getItem('velvet_varnish_bookings');
    if (saved) {
      try {
        setBookings(JSON.parse(saved));
      } catch (e) {
        console.error(e);
      }
    }
  }, []);

  // Save bookings
  const saveBookings = (updated: Booking[]) => {
    setBookings(updated);
    localStorage.setItem('velvet_varnish_bookings', JSON.stringify(updated));
  };

  // Three.js 3D Background Setup
  useEffect(() => {
    if (!canvasRef.current) return;
    const container = canvasRef.current;
    
    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(60, window.innerWidth / window.innerHeight, 0.1, 1000);
    camera.position.z = 5;

    const renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true });
    renderer.setSize(window.innerWidth, window.innerHeight);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    container.appendChild(renderer.domElement);

    const ambientLight = new THREE.AmbientLight(0xffffff, 1.2);
    scene.add(ambientLight);

    const pointLight1 = new THREE.PointLight(0xD4AF37, 3, 50);
    pointLight1.position.set(3, 3, 3);
    scene.add(pointLight1);

    const pointLight2 = new THREE.PointLight(0xF4D9DF, 2, 50);
    pointLight2.position.set(-3, -3, 2);
    scene.add(pointLight2);

    const group = new THREE.Group();
    scene.add(group);

    const glassMaterial = new THREE.MeshPhysicalMaterial({
      color: 0xffffff,
      metalness: 0.1,
      roughness: 0.1,
      transmission: 0.9,
      thickness: 1.2,
      transparent: true,
      opacity: 0.85,
      reflectivity: 0.9
    });

    const goldMaterial = new THREE.MeshStandardMaterial({
      color: 0xC5A059,
      metalness: 0.9,
      roughness: 0.2
    });

    const blushMaterial = new THREE.MeshStandardMaterial({
      color: 0xE8B6C0,
      metalness: 0.3,
      roughness: 0.4
    });

    const geometries = [
      new THREE.SphereGeometry(0.6, 32, 32),
      new THREE.CylinderGeometry(0.3, 0.4, 1.2, 32),
      new THREE.DodecahedronGeometry(0.5, 0),
      new THREE.SphereGeometry(0.35, 32, 32)
    ];

    const objects: THREE.Mesh[] = [];
    for (let i = 0; i < 7; i++) {
      const geo = geometries[i % geometries.length];
      const mat = i % 3 === 0 ? goldMaterial : (i % 2 === 0 ? glassMaterial : blushMaterial);
      const mesh = new THREE.Mesh(geo, mat);

      mesh.position.set(
        (Math.random() - 0.5) * 8,
        (Math.random() - 0.5) * 5,
        (Math.random() - 0.5) * 3
      );

      mesh.rotation.set(Math.random() * Math.PI, Math.random() * Math.PI, 0);
      group.add(mesh);
      objects.push(mesh);
    }

    let mouseX = 0;
    let mouseY = 0;
    const handleMouseMove = (e: MouseEvent) => {
      mouseX = (e.clientX / window.innerWidth) - 0.5;
      mouseY = (e.clientY / window.innerHeight) - 0.5;
    };
    window.addEventListener('mousemove', handleMouseMove);

    const clock = new THREE.Clock();
    let animationFrameId: number;

    const animate = () => {
      animationFrameId = requestAnimationFrame(animate);
      const elapsedTime = clock.getElapsedTime();

      group.rotation.y = elapsedTime * 0.05 + mouseX * 0.5;
      group.rotation.x = elapsedTime * 0.03 + mouseY * 0.5;

      objects.forEach((obj, index) => {
        obj.position.y += Math.sin(elapsedTime + index) * 0.002;
      });

      renderer.render(scene, camera);
    };
    animate();

    const handleResize = () => {
      if (!container) return;
      camera.aspect = window.innerWidth / window.innerHeight;
      camera.updateProjectionMatrix();
      renderer.setSize(window.innerWidth, window.innerHeight);
    };
    window.addEventListener('resize', handleResize);

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('resize', handleResize);
      cancelAnimationFrame(animationFrameId);
      if (container.contains(renderer.domElement)) {
        container.removeChild(renderer.domElement);
      }
    };
  }, []);

  // Handle Booking Submit
  const handleBookingSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const artistObj = ARTISTS.find(a => a.id === selectedArtist);
    const newBooking: Booking = {
      id: 'VV-' + Math.floor(100000 + Math.random() * 900000),
      clientName,
      phone: clientPhone,
      email: clientEmail,
      serviceId: selectedService.id,
      serviceName: selectedService.name,
      artistId: selectedArtist,
      artistName: artistObj ? artistObj.name : 'First Available Master Artist',
      date: bookingDate || new Date().toISOString().split('T')[0],
      time: bookingTime,
      addOns,
      notes: clientNotes,
      status: 'Confirmed',
      createdAt: new Date().toISOString()
    };

    const updated = [newBooking, ...bookings];
    saveBookings(updated);
    setSuccessModal(newBooking);
  };

  // Generate AI Nail Art
  const handleGenerateAi = async () => {
    setAiLoading(true);
    try {
      const res = await fetch('/api/generate-nail-art', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ prompt: aiPrompt, vibe: aiVibe })
      });
      const data = await res.json();
      setAiResult(data);
    } catch (err) {
      console.error(err);
    } finally {
      setAiLoading(false);
    }
  };

  const filteredServices = activeCategory === 'all' 
    ? SERVICES 
    : SERVICES.filter(s => s.category === activeCategory);

  const filteredGallery = galleryFilter === 'all'
    ? GALLERY_ITEMS
    : GALLERY_ITEMS.filter(g => g.category === galleryFilter);

  return (
    <div className="min-h-screen bg-[#FDFBF7] text-[#1A1A1A] font-sans selection:bg-[#C5A059] selection:text-white">
      
      {/* Top Navigation Bar - Following strict Top Bar Contract */}
      <header className="fixed top-0 left-0 w-full z-50 bg-[#FDFBF7]/80 backdrop-blur-md border-b border-[#DFD0C2]/30 transition-all duration-300">
        <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
          
          {/* Zone 1: Brand title, one line */}
          <a href="#" className="font-serif text-xl sm:text-2xl tracking-widest text-[#1A1A1A] font-bold flex items-center gap-2">
            VELVET &amp; VARNISH
            <span className="inline-block w-2 h-2 rounded-full bg-[#C5A059]"></span>
          </a>

          {/* Zone 2: 4-6 nav links, 1-2 word labels, single-line */}
          <nav className="hidden lg:flex items-center gap-8 text-sm font-medium tracking-wide">
            <a href="#services" className="hover:text-[#C5A059] transition-colors whitespace-nowrap">Services</a>
            <a href="#gallery" className="hover:text-[#C5A059] transition-colors whitespace-nowrap">Gallery</a>
            <a href="#ai-lab" className="hover:text-[#C5A059] transition-colors whitespace-nowrap flex items-center gap-1.5 text-[#C5A059]">
              <Sparkles className="w-4 h-4" /> AI Studio
            </a>
            <a href="#artists" className="hover:text-[#C5A059] transition-colors whitespace-nowrap">Artists</a>
            <a href="#about" className="hover:text-[#C5A059] transition-colors whitespace-nowrap">Studio</a>
            <a href="#booking" className="hover:text-[#C5A059] transition-colors whitespace-nowrap">Booking</a>
          </nav>

          {/* Zone 3: 1-2 primary actions */}
          <div className="flex items-center gap-3">
            <button 
              onClick={() => setAdminOpen(true)}
              className="px-4 py-2.5 rounded-full border border-[#DFD0C2] text-xs font-semibold uppercase tracking-wider text-[#1A1A1A] hover:border-[#C5A059] hover:text-[#C5A059] transition-all flex items-center gap-1.5"
            >
              <Settings className="w-3.5 h-3.5" /> Portal ({bookings.length})
            </button>
            <a 
              href="#booking" 
              className="hidden sm:inline-flex items-center justify-center px-6 py-2.5 rounded-full bg-[#1A1A1A] text-white text-xs font-semibold uppercase tracking-widest hover:bg-[#C5A059] transition-all duration-300 shadow-lg shadow-[#1A1A1A]/10"
            >
              Book Session
            </a>
            <button 
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="lg:hidden text-[#1A1A1A] p-2"
              aria-label="Toggle Menu"
            >
              <Menu className="w-6 h-6" />
            </button>
          </div>

        </div>

        {/* Mobile Dropdown Menu */}
        {mobileMenuOpen && (
          <div className="lg:hidden bg-[#FDFBF7] border-b border-[#DFD0C2] px-6 py-6 space-y-4 shadow-xl">
            <a href="#services" onClick={() => setMobileMenuOpen(false)} className="block text-base font-medium">Services</a>
            <a href="#gallery" onClick={() => setMobileMenuOpen(false)} className="block text-base font-medium">Gallery</a>
            <a href="#ai-lab" onClick={() => setMobileMenuOpen(false)} className="block text-base font-medium text-[#C5A059] flex items-center gap-2">AI Studio</a>
            <a href="#artists" onClick={() => setMobileMenuOpen(false)} className="block text-base font-medium">Artists</a>
            <a href="#about" onClick={() => setMobileMenuOpen(false)} className="block text-base font-medium">Studio</a>
            <a href="#booking" onClick={() => setMobileMenuOpen(false)} className="block text-base font-medium">Booking</a>
          </div>
        )}
      </header>

      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden pt-24 pb-16">
        <div ref={canvasRef} id="canvas-container" className="absolute inset-0 pointer-events-none z-0"></div>

        <div className="relative z-10 max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center w-full">
          <div className="lg:col-span-7 space-y-8 text-center lg:text-left">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/60 backdrop-blur-md border border-[#C5A059]/30 text-xs font-semibold uppercase tracking-widest text-[#C5A059] shadow-sm">
              <Sparkles className="w-3.5 h-3.5" /> Haute Couture Manicures &amp; Artistry
            </div>
            <h1 className="font-serif text-5xl sm:text-6xl lg:text-7xl font-normal leading-[1.1] text-[#1A1A1A] tracking-tight">
              Your Nails. <br /><span className="italic font-light text-[#C5A059]">Your Statement.</span>
            </h1>
            <p className="text-lg sm:text-xl text-neutral-600 font-light max-w-xl mx-auto lg:mx-0 leading-relaxed">
              Luxury manicures crafted to perfection. Immerse your hands in bespoke artistry, 100% non-toxic organic formulas, and high-gloss perfection.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4 pt-4">
              <a href="#booking" className="w-full sm:w-auto px-8 py-4 rounded-full bg-[#1A1A1A] text-white font-medium text-sm tracking-wider uppercase hover:bg-[#C5A059] transition-all duration-300 shadow-xl shadow-[#1A1A1A]/15 text-center">
                Book an Appointment
              </a>
              <a href="#ai-lab" className="w-full sm:w-auto px-8 py-4 rounded-full bg-white/55 backdrop-blur-md border border-[#DFD0C2] text-[#1A1A1A] font-medium text-sm tracking-wider uppercase hover:border-[#C5A059] transition-all duration-300 text-center flex items-center justify-center gap-2">
                <Sparkles className="w-4 h-4 text-[#C5A059]" /> Try AI Nail Studio
              </a>
            </div>

            <div className="grid grid-cols-3 gap-6 pt-8 border-t border-[#DFD0C2]/50 max-w-lg mx-auto lg:mx-0">
              <div>
                <p className="font-serif text-2xl font-bold text-[#1A1A1A]">15k+</p>
                <p className="text-xs text-neutral-500 uppercase tracking-wider mt-0.5">Couture Sets</p>
              </div>
              <div>
                <p className="font-serif text-2xl font-bold text-[#1A1A1A]">100%</p>
                <p className="text-xs text-neutral-500 uppercase tracking-wider mt-0.5">Vegan &amp; Non-Toxic</p>
              </div>
              <div>
                <p className="font-serif text-2xl font-bold text-[#1A1A1A]">4.9★</p>
                <p className="text-xs text-neutral-500 uppercase tracking-wider mt-0.5">Client Rating</p>
              </div>
            </div>
          </div>

          {/* Hero Visual Feature Card */}
          <div className="lg:col-span-5 relative flex justify-center">
            <div className="relative w-72 sm:w-80 h-[420px] rounded-3xl bg-white/45 backdrop-blur-xl border border-white/80 p-6 shadow-2xl flex flex-col justify-end overflow-hidden group">
              <div className="absolute inset-0 bg-gradient-to-t from-[#F4D9DF]/50 via-transparent to-transparent opacity-60"></div>
              <img 
                src="https://images.unsplash.com/photo-1604654894610-df63bc536371?auto=format&fit=crop&q=80&w=800" 
                alt="Luxury Manicure" 
                className="absolute inset-0 w-full h-full object-cover mix-blend-overlay opacity-90 group-hover:scale-105 transition-transform duration-700" 
              />
              <div className="relative z-10 bg-white/75 backdrop-blur-md p-4 rounded-2xl border border-white">
                <p className="text-xs uppercase tracking-widest text-[#C5A059] font-semibold">Featured Signature Look</p>
                <h3 className="font-serif text-lg font-medium text-[#1A1A1A]">Champagne Chrome &amp; Pearls</h3>
                <p className="text-xs text-neutral-600 mt-1">Hand-sculpted gel extensions with custom liquid gold chrome finish.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section id="services" className="py-28 relative bg-[#F7F2EC]">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center max-w-2xl mx-auto mb-16 space-y-4">
            <p className="text-xs font-semibold uppercase tracking-widest text-[#C5A059]">Bespoke Treatments</p>
            <h2 className="font-serif text-4xl sm:text-5xl text-[#1A1A1A]">Curated Nail Services</h2>
            <p className="text-neutral-600 font-light">Every treatment is customized to your nail bed structure, skin tone, and personal aesthetic.</p>
            
            {/* Category Filter Pills */}
            <div className="flex flex-wrap items-center justify-center gap-2 pt-6">
              {['all', 'manicure', 'pedicure', 'extensions', 'art', 'spa'].map((cat) => (
                <button
                  key={cat}
                  onClick={() => setActiveCategory(cat)}
                  className={`px-5 py-2.5 rounded-full text-xs font-semibold uppercase tracking-wider transition-all ${
                    activeCategory === cat 
                      ? 'bg-[#1A1A1A] text-white shadow-md' 
                      : 'bg-white/60 text-neutral-700 hover:bg-white border border-[#DFD0C2]'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredServices.map((service) => (
              <div 
                key={service.id} 
                className="bg-white/55 backdrop-blur-md rounded-3xl p-8 border border-white/80 shadow-xl transition-all duration-500 hover:-translate-y-2 hover:shadow-2xl group relative overflow-hidden flex flex-col justify-between"
              >
                <div>
                  <div className="h-48 rounded-2xl overflow-hidden mb-6 relative">
                    <img src={service.image} alt={service.name} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                    <span className="absolute top-3 right-3 px-3 py-1 rounded-full bg-white/80 backdrop-blur-md text-[10px] font-semibold uppercase tracking-widest text-[#1A1A1A]">
                      {service.duration}
                    </span>
                  </div>
                  <div className="flex justify-between items-start mb-3">
                    <h3 className="font-serif text-xl font-medium text-[#1A1A1A]">{service.name}</h3>
                    <span className="font-serif text-lg text-[#C5A059] font-semibold">${service.price}</span>
                  </div>
                  <p className="text-neutral-600 text-sm font-light leading-relaxed mb-6">{service.description}</p>
                  
                  <ul className="space-y-2 mb-6 border-t border-[#DFD0C2]/40 pt-4">
                    {service.highlights.map((h, idx) => (
                      <li key={idx} className="text-xs text-neutral-600 flex items-center gap-2">
                        <CheckCircle2 className="w-3.5 h-3.5 text-[#C5A059]" /> {h}
                      </li>
                    ))}
                  </ul>
                </div>

                <button
                  onClick={() => {
                    setSelectedService(service);
                    const bookingEl = document.getElementById('booking');
                    if (bookingEl) bookingEl.scrollIntoView({ behavior: 'smooth' });
                  }}
                  className="w-full py-3.5 rounded-2xl bg-[#1A1A1A] text-white text-xs font-semibold uppercase tracking-widest hover:bg-[#C5A059] transition-all flex items-center justify-center gap-2 group-hover:shadow-lg"
                >
                  Book Treatment <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* AI Nail Art Concept Studio (Powered by Gemini) */}
      <section id="ai-lab" className="py-28 relative bg-[#1A1A1A] text-white overflow-hidden">
        <div className="absolute top-0 right-0 w-96 h-96 bg-[#C5A059]/10 rounded-full blur-3xl pointer-events-none"></div>
        <div className="absolute bottom-0 left-0 w-96 h-96 bg-[#F4D9DF]/10 rounded-full blur-3xl pointer-events-none"></div>

        <div className="max-w-7xl mx-auto px-6 relative z-10">
          <div className="text-center max-w-2xl mx-auto mb-16 space-y-4">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/10 backdrop-blur-md border border-white/20 text-xs font-semibold uppercase tracking-widest text-[#C5A059]">
              <Sparkles className="w-3.5 h-3.5" /> Powered by Gemini AI
            </div>
            <h2 className="font-serif text-4xl sm:text-5xl">AI Nail Art Concept Studio</h2>
            <p className="text-neutral-300 font-light">Describe your dream nail art vibe, outfit, or occasion, and let our AI create a bespoke couture nail concept for you instantly.</p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            {/* Input Form */}
            <div className="lg:col-span-6 bg-white/5 backdrop-blur-xl border border-white/10 rounded-3xl p-8 space-y-6">
              <div className="space-y-2">
                <label className="text-xs uppercase tracking-wider text-[#C5A059] font-semibold">Vibe Category</label>
                <select 
                  value={aiVibe}
                  onChange={(e) => setAiVibe(e.target.value)}
                  className="w-full px-5 py-4 rounded-2xl bg-white/10 border border-white/20 text-sm text-white focus:outline-none focus:border-[#C5A059]"
                >
                  <option value="Coquette & Delicate" className="bg-[#1A1A1A]">Coquette &amp; Delicate</option>
                  <option value="Avant-Garde Chrome" className="bg-[#1A1A1A]">Avant-Garde Chrome</option>
                  <option value="Minimalist Luxury" className="bg-[#1A1A1A]">Minimalist Luxury</option>
                  <option value="Dark Gothic Velvet" className="bg-[#1A1A1A]">Dark Gothic Velvet</option>
                  <option value="Bridal Pearl Elegance" className="bg-[#1A1A1A]">Bridal Pearl Elegance</option>
                </select>
              </div>

              <div className="space-y-2">
                <label className="text-xs uppercase tracking-wider text-[#C5A059] font-semibold">Your Vision / Description</label>
                <textarea 
                  rows={4}
                  value={aiPrompt}
                  onChange={(e) => setAiPrompt(e.target.value)}
                  placeholder="e.g. Lavender chrome with micro glitter stars and 3D glass hearts..."
                  className="w-full px-5 py-4 rounded-2xl bg-white/10 border border-white/20 text-sm text-white focus:outline-none focus:border-[#C5A059]"
                ></textarea>
              </div>

              <button 
                onClick={handleGenerateAi}
                disabled={aiLoading}
                className="w-full py-4 rounded-full bg-[#C5A059] text-white font-medium text-xs uppercase tracking-widest hover:bg-[#b08b47] transition-all flex items-center justify-center gap-2 shadow-xl shadow-[#C5A059]/20 disabled:opacity-50"
              >
                {aiLoading ? (
                  <>
                    <RefreshCw className="w-4 h-4 animate-spin" /> Crafting Concept...
                  </>
                ) : (
                  <>
                    <Sparkles className="w-4 h-4" /> Generate Bespoke Concept
                  </>
                )}
              </button>
            </div>

            {/* Generated Concept Display */}
            <div className="lg:col-span-6 bg-white/5 backdrop-blur-xl border border-white/10 rounded-3xl p-8 relative overflow-hidden">
              <div className="absolute top-0 right-0 p-6 text-white/20 font-serif text-6xl">✨</div>
              
              {aiResult ? (
                <div className="space-y-6">
                  <div>
                    <span className="text-xs uppercase tracking-widest text-[#C5A059] font-semibold">AI Generated Concept</span>
                    <h3 className="font-serif text-3xl font-medium mt-1">{aiResult.title}</h3>
                  </div>

                  <p className="text-neutral-300 text-sm leading-relaxed font-light">{aiResult.description}</p>

                  <div className="space-y-2">
                    <p className="text-xs uppercase tracking-wider text-neutral-400 font-semibold">Color Palette</p>
                    <div className="flex gap-3">
                      {aiResult.colors.map((color, idx) => (
                        <div key={idx} className="flex items-center gap-2">
                          <div className="w-8 h-8 rounded-full border border-white/30 shadow-md" style={{ backgroundColor: color }}></div>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="space-y-2">
                    <p className="text-xs uppercase tracking-wider text-neutral-400 font-semibold">Techniques &amp; Finish</p>
                    <div className="flex flex-wrap gap-2">
                      {aiResult.techniques.map((tech, idx) => (
                        <span key={idx} className="px-3 py-1.5 rounded-full bg-white/10 text-xs text-neutral-200">
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="pt-4 border-t border-white/10 flex items-center justify-between">
                    <div>
                      <p className="text-xs text-neutral-400">Recommended Master Artist</p>
                      <p className="font-serif font-medium text-[#C5A059]">{aiResult.recommendedArtist}</p>
                    </div>
                    <a 
                      href="#booking"
                      onClick={() => {
                        setClientNotes(`AI Concept: ${aiResult.title} - ${aiResult.description}`);
                      }}
                      className="px-6 py-3 rounded-full bg-white text-[#1A1A1A] font-semibold text-xs uppercase tracking-wider hover:bg-[#C5A059] hover:text-white transition-all"
                    >
                      Book This Look
                    </a>
                  </div>
                </div>
              ) : (
                <div className="text-center py-20 text-neutral-400">
                  <Sparkles className="w-10 h-10 mx-auto mb-4 text-[#C5A059] animate-pulse" />
                  <p>Click generate to create your custom nail art concept.</p>
                </div>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Gallery Section */}
      <section id="gallery" className="py-28 relative">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-16">
            <div className="space-y-4">
              <p className="text-xs font-semibold uppercase tracking-widest text-[#C5A059]">Portfolio</p>
              <h2 className="font-serif text-4xl sm:text-5xl text-[#1A1A1A]">The Editorial Gallery</h2>
            </div>
            
            {/* Gallery Category Filter */}
            <div className="flex flex-wrap gap-2 mt-4 md:mt-0">
              {['all', 'french', 'chrome', 'minimalist', 'classic', 'art'].map((filter) => (
                <button
                  key={filter}
                  onClick={() => setGalleryFilter(filter)}
                  className={`px-4 py-2 rounded-full text-xs font-semibold uppercase tracking-wider transition-all ${
                    galleryFilter === filter 
                      ? 'bg-[#1A1A1A] text-white' 
                      : 'bg-white/60 text-neutral-600 hover:bg-white border border-[#DFD0C2]'
                  }`}
                >
                  {filter}
                </button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredGallery.map((item) => (
              <div 
                key={item.id} 
                onClick={() => setLightboxItem(item)}
                className="relative h-80 rounded-3xl overflow-hidden group cursor-pointer shadow-lg bg-neutral-200"
              >
                <img src={item.image} alt={item.title} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" />
                <div className="absolute inset-0 bg-gradient-to-t from-[#1A1A1A]/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-8">
                  <span className="text-xs font-semibold uppercase tracking-widest text-[#C5A059]">Artist: {item.artist}</span>
                  <h4 className="font-serif text-xl text-white">{item.title}</h4>
                  <p className="text-xs text-neutral-300 mt-1">Click to view in high resolution</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Lightbox Modal */}
      {lightboxItem && (
        <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-md flex items-center justify-center p-6">
          <div className="bg-white rounded-3xl max-w-2xl w-full overflow-hidden shadow-2xl relative animate-in fade-in zoom-in duration-300">
            <button 
              onClick={() => setLightboxItem(null)}
              className="absolute top-4 right-4 z-10 p-2 rounded-full bg-black/50 text-white hover:bg-black transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
            <div className="h-96 w-full relative">
              <img src={lightboxItem.image} alt={lightboxItem.title} className="w-full h-full object-cover" />
            </div>
            <div className="p-8 space-y-4">
              <div className="flex justify-between items-start">
                <div>
                  <span className="text-xs font-semibold uppercase tracking-widest text-[#C5A059]">Couture Look</span>
                  <h3 className="font-serif text-2xl text-[#1A1A1A] mt-1">{lightboxItem.title}</h3>
                </div>
                <span className="text-xs text-neutral-500 bg-[#F7F2EC] px-3 py-1.5 rounded-full">Artist: {lightboxItem.artist}</span>
              </div>
              <p className="text-neutral-600 text-sm font-light">Created with custom luxury gel extensions, hand-painted detailing, and ultra-gloss sealant.</p>
              <div className="pt-4 flex justify-end gap-3">
                <button 
                  onClick={() => setLightboxItem(null)}
                  className="px-6 py-3 rounded-full border border-neutral-300 text-xs font-semibold uppercase tracking-wider text-neutral-700 hover:bg-neutral-50"
                >
                  Close
                </button>
                <a 
                  href="#booking"
                  onClick={() => {
                    setClientNotes(`Requested Look from Gallery: ${lightboxItem.title}`);
                    setLightboxItem(null);
                  }}
                  className="px-6 py-3 rounded-full bg-[#1A1A1A] text-white text-xs font-semibold uppercase tracking-widest hover:bg-[#C5A059] transition-all"
                >
                  Book Similar Look
                </a>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Meet Our Artists */}
      <section id="artists" className="py-28 bg-[#F7F2EC] relative">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center max-w-2xl mx-auto mb-16 space-y-4">
            <p className="text-xs font-semibold uppercase tracking-widest text-[#C5A059]">Master Craftspeople</p>
            <h2 className="font-serif text-4xl sm:text-5xl text-[#1A1A1A]">Meet Our Nail Artists</h2>
            <p className="text-neutral-600 font-light">Certified master technicians trained in advanced Russian manicure techniques and avant-garde art.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {ARTISTS.map((artist) => (
              <div key={artist.id} className="bg-white/60 backdrop-blur-md rounded-3xl p-6 border border-white shadow-xl text-center group">
                <div className="h-64 rounded-2xl overflow-hidden mb-6 relative">
                  <img src={artist.image} alt={artist.name} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                  <span className="absolute top-3 right-3 px-2.5 py-1 rounded-full bg-white/90 backdrop-blur-md text-xs font-bold text-[#1A1A1A] flex items-center gap-1 shadow-sm">
                    <Star className="w-3 h-3 text-[#C5A059] fill-[#C5A059]" /> {artist.rating}
                  </span>
                </div>
                <h3 className="font-serif text-xl font-medium text-[#1A1A1A]">{artist.name}</h3>
                <p className="text-xs uppercase tracking-widest text-[#C5A059] mt-1 mb-4">{artist.role}</p>
                <div className="flex flex-wrap justify-center gap-1.5 mb-6">
                  {artist.specialties.map((spec, idx) => (
                    <span key={idx} className="text-[10px] bg-[#FDFBF7] text-neutral-600 px-2.5 py-1 rounded-full border border-[#DFD0C2]">
                      {spec}
                    </span>
                  ))}
                </div>
                <button
                  onClick={() => {
                    setSelectedArtist(artist.id);
                    const bookingEl = document.getElementById('booking');
                    if (bookingEl) bookingEl.scrollIntoView({ behavior: 'smooth' });
                  }}
                  className="w-full py-2.5 rounded-full border border-[#1A1A1A] text-xs font-semibold uppercase tracking-wider hover:bg-[#1A1A1A] hover:text-white transition-all"
                >
                  Request Artist
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* About Section / Studio Sanctuary */}
      <section id="about" className="py-28 bg-[#FDFBF7] relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-6 space-y-6">
              <p className="text-xs font-semibold uppercase tracking-widest text-[#C5A059]">The Sanctuary</p>
              <h2 className="font-serif text-4xl sm:text-5xl text-[#1A1A1A]">Where Precision Meets Luxury</h2>
              <p className="text-neutral-600 font-light leading-relaxed">
                Founded in 2021, Velvet &amp; Varnish redefines nail care as a high-fashion ritual. Set inside a minimalist sanctuary of Italian marble, brushed champagne gold, and soft ambient lighting, our studio provides an immaculate environment dedicated entirely to your comfort and health.
              </p>
              <div className="grid grid-cols-2 gap-6 pt-4">
                <div className="bg-white/60 backdrop-blur-md p-6 rounded-2xl border border-[#DFD0C2]">
                  <h3 className="font-serif text-3xl text-[#C5A059] font-medium">100%</h3>
                  <p className="text-xs uppercase tracking-wider text-neutral-500 mt-1">Non-Toxic &amp; Vegan</p>
                </div>
                <div className="bg-white/60 backdrop-blur-md p-6 rounded-2xl border border-[#DFD0C2]">
                  <h3 className="font-serif text-3xl text-[#C5A059] font-medium">15+</h3>
                  <p className="text-xs uppercase tracking-wider text-neutral-500 mt-1">Master Nail Artists</p>
                </div>
              </div>
            </div>
            <div className="lg:col-span-6 relative">
              <div className="h-[450px] rounded-3xl overflow-hidden shadow-2xl relative">
                <img src="https://images.unsplash.com/photo-1560066984-138dadb4c035?auto=format&fit=crop&q=80&w=1000" alt="Studio Interior" className="w-full h-full object-cover" />
                <div className="absolute inset-0 bg-gradient-to-t from-[#1A1A1A]/40 via-transparent to-transparent"></div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Booking Section */}
      <section id="booking" className="py-28 relative bg-[#F7F2EC]">
        <div className="max-w-4xl mx-auto px-6">
          <div className="bg-white/70 backdrop-blur-xl border border-[#DFD0C2] rounded-3xl p-8 sm:p-14 shadow-2xl relative overflow-hidden">
            <div className="absolute -top-24 -right-24 w-72 h-72 bg-[#C5A059]/10 rounded-full blur-3xl"></div>
            
            <div className="text-center max-w-xl mx-auto mb-12 space-y-4">
              <p className="text-xs font-semibold uppercase tracking-widest text-[#C5A059]">Reservations</p>
              <h2 className="font-serif text-3xl sm:text-4xl text-[#1A1A1A]">Book Your Appointment</h2>
              <p className="text-neutral-600 text-sm font-light">Select your preferred service, artist, and time for an unforgettable luxury experience.</p>
            </div>

            <form onSubmit={handleBookingSubmit} className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              <div className="space-y-2">
                <label className="text-xs uppercase tracking-wider text-[#1A1A1A] font-semibold">Full Name</label>
                <input 
                  type="text" 
                  required 
                  value={clientName}
                  onChange={(e) => setClientName(e.target.value)}
                  placeholder="Victoria Secret" 
                  className="w-full px-5 py-4 rounded-2xl bg-white/80 border border-[#DFD0C2] text-sm text-[#1A1A1A] focus:outline-none focus:border-[#C5A059] transition-colors"
                />
              </div>

              <div className="space-y-2">
                <label className="text-xs uppercase tracking-wider text-[#1A1A1A] font-semibold">Phone Number</label>
                <input 
                  type="tel" 
                  required 
                  value={clientPhone}
                  onChange={(e) => setClientPhone(e.target.value)}
                  placeholder="+1 (555) 019-2834" 
                  className="w-full px-5 py-4 rounded-2xl bg-white/80 border border-[#DFD0C2] text-sm text-[#1A1A1A] focus:outline-none focus:border-[#C5A059] transition-colors"
                />
              </div>

              <div className="space-y-2">
                <label className="text-xs uppercase tracking-wider text-[#1A1A1A] font-semibold">Email Address</label>
                <input 
                  type="email" 
                  required 
                  value={clientEmail}
                  onChange={(e) => setClientEmail(e.target.value)}
                  placeholder="victoria@example.com" 
                  className="w-full px-5 py-4 rounded-2xl bg-white/80 border border-[#DFD0C2] text-sm text-[#1A1A1A] focus:outline-none focus:border-[#C5A059] transition-colors"
                />
              </div>

              <div className="space-y-2">
                <label className="text-xs uppercase tracking-wider text-[#1A1A1A] font-semibold">Select Service</label>
                <select 
                  required 
                  value={selectedService.id}
                  onChange={(e) => {
                    const found = SERVICES.find(s => s.id === e.target.value);
                    if (found) setSelectedService(found);
                  }}
                  className="w-full px-5 py-4 rounded-2xl bg-white/80 border border-[#DFD0C2] text-sm text-[#1A1A1A] focus:outline-none focus:border-[#C5A059] transition-colors"
                >
                  {SERVICES.map(s => (
                    <option key={s.id} value={s.id}>{s.name} (${s.price})</option>
                  ))}
                </select>
              </div>

              <div className="space-y-2">
                <label className="text-xs uppercase tracking-wider text-[#1A1A1A] font-semibold">Preferred Nail Artist</label>
                <select 
                  value={selectedArtist}
                  onChange={(e) => setSelectedArtist(e.target.value)}
                  className="w-full px-5 py-4 rounded-2xl bg-white/80 border border-[#DFD0C2] text-sm text-[#1A1A1A] focus:outline-none focus:border-[#C5A059] transition-colors"
                >
                  <option value="any">First Available Master Artist</option>
                  {ARTISTS.map(a => (
                    <option key={a.id} value={a.id}>{a.name} ({a.role.split('&')[0]})</option>
                  ))}
                </select>
              </div>

              <div className="space-y-2">
                <label className="text-xs uppercase tracking-wider text-[#1A1A1A] font-semibold">Preferred Date</label>
                <input 
                  type="date" 
                  required 
                  value={bookingDate}
                  onChange={(e) => setBookingDate(e.target.value)}
                  className="w-full px-5 py-4 rounded-2xl bg-white/80 border border-[#DFD0C2] text-sm text-[#1A1A1A] focus:outline-none focus:border-[#C5A059] transition-colors"
                />
              </div>

              <div className="space-y-2">
                <label className="text-xs uppercase tracking-wider text-[#1A1A1A] font-semibold">Preferred Time Slot</label>
                <select 
                  required 
                  value={bookingTime}
                  onChange={(e) => setBookingTime(e.target.value)}
                  className="w-full px-5 py-4 rounded-2xl bg-white/80 border border-[#DFD0C2] text-sm text-[#1A1A1A] focus:outline-none focus:border-[#C5A059] transition-colors"
                >
                  <option value="10:00 AM">10:00 AM</option>
                  <option value="12:00 PM">12:00 PM</option>
                  <option value="02:00 PM">02:00 PM</option>
                  <option value="04:00 PM">04:00 PM</option>
                  <option value="06:00 PM">06:00 PM</option>
                </select>
              </div>

              <div className="sm:col-span-2 space-y-2">
                <label className="text-xs uppercase tracking-wider text-[#1A1A1A] font-semibold">Luxury Add-ons</label>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                  {['Warm Paraffin Wax ($20)', 'Swarovski 3D Charms ($25)', 'Strengthening Keratin Base ($15)'].map((addon) => (
                    <label key={addon} className="flex items-center gap-2 p-3 rounded-xl bg-white/60 border border-[#DFD0C2] text-xs cursor-pointer hover:border-[#C5A059]">
                      <input 
                        type="checkbox"
                        checked={addOns.includes(addon)}
                        onChange={(e) => {
                          if (e.target.checked) setAddOns([...addOns, addon]);
                          else setAddOns(addOns.filter(a => a !== addon));
                        }}
                        className="rounded text-[#C5A059] focus:ring-[#C5A059]"
                      />
                      {addon}
                    </label>
                  ))}
                </div>
              </div>

              <div className="sm:col-span-2 space-y-2">
                <label className="text-xs uppercase tracking-wider text-[#1A1A1A] font-semibold">Special Request or Nail Inspiration</label>
                <textarea 
                  rows={3} 
                  value={clientNotes}
                  onChange={(e) => setClientNotes(e.target.value)}
                  placeholder="Tell us about any specific designs, allergies, or requests..." 
                  className="w-full px-5 py-4 rounded-2xl bg-white/80 border border-[#DFD0C2] text-sm text-[#1A1A1A] focus:outline-none focus:border-[#C5A059] transition-colors"
                ></textarea>
              </div>

              <div className="sm:col-span-2 pt-4 text-center">
                <button type="submit" className="w-full sm:w-auto px-10 py-4 rounded-full bg-[#1A1A1A] text-white font-medium text-xs uppercase tracking-widest hover:bg-[#C5A059] transition-all duration-300 shadow-xl shadow-[#1A1A1A]/10">
                  Book Appointment Now (${selectedService.price})
                </button>
              </div>
            </form>
          </div>
        </div>
      </section>

      {/* Booking Success Modal */}
      {successModal && (
        <div className="fixed inset-0 z-50 bg-black/70 backdrop-blur-sm flex items-center justify-center p-6">
          <div className="bg-white rounded-3xl max-w-md w-full p-8 text-center space-y-6 shadow-2xl animate-in fade-in zoom-in duration-300">
            <div className="w-16 h-16 rounded-full bg-[#F4D9DF] flex items-center justify-center mx-auto text-[#C5A059]">
              <Check className="w-8 h-8" />
            </div>
            <div className="space-y-2">
              <span className="text-xs uppercase tracking-widest text-[#C5A059] font-semibold">Appointment Confirmed</span>
              <h3 className="font-serif text-2xl text-[#1A1A1A]">Thank You, {successModal.clientName}!</h3>
              <p className="text-neutral-600 text-sm">Your reservation <strong className="text-[#1A1A1A]">{successModal.id}</strong> for {successModal.serviceName} has been successfully booked.</p>
            </div>

            <div className="bg-[#F7F2EC] p-4 rounded-2xl text-left space-y-2 text-xs text-neutral-700">
              <div className="flex justify-between"><span>Date &amp; Time:</span> <strong className="text-[#1A1A1A]">{successModal.date} at {successModal.time}</strong></div>
              <div className="flex justify-between"><span>Master Artist:</span> <strong className="text-[#1A1A1A]">{successModal.artistName}</strong></div>
              <div className="flex justify-between"><span>Location:</span> <strong className="text-[#1A1A1A]">458 Madison Ave, NYC</strong></div>
            </div>

            <button 
              onClick={() => setSuccessModal(null)}
              className="w-full py-3.5 rounded-full bg-[#1A1A1A] text-white text-xs font-semibold uppercase tracking-widest hover:bg-[#C5A059] transition-all"
            >
              Done &amp; View Appointments
            </button>
          </div>
        </div>
      )}

      {/* Admin / Client Portal Modal */}
      {adminOpen && (
        <div className="fixed inset-0 z-50 bg-black/70 backdrop-blur-sm flex items-center justify-center p-6">
          <div className="bg-white rounded-3xl max-w-3xl w-full p-8 space-y-6 shadow-2xl max-h-[90vh] overflow-y-auto">
            <div className="flex justify-between items-center border-b border-neutral-200 pb-4">
              <div>
                <span className="text-xs uppercase tracking-widest text-[#C5A059] font-semibold">Studio Management</span>
                <h3 className="font-serif text-2xl text-[#1A1A1A]">Client Appointments Portal</h3>
              </div>
              <button onClick={() => setAdminOpen(false)} className="p-2 rounded-full hover:bg-neutral-100">
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div className="bg-[#F7F2EC] p-4 rounded-2xl">
                <p className="text-xs text-neutral-500 uppercase tracking-wider">Total Bookings</p>
                <p className="font-serif text-3xl text-[#1A1A1A] font-bold mt-1">{bookings.length}</p>
              </div>
              <div className="bg-[#F7F2EC] p-4 rounded-2xl">
                <p className="text-xs text-neutral-500 uppercase tracking-wider">Confirmed Revenue</p>
                <p className="font-serif text-3xl text-[#C5A059] font-bold mt-1">
                  ${bookings.reduce((acc, b) => {
                    const s = SERVICES.find(ser => ser.name === b.serviceName);
                    return acc + (s ? s.price : 95);
                  }, 0)}
                </p>
              </div>
              <div className="bg-[#F7F2EC] p-4 rounded-2xl">
                <p className="text-xs text-neutral-500 uppercase tracking-wider">Active Artists</p>
                <p className="font-serif text-3xl text-[#1A1A1A] font-bold mt-1">{ARTISTS.length}</p>
              </div>
            </div>

            <div className="space-y-4">
              <h4 className="font-serif text-lg font-medium text-[#1A1A1A]">Recent Reservations</h4>
              {bookings.length === 0 ? (
                <p className="text-sm text-neutral-500 text-center py-8">No appointments booked yet. Use the booking form to create reservations.</p>
              ) : (
                <div className="space-y-3">
                  {bookings.map((b) => (
                    <div key={b.id} className="p-4 rounded-2xl border border-neutral-200 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 bg-white hover:border-[#C5A059] transition-colors">
                      <div>
                        <div className="flex items-center gap-2">
                          <span className="font-semibold text-sm text-[#1A1A1A]">{b.clientName}</span>
                          <span className="text-[10px] bg-[#F4D9DF] text-[#C5A059] px-2 py-0.5 rounded-full font-bold">{b.id}</span>
                        </div>
                        <p className="text-xs text-neutral-600 mt-1">
                          {b.serviceName} with <strong className="text-[#1A1A1A]">{b.artistName}</strong> on {b.date} at {b.time}
                        </p>
                        {b.addOns.length > 0 && (
                          <p className="text-[11px] text-[#C5A059] mt-0.5">Add-ons: {b.addOns.join(', ')}</p>
                        )}
                      </div>
                      <div className="flex items-center gap-2">
                        <span className="text-xs px-3 py-1 rounded-full bg-emerald-50 text-emerald-700 font-medium">Confirmed</span>
                        <button 
                          onClick={() => {
                            const updated = bookings.filter(item => item.id !== b.id);
                            saveBookings(updated);
                          }}
                          className="p-2 rounded-full text-neutral-400 hover:text-red-600 hover:bg-red-50 transition-colors"
                          title="Cancel Booking"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>

            <div className="pt-4 flex justify-end">
              <button 
                onClick={() => setAdminOpen(false)}
                className="px-6 py-2.5 rounded-full bg-[#1A1A1A] text-white text-xs font-semibold uppercase tracking-widest hover:bg-[#C5A059]"
              >
                Close Portal
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Footer */}
      <footer className="bg-[#1A1A1A] text-white py-16">
        <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
          <div className="space-y-4 md:col-span-2">
            <a href="#" className="font-serif text-2xl tracking-widest font-bold flex items-center gap-2">
              VELVET &amp; VARNISH
              <span className="inline-block w-2 h-2 rounded-full bg-[#C5A059]"></span>
            </a>
            <p className="text-neutral-400 text-sm font-light max-w-sm leading-relaxed">
              An ultra-luxury nail studio dedicated to precision, organic non-toxic botanicals, and high-fashion nail artistry.
            </p>
          </div>

          <div className="space-y-4">
            <h4 className="font-serif text-lg font-medium text-[#C5A059]">Studio Hours</h4>
            <ul className="text-neutral-400 text-sm space-y-2 font-light">
              <li>Monday – Saturday: 10:00 AM – 8:00 PM</li>
              <li>Sunday: 11:00 AM – 6:00 PM</li>
            </ul>
          </div>

          <div className="space-y-4">
            <h4 className="font-serif text-lg font-medium text-[#C5A059]">Contact &amp; Location</h4>
            <ul className="text-neutral-400 text-sm space-y-2 font-light">
              <li>458 Madison Avenue, Penthouse B</li>
              <li>New York, NY 10022</li>
              <li>concierge@velvetvarnish.com</li>
              <li>+1 (212) 555-8392</li>
            </ul>
          </div>
        </div>

        <div className="max-w-7xl mx-auto px-6 pt-8 border-t border-white/10 flex flex-col sm:flex-row justify-between items-center text-xs text-neutral-500">
          <p>&copy; 2026 Velvet &amp; Varnish Studio. All rights reserved.</p>
          <div className="flex gap-6 mt-4 sm:mt-0">
            <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-white transition-colors">Terms of Service</a>
          </div>
        </div>
      </footer>

    </div>
  );
}
