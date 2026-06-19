import React, { useState, useEffect } from 'react';
import { Phone, MessageSquare, Star, ArrowUpRight, Menu, X, Landmark } from 'lucide-react';

interface NavbarProps {
  onNavigate: (sectionId: string) => void;
  onOpenCrm: () => void;
  inquiryCount: number;
}

export default function Navbar({ onNavigate, onOpenCrm, inquiryCount }: NavbarProps) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 20) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navItems = [
    { label: 'Search', id: 'search-section' },
    { label: 'Properties', id: 'featured-section' },
    { label: 'Services', id: 'services-section' },
    { label: 'Why Us', id: 'why-us-section' },
    { label: 'Investment', id: 'investment-section' },
    { label: 'Blog & Tips', id: 'blog-section' },
    { label: 'Contact', id: 'contact-section' },
  ];

  const handleItemClick = (id: string) => {
    onNavigate(id);
    setIsMobileMenuOpen(false);
  };

  return (
    <header className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
      isScrolled 
        ? 'bg-[#0A2342]/95 backdrop-blur-md shadow-lg border-b border-[#D4AF37]/20 py-3' 
        : 'bg-transparent py-5'
    }`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between">
          
          {/* Logo Brand Brand */}
          <div className="flex items-center gap-3 cursor-pointer" onClick={() => handleItemClick('hero-section')}>
            <div className="w-10 h-10 bg-[#D4AF37] flex items-center justify-center rounded-sm font-serif text-[#0A2342] font-bold text-2xl shadow-md transform transition hover:scale-105 duration-200">
              L
            </div>
            <div>
              <span className="font-serif text-lg sm:text-xl font-bold tracking-tight text-white flex items-center gap-1">
                LAMBA <span className="text-[#D4AF37]">PROPERTIES</span>
              </span>
              <p className="text-[9px] text-[#D4AF37] tracking-widest uppercase font-semibold font-mono block -mt-1">
                Real Estate Excellence in Hisar
              </p>
            </div>
          </div>

          {/* Center Links (Desktop) */}
          <nav className="hidden lg:flex items-center gap-1">
            {navItems.map((item) => (
              <button
                key={item.id}
                onClick={() => handleItemClick(item.id)}
                className="px-3.5 py-1.5 text-sm font-medium text-gray-200 hover:text-[#D4AF37] transition-all duration-200 relative group"
              >
                {item.label}
                <span className="absolute bottom-0 left-3.5 right-3.5 h-[2px] bg-[#D4AF37] transform scale-x-0 group-hover:scale-x-100 transition-transform duration-200" />
              </button>
            ))}
          </nav>

          {/* Left Badge & Actions (Desktop) */}
          <div className="hidden md:flex items-center gap-3">
            {/* Google Rating Badge */}
            <div className="flex items-center gap-2 px-3 py-1 bg-white/5 border border-white/10 rounded-sm text-xs text-white">
              <div className="flex items-center gap-0.5 text-[#D4AF37]">
                <Star className="w-3.5 h-3.5 fill-current" />
                <span className="font-bold">5.0</span>
              </div>
              <span className="text-gray-300 border-l border-white/20 pl-2">355+ Reviews</span>
            </div>

            {/* Simulated CRM Link (Demonstrating Lead Capture) */}
            <button
              onClick={onOpenCrm}
              className="relative p-2 rounded-sm bg-white/5 hover:bg-[#D4AF37]/10 border border-white/10 hover:border-[#D4AF37]/30 transition text-gray-300 hover:text-[#D4AF37] text-xs font-mono group"
              title="View CRM Leads Console"
            >
              CRM Panel
              {inquiryCount > 0 && (
                <span className="absolute -top-1 -right-1 flex h-4 w-4 items-center justify-center rounded-full bg-red-600 text-[9px] font-bold text-white animate-pulse">
                  {inquiryCount}
                </span>
              )}
            </button>

            {/* Secondary Direct Action */}
            <a
              href="tel:+919541611500"
              className="flex items-center gap-1.5 py-2 px-4 text-xs font-bold uppercase tracking-wider rounded-sm border border-[#D4AF37] text-[#D4AF37] bg-transparent hover:bg-[#D4AF37] hover:text-[#0A2342] transition-all duration-300"
            >
              <Phone className="w-3.5 h-3.5" />
              <span>Contact Hotline</span>
            </a>
          </div>

          {/* Mobile Right Controls */}
          <div className="flex items-center gap-2 lg:hidden">
            <button
              onClick={onOpenCrm}
              className="relative p-2 rounded-lg bg-white/5 hover:bg-[#D4AF37]/10 text-gray-300 hover:text-white"
            >
              <span className="text-xs font-mono mr-1">CRM</span>
              {inquiryCount > 0 && (
                <span className="absolute top-1 right-1 h-2.5 w-2.5 rounded-full bg-red-600 animate-pulse" />
              )}
            </button>

            {/* Mobile Hamburguer */}
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="p-2 rounded-lg text-white hover:bg-white/10 focus:outline-none focus:ring-2 focus:ring-[#D4AF37]"
            >
              {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>

        </div>
      </div>

      {/* Mobile Drawer menu */}
      {isMobileMenuOpen && (
        <div className="lg:hidden absolute top-full left-0 right-0 bg-[#0A2342] border-b border-[#D4AF37]/20 shadow-xl overflow-hidden animate-in fade-in slide-in-from-top-4 duration-300">
          <div className="px-4 pt-2 pb-6 space-y-2">
            
            <div className="flex items-center justify-between px-3 py-2 bg-white/5 rounded-lg mb-4">
              <div className="flex items-center gap-1 text-[#D4AF37]">
                <Star className="w-4 h-4 fill-current" />
                <span className="font-bold text-sm">5.0 Rating</span>
              </div>
              <span className="text-xs text-gray-300">355+ Google Reviews</span>
            </div>

            {navItems.map((item) => (
              <button
                key={item.id}
                onClick={() => handleItemClick(item.id)}
                className="block w-full text-left px-4 py-3 rounded-lg text-base font-medium text-gray-200 hover:text-white hover:bg-white/5 transition-all duration-200"
              >
                {item.label}
              </button>
            ))}

            <div className="pt-4 grid grid-cols-2 gap-3">
              <a
                href="whatsapp://send?phone=+919541611500&text=Hello Lamba Properties, I am interested in property consulting in Hisar."
                className="flex items-center justify-center gap-2 py-3 px-4 rounded-lg bg-green-600 text-white font-semibold text-sm hover:bg-green-700 transition"
              >
                <MessageSquare className="w-4 h-4 fill-current" />
                <span>WhatsApp</span>
              </a>
              <a
                href="tel:+919541611500"
                className="flex items-center justify-center gap-2 py-3 px-4 rounded-lg bg-[#D4AF37] text-[#0A2342] font-bold text-sm hover:bg-[#b89529] transition"
              >
                <Phone className="w-4 h-4" />
                <span>Call Now</span>
              </a>
            </div>

          </div>
        </div>
      )}
    </header>
  );
}
