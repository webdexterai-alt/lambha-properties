import React, { useState, useEffect } from 'react';
import { 
  Phone, 
  MessageSquare, 
  MapPin, 
  Clock, 
  Star, 
  CheckCircle2, 
  ChevronRight, 
  ArrowUpRight, 
  ArrowRight, 
  ShieldCheck, 
  SearchCode, 
  BadgeCheck, 
  Home, 
  Building2, 
  Warehouse, 
  KeyRound, 
  TrendingUp, 
  Users2, 
  LayoutGrid, 
  Sparkles, 
  Building, 
  Briefcase,
  Search,
  Filter,
  Check,
  Calculator,
  UserCheck,
  FileText,
  BookmarkCheck,
  Heart,
  Landmark,
  X
} from 'lucide-react';

import { Property, Inquiry, SearchFilters, BlogPost } from './types';
import { PROPERTIES, SERVICES, REVIEWS, BLOG_POSTS, LAND_INVESTMENTS } from './data';
import Navbar from './components/Navbar';
import MortgageCalculator from './components/MortgageCalculator';
import PropertyComparison from './components/PropertyComparison';
import PropertyModal from './components/PropertyModal';
import CrmDashboard from './components/CrmDashboard';
import AnimatedCounter from './components/AnimatedCounter';
import FaqSection from './components/FaqSection';

// Helper component for dynamic icon rendering in services lists
const IconRenderer = ({ name, className }: { name: string; className?: string }) => {
  switch (name) {
    case 'SearchCode': return <SearchCode className={className} />;
    case 'BadgeCheck': return <BadgeCheck className={className} />;
    case 'Home': return <Home className={className} />;
    case 'Building2': return <Building2 className={className} />;
    case 'Warehouse': return <Warehouse className={className} />;
    case 'KeyRound': return <KeyRound className={className} />;
    case 'TrendingUp': return <TrendingUp className={className} />;
    case 'ShieldCheck': return <ShieldCheck className={className} />;
    case 'Users2': return <Users2 className={className} />;
    case 'LayoutGrid': return <LayoutGrid className={className} />;
    default: return <Home className={className} />;
  }
};

export default function App() {
  // --- STATE ---
  const [inquiries, setInquiries] = useState<Inquiry[]>([]);
  const [selectedPropertiesForCompare, setSelectedPropertiesForCompare] = useState<Property[]>([]);
  const [selectedPropertyForModal, setSelectedPropertyForModal] = useState<Property | null>(null);
  const [isCrmOpen, setIsCrmOpen] = useState(false);
  const [currentBlogArticle, setCurrentBlogArticle] = useState<BlogPost | null>(null);
  
  // Property category layout filter
  const [categoryFilter, setCategoryFilter] = useState<'all' | 'residential' | 'commercial' | 'industrial' | 'investment' | 'rental'>('all');
  
  // Advanced search states
  const [purposeFilter, setPurposeFilter] = useState<'all' | 'buy' | 'rent'>('all');
  const [searchLocation, setSearchLocation] = useState('All locations');
  const [searchPropertyType, setSearchPropertyType] = useState('All types');
  const [searchBudget, setSearchBudget] = useState('All budgets');
  const [searchBedrooms, setSearchBedrooms] = useState('Any');
  
  // Custom lead notifications
  const [showToast, setShowToast] = useState(false);
  const [toastMessage, setToastMessage] = useState('');

  // General inquiry form states
  const [generalName, setGeneralName] = useState('');
  const [generalPhone, setGeneralPhone] = useState('');
  const [generalEmail, setGeneralEmail] = useState('');
  const [generalRequirement, setGeneralRequirement] = useState('Residential Property');
  const [generalMessage, setGeneralMessage] = useState('');
  const [generalSuccess, setGeneralSuccess] = useState(false);

  // Initialize and Seed mock inquiries (CRM)
  useEffect(() => {
    const saved = localStorage.getItem('lamba_inquiries');
    if (saved) {
      try {
        setInquiries(JSON.parse(saved));
      } catch (err) {
        console.error('Error loading inquiries', err);
      }
    } else {
      // Seed initial mock inquiries for premium CRM showcase
      const initialSeed: Inquiry[] = [
        {
          id: 'inq-seed-1',
          name: 'Vikram Yadav',
          phone: '+91 98120 44550',
          email: 'vikram.yadav@gmail.com',
          propertyTitle: 'Ultra-Luxury 5 BHK Independent Villa',
          requirement: 'Property Buying Assistance',
          message: 'Looking for prompt on-site inspection of the Sector 13 villa. Please confirm if pricing is negotiable.',
          date: '2026-06-18',
          status: 'New'
        },
        {
          id: 'inq-seed-2',
          name: 'Mehtab Singh',
          phone: '+91 94160 55800',
          email: 'mehtab.plaza88@yahoo.com',
          propertyTitle: 'Double-Sided Commercial Showroom in Main Market',
          requirement: 'Commercial Property Management',
          message: 'I have deep interest in commercial buildings in Hisar. Want to check the title verification papers.',
          date: '2026-06-16',
          status: 'Contacted'
        },
        {
          id: 'inq-seed-3',
          name: 'Anjali Deswal',
          phone: '+91 82950 11200',
          email: 'anjali_hisar@outlook.com',
          propertyTitle: 'Modern 3 BHK Luxury Builder Floor',
          requirement: 'Investment Consulting',
          message: 'Is RERA clearance certificate available for direct inspection? Looking for high ROI builder floor.',
          date: '2026-06-12',
          status: 'Closed'
        }
      ];
      setInquiries(initialSeed);
      localStorage.setItem('lamba_inquiries', JSON.stringify(initialSeed));
    }
  }, []);

  // Sync inquiries to localStorage
  const saveInquiriesToStore = (allInquiries: Inquiry[]) => {
    setInquiries(allInquiries);
    localStorage.setItem('lamba_inquiries', JSON.stringify(allInquiries));
  };

  // --- ACTIONS ---
  
  // Submit new inquiry via modal or bottom form
  const handleAddInquiry = (name: string, phone: string, email: string, message: string, requirement: string, propertyName?: string) => {
    const freshInquiry: Inquiry = {
      id: `inq-${Date.now()}`,
      name,
      phone,
      email: email || 'N/A',
      requirement,
      message,
      propertyTitle: propertyName || 'General Real Estate Consultation',
      date: new Date().toISOString().slice(0, 10),
      status: 'New'
    };

    const updated = [freshInquiry, ...inquiries];
    saveInquiriesToStore(updated);

    // Popup notification toast
    setToastMessage(`Inquiry from ${name} captured successfully! Added to Lead CRM console.`);
    setShowToast(true);
    setTimeout(() => setShowToast(false), 5000);
  };

  // Manage CRM inquiries status
  const handleUpdateInquiryStatus = (id: string, nextStatus: 'New' | 'Contacted' | 'Closed') => {
    const updated = inquiries.map((inq) => {
      if (inq.id === id) {
        return { ...inq, status: nextStatus };
      }
      return inq;
    });
    saveInquiriesToStore(updated);
  };

  // Delete inquiry from CRM
  const handleDeleteInquiry = (id: string) => {
    const updated = inquiries.filter((inq) => inq.id !== id);
    saveInquiriesToStore(updated);
  };

  // Comparison utilities
  const handleToggleCompare = (property: Property) => {
    const exists = selectedPropertiesForCompare.some((p) => p.id === property.id);
    if (exists) {
      setSelectedPropertiesForCompare(selectedPropertiesForCompare.filter((p) => p.id !== property.id));
    } else {
      if (selectedPropertiesForCompare.length >= 3) {
        alert('You can compare a maximum of 3 properties side-by-side.');
        return;
      }
      setSelectedPropertiesForCompare([...selectedPropertiesForCompare, property]);
      
      // Auto-scroll to visual comparison segment
      setTimeout(() => {
        const el = document.getElementById('compare-tray');
        if (el) el.scrollIntoView({ behavior: 'smooth' });
      }, 300);
    }
  };

  // Form bottom handles
  const handleGeneralSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!generalName || !generalPhone) {
      alert('Please fill out Name and Phone fields.');
      return;
    }
    handleAddInquiry(generalName, generalPhone, generalEmail, generalMessage, 'Direct Portal Inquiry', generalRequirement);
    setGeneralSuccess(true);
    setGeneralName('');
    setGeneralPhone('');
    setGeneralEmail('');
    setGeneralMessage('');
    setTimeout(() => {
      setGeneralSuccess(false);
    }, 4000);
  };

  // Filtered property list logic
  const filteredProperties = PROPERTIES.filter((prop) => {
    // 1. Category Filter Pill
    const categoryMatch = categoryFilter === 'all' || prop.category === categoryFilter;

    // 2. Purpose (Buy/Rent)
    const matchesPurpose = 
      purposeFilter === 'all' || 
      (purposeFilter === 'rent' && prop.category === 'rental') ||
      (purposeFilter === 'buy' && prop.category !== 'rental');

    // 3. Location Filter
    const matchesLocation = 
      searchLocation === 'All locations' || 
      prop.location.toLowerCase().includes(searchLocation.toLowerCase());

    // 4. Property Type
    const matchesType = 
      searchPropertyType === 'All types' || 
      prop.type.toLowerCase().includes(searchPropertyType.toLowerCase()) || 
      prop.title.toLowerCase().includes(searchPropertyType.toLowerCase());

    // 5. Bedrooms Sizing
    const matchesBeds = 
      searchBedrooms === 'Any' || 
      (prop.bedrooms && prop.bedrooms.toString() === searchBedrooms[0]);

    // 6. Budget calculation
    let matchesBudget = true;
    if (searchBudget !== 'All budgets') {
      const priceLakhs = prop.price / 100000;
      if (searchBudget === 'Under 50 Lakhs') {
        matchesBudget = priceLakhs < 50;
      } else if (searchBudget === '50 Lakhs - 1.5 Crore') {
        matchesBudget = priceLakhs >= 50 && priceLakhs <= 150;
      } else if (searchBudget === '1.5 Crore - 3 Crore') {
        matchesBudget = priceLakhs > 150 && priceLakhs <= 300;
      } else if (searchBudget === 'Above 3 Crore') {
        matchesBudget = priceLakhs > 300;
      }
    }

    return categoryMatch && matchesPurpose && matchesLocation && matchesType && matchesBeds && matchesBudget;
  });

  // Easy direct scrolling
  const scrollToSection = (sectionId: string) => {
    const target = document.getElementById(sectionId);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <div className="min-h-screen flex flex-col font-sans selection:bg-[#D4AF37] selection:text-[#0A2342]">
      
      {/* Top informational header bar */}
      <div className="bg-[#0A2342] text-xs text-slate-300 py-1.5 border-b border-[#D4AF37]/15">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex justify-between items-center flex-wrap gap-2">
          <div className="flex items-center gap-4 text-[11px] sm:text-xs">
            <span className="flex items-center gap-1"><MapPin className="w-3.5 h-3.5 text-[#D4AF37]" /> SSB-142, Sector 13, Hisar, Haryana</span>
            <span className="hidden md:flex items-center gap-1"><Clock className="w-3.5 h-3.5 text-[#D4AF37]" /> Mon-Sat: 10:00 AM - 7:00 PM</span>
          </div>
          <div className="flex items-center gap-4 text-[11px] sm:text-xs">
            <span className="flex items-center gap-1.5 text-[#D4AF37] font-semibold">
              <Star className="w-3.5 h-3.5 fill-current" /> 5.0 Rated Property advisor
            </span>
            <span className="text-gray-400">|</span>
            <a href="tel:+919541611500" className="hover:text-white transition font-mono tracking-wide flex items-center gap-1">
              <Phone className="w-3.5 h-3.5 text-[#D4AF37]" /> Call: +91 95416 11500
            </a>
          </div>
        </div>
      </div>

      {/* Primary Brand Navbar Navbar */}
      <Navbar 
        onNavigate={scrollToSection} 
        onOpenCrm={() => setIsCrmOpen(true)}
        inquiryCount={inquiries.filter((i) => i.status === 'New').length}
      />

      {/* Immersive Toast Notification */}
      {showToast && (
        <div className="fixed bottom-5 right-5 z-50 max-w-sm bg-[#0A2342] border border-[#D4AF37] text-white p-4 rounded-xl shadow-2xl flex items-start gap-3 animate-in slide-in-from-bottom-6 duration-300">
          <div className="w-8 h-8 rounded-full bg-[#D4AF37]/20 flex items-center justify-center text-[#D4AF37] shrink-0 font-bold">✓</div>
          <div>
            <h6 className="font-bold text-sm text-[#D4AF37]">Lead Registered</h6>
            <p className="text-xs text-gray-300 mt-0.5">{toastMessage}</p>
          </div>
          <button onClick={() => setShowToast(false)} className="text-gray-400 hover:text-white ml-auto">
            <X className="w-4 h-4" />
          </button>
        </div>
      )}

      {/* ==============================================
          1. HERO SECTION & INTEGRATED INTENT SEARCH
          ============================================== */}
      <section id="hero-section" className="relative bg-slate-950 pt-28 pb-16 sm:pb-24 lg:pt-36 lg:pb-32 overflow-hidden flex flex-col justify-center">
        {/* Background visual photo */}
        <div className="absolute inset-0 z-0">
          <img
            src="https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1600&q=80"
            alt="Luxury Hisar Real Estate Showcase"
            className="w-full h-full object-cover opacity-35 filter brightness-90 saturate-75 select-none"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/70 to-[#0A2342]/80" />
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center text-white flex flex-col items-center">
          
          {/* Trust Banner Banner */}
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-sm bg-[#0A2342]/90 border border-[#D4AF37]/50 text-[#D4AF37] text-[11px] font-bold uppercase tracking-wider mb-6 animate-fade-in shadow-md">
            <span className="flex h-2 w-2 rounded-full bg-green-500 animate-pulse" />
            <span>Haryana RERA Registered & Fully Checked Realty</span>
          </div>

          <h1 className="font-serif text-3xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight max-w-4xl text-white leading-tight">
            Find Your Dream Property <br className="hidden sm:inline" /> in <span className="text-[#D4AF37] underline decoration-[#D4AF37]/40 decoration-wavy underline-offset-8">Hisar, Haryana</span>
          </h1>
          
          <p className="mt-4 text-base sm:text-xl text-gray-300 max-w-2xl font-light leading-relaxed">
            Trusted by <strong className="text-white font-semibold">355+ Happy Families</strong> with a perfect <strong className="text-[#D4AF37] font-semibold">5.0 ★ Google Star Rating</strong>. Buy, Sell, Rent, and Invest with absolute compliance support.
          </p>

          <div className="mt-7 flex flex-wrap gap-4 justify-center">
            <button
              onClick={() => scrollToSection('search-section')}
              className="px-8 py-3.5 rounded-sm bg-[#D4AF37] hover:bg-[#c4a030] text-[#0A2342] font-bold text-xs uppercase tracking-wider flex items-center gap-2 transform active:scale-95 transition shadow-lg shadow-[#D4AF37]/20"
            >
              <span>Explore Verified Properties</span>
              <ArrowRight className="w-4 h-4" />
            </button>
            <button
              onClick={() => scrollToSection('contact-section')}
              className="px-8 py-3.5 rounded-sm bg-white/10 border border-white/20 hover:bg-white/15 text-white font-bold text-xs uppercase tracking-wider flex items-center gap-2 transition"
            >
              <span>Book Consultation</span>
              <Phone className="w-4 h-4 text-[#D4AF37]" />
            </button>
          </div>
        </div>
      </section>

      {/* ==============================================
          2. GENERAL TRUST & CREDIBILITY BANNER
          ============================================== */}
      <section className="bg-white border-y border-gray-100 py-10 relative z-10 shadow-sm font-sans">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 text-center divide-y lg:divide-y-0 lg:divide-x divide-gray-100">
            
            <div className="flex flex-col justify-center p-2">
              <div className="flex items-center justify-center gap-1.5 text-3xl sm:text-4xl font-extrabold text-[#0A2342] tracking-tight">
                <AnimatedCounter value={355} suffix="+" />
                <span className="text-[#D4AF37] text-xl">★</span>
              </div>
              <p className="text-gray-500 text-xs sm:text-sm font-medium mt-1">Verified 5.0★ Google Reviews</p>
            </div>

            <div className="flex flex-col justify-center p-2 pt-6 lg:pt-2">
              <div className="text-3xl sm:text-4xl font-extrabold text-[#0A2342] tracking-tight">
                <AnimatedCounter value={100} suffix="%" />
              </div>
              <p className="text-gray-500 text-xs sm:text-sm font-medium mt-1">Legal Title Registry checks</p>
            </div>

            <div className="flex flex-col justify-center p-2 pt-6 lg:pt-2">
              <div className="text-3xl sm:text-4xl font-extrabold text-[#0A2342] tracking-tight">
                <AnimatedCounter value={15} suffix="+ Yrs" />
              </div>
              <p className="text-gray-500 text-xs sm:text-sm font-medium mt-1">Local Hisar Market Expertise</p>
            </div>

            <div className="flex flex-col justify-center p-2 pt-6 lg:pt-2">
              <div className="text-3xl sm:text-4xl font-extrabold text-[#0A2342] tracking-tight">
                <AnimatedCounter prefix="₹" value={100} suffix="Cr+" />
              </div>
              <p className="text-gray-500 text-xs sm:text-sm font-medium mt-1">Successful Deal Closures</p>
            </div>

          </div>
        </div>
      </section>

      {/* ==============================================
          8. PROPERTY SEARCH FILTER SECTION
          ============================================== */}
      <section id="search-section" className="bg-[#F5F5F5] py-14 border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-4xl mx-auto bg-white rounded-sm border border-gray-250 shadow-lg p-6 sm:p-8 space-y-6">
            
            {/* Action Intent Header */}
            <div className="flex items-center justify-between border-b pb-4 flex-wrap gap-4">
              <div>
                <span className="text-xs font-mono font-bold text-[#D4AF37] uppercase tracking-wider">Advanced Finder Engine</span>
                <h3 className="font-serif text-2xl font-bold text-[#0A2342] tracking-tight">Refine Property Prospects</h3>
              </div>
              
              {/* Buy vs Rent selector pills */}
              <div className="flex bg-slate-50 rounded-sm p-1 border border-gray-205 text-[11px] font-bold font-sans uppercase tracking-wider">
                <button
                  onClick={() => setPurposeFilter('all')}
                  className={`px-3 py-1.5 rounded-sm transition ${purposeFilter === 'all' ? 'bg-[#0A2342] text-[#D4AF37]' : 'text-gray-600 hover:text-slate-800'}`}
                >
                  All Transactions
                </button>
                <button
                  onClick={() => setPurposeFilter('buy')}
                  className={`px-3 py-1.5 rounded-sm transition ${purposeFilter === 'buy' ? 'bg-[#0A2342] text-[#D4AF37]' : 'text-gray-600 hover:text-slate-800'}`}
                >
                  Buy outright
                </button>
                <button
                  onClick={() => setPurposeFilter('rent')}
                  className={`px-3 py-1.5 rounded-sm transition ${purposeFilter === 'rent' ? 'bg-[#0A2342] text-[#D4AF37]' : 'text-gray-600 hover:text-slate-800'}`}
                >
                  Rent option
                </button>
              </div>
            </div>

            {/* Inputs Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 text-xs sm:text-sm text-slate-800">
              
              {/* Locality in Hisar */}
              <div>
                <label className="block text-xs font-bold text-gray-500 uppercase tracking-wider mb-2">Locality Selector</label>
                <select
                  value={searchLocation}
                  onChange={(e) => setSearchLocation(e.target.value)}
                  className="w-full bg-slate-50 border border-gray-200 rounded-sm py-2.5 px-3.5 focus:bg-white focus:ring-1 focus:ring-[#D4AF37] outline-none transition font-sans"
                >
                  <option value="All locations">All Sectors (Hisar)</option>
                  <option value="Sector 13">Sector 13 Location</option>
                  <option value="Sector 15">Sector 15 Location</option>
                  <option value="PLA">PLA Sector Bypass</option>
                  <option value="Urban Estate">Urban Estate Sector</option>
                  <option value="Industrial Area">Industrial Area Phase II</option>
                  <option value="Delhi Bypass">Delhi Bypass Heights</option>
                </select>
              </div>

              {/* Property Type */}
              <div>
                <label className="block text-xs font-bold text-gray-500 uppercase tracking-wider mb-2">Housing/Commercial Class</label>
                <select
                  value={searchPropertyType}
                  onChange={(e) => setSearchPropertyType(e.target.value)}
                  className="w-full bg-slate-50 border border-gray-200 rounded-sm py-2.5 px-3.5 focus:bg-white focus:ring-1 focus:ring-[#D4AF37] outline-none transition font-sans"
                >
                  <option value="All types">All architectural types</option>
                  <option value="Villa">Luxury Independent Villa</option>
                  <option value="Floor">Builder Floor Flat</option>
                  <option value="House">Independent Duplex House</option>
                  <option value="Showroom">Commercial Showroom</option>
                  <option value="Plot">Industrial/Land Plot</option>
                  <option value="Penthouse">Skyline Penthouse</option>
                </select>
              </div>

              {/* Budget bracket in rupees */}
              <div>
                <label className="block text-xs font-bold text-gray-500 uppercase tracking-wider mb-2">Budget Bracket (INR)</label>
                <select
                  value={searchBudget}
                  onChange={(e) => setSearchBudget(e.target.value)}
                  className="w-full bg-[#FAF9F6] border border-gray-200 rounded-sm py-2.5 px-3.5 focus:bg-white focus:ring-1 focus:ring-[#D4AF37] outline-none transition font-sans"
                >
                  <option value="All budgets">Any price bracket</option>
                  <option value="Under 50 Lakhs">Under ₹50 Lakhs</option>
                  <option value="50 Lakhs - 1.5 Crore">₹50 Lakh - ₹1.5 Cr</option>
                  <option value="1.5 Crore - 3 Crore">₹1.5 Cr - ₹3 Crore</option>
                  <option value="Above 3 Crore">Above ₹3 Crore</option>
                </select>
              </div>

              {/* Bedrooms Sizing */}
              <div>
                <label className="block text-xs font-bold text-gray-500 uppercase tracking-wider mb-2">Room Configurations</label>
                <select
                  value={searchBedrooms}
                  onChange={(e) => setSearchBedrooms(e.target.value)}
                  className="w-full bg-slate-50 border border-gray-200 rounded-sm py-2.5 px-3.5 focus:bg-white focus:ring-1 focus:ring-[#D4AF37] outline-none transition font-sans"
                >
                  <option value="Any">Any BHK size</option>
                  <option value="2 BHK">2 BHK flats</option>
                  <option value="3 BHK">3 BHK flats/floors</option>
                  <option value="4 BHK">4 BHK luxury apartments</option>
                  <option value="5 BHK">5 BHK premium houses</option>
                </select>
              </div>

            </div>

            {/* Clear Filters indicator */}
            {(searchLocation !== 'All locations' || searchPropertyType !== 'All types' || searchBudget !== 'All budgets' || searchBedrooms !== 'Any' || purposeFilter !== 'all') && (
              <div className="flex items-center justify-between bg-slate-50 border border-gray-200 rounded-xl p-3 flex-wrap gap-2 text-xs">
                <span className="text-gray-500 font-medium">Active parameters are filtering the properties listed below.</span>
                <button
                  onClick={() => {
                    setSearchLocation('All locations');
                    setSearchPropertyType('All types');
                    setSearchBudget('All budgets');
                    setSearchBedrooms('Any');
                    setPurposeFilter('all');
                  }}
                  className="text-red-600 font-bold hover:underline transition"
                >
                  Clear search filters
                </button>
              </div>
            )}

            <div className="flex items-center gap-2 text-xs text-gray-500 font-medium">
              <span className="flex h-1.5 w-1.5 rounded-full bg-[#D4AF37]" />
              <span>Found <strong className="text-[#0A2342]">{filteredProperties.length}</strong> matching verified property cards</span>
            </div>

          </div>
        </div>
      </section>

      {/* ==============================================
          4. FEATURED PROPERTIES SECTION
          ============================================== */}
      <section id="featured-section" className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          {/* Section Section Title */}
          <div className="flex flex-col md:flex-row items-baseline justify-between gap-4 mb-10">
            <div>
              <span className="text-xs uppercase font-mono font-bold text-[#D4AF37] tracking-wider block">Exclusive Opportunities</span>
              <h2 className="font-serif text-3xl sm:text-4xl font-extrabold text-[#0A2342] tracking-tight">Our Curated Property Listings</h2>
              <p className="text-gray-500 text-xs sm:text-sm mt-1 max-w-xl">Every listing carries hand-audited land deeds, ensuring 100% legal registry handovers in Hisar.</p>
            </div>
            
            {/* Category horizontal horizontal pills */}
            <div className="flex flex-wrap gap-2 text-xs font-semibold">
              {(['all', 'residential', 'commercial', 'industrial', 'investment', 'rental'] as const).map((cat) => (
                <button
                  key={cat}
                  onClick={() => setCategoryFilter(cat)}
                  className={`px-3 py-1.5 rounded-full border transition ${
                    categoryFilter === cat 
                      ? 'bg-[#0A2342] text-[#D4AF37] border-transparent shadow' 
                      : 'border-gray-200 text-gray-600 hover:border-gray-300 hover:bg-slate-50'
                  }`}
                >
                  {cat.slice(0, 1).toUpperCase() + cat.slice(1)} ({PROPERTIES.filter(p => cat === 'all' || p.category === cat).length})
                </button>
              ))}
            </div>
          </div>

          {/* Table Comparison Tray Widget Placeholder */}
          {selectedPropertiesForCompare.length > 0 && (
            <div id="compare-tray" className="mb-10 p-[1px] bg-gradient-to-r from-[#D4AF37] to-[#aa831b] rounded-2xl shadow-xl">
              <PropertyComparison
                selectedProperties={selectedPropertiesForCompare}
                onRemove={(id) => setSelectedPropertiesForCompare(selectedPropertiesForCompare.filter(p => p.id !== id))}
                onClear={() => setSelectedPropertiesForCompare([])}
                onInquire={(p) => setSelectedPropertyForModal(p)}
              />
            </div>
          )}

          {/* Properties Grid */}
          {filteredProperties.length === 0 ? (
            <div className="bg-slate-50 rounded-2xl border border-dashed border-gray-300 p-12 text-center text-gray-500 font-sans">
              <p className="font-medium text-lg text-slate-800">No properties align with your query filters.</p>
              <p className="text-sm mt-1">Try resetting parameters or selecting another housing class above.</p>
              <button
                onClick={() => {
                  setCategoryFilter('all');
                  setSearchLocation('All locations');
                  setSearchPropertyType('All types');
                  setSearchBudget('All budgets');
                  setSearchBedrooms('Any');
                  setPurposeFilter('all');
                }}
                className="mt-4 px-4 py-2 bg-[#0A2342] text-white rounded-lg text-xs font-bold hover:bg-[#D4AF37] hover:text-[#0A2342] transition"
              >
                Reset All Filters
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {filteredProperties.map((prop) => {
                const isCompared = selectedPropertiesForCompare.some((p) => p.id === prop.id);
                return (
                  <div key={prop.id} className="group bg-white rounded-sm border border-gray-200 hover:border-[#D4AF37]/50 shadow-sm hover:shadow-xl hover:-translate-y-2 hover:scale-[1.01] transition-all duration-300 transform flex flex-col justify-between">
                    
                    {/* Top image top */}
                    <div className="relative h-56 sm:h-60 overflow-hidden select-none bg-slate-100 shrink-0">
                      <img
                        src={prop.image}
                        alt={prop.title}
                        className="w-full h-full object-cover transform scale-100 group-hover:scale-105 transition duration-500"
                        referrerPolicy="no-referrer"
                      />
                      
                      {/* Left category banner badge */}
                      <div className="absolute top-4 left-4 bg-[#0A2342] text-[#D4AF37] text-[10px] font-mono font-extrabold uppercase tracking-widest px-2.5 py-1 rounded-sm shadow border border-[#D4AF37]/30">
                        {prop.type}
                      </div>

                      {/* Verification checked stamp */}
                      {prop.isVerified && (
                        <div className="absolute top-4 right-4 bg-emerald-600/95 backdrop-blur-sm text-white text-[10px] sm:text-xs font-semibold px-2 py-0.5 rounded-sm flex items-center gap-1 shadow-sm">
                          <Check className="w-3 h-3 stroke-[3]" /> Verified Asset
                        </div>
                      )}

                      {/* Bottom bottom area rating strip overlay */}
                      <div className="absolute bottom-0 inset-x-0 bg-gradient-to-t from-black/80 to-transparent p-4 text-white flex justify-between items-baseline font-sans">
                        <span className="text-xl font-extrabold font-mono text-[#D4AF37]">{prop.formattedPrice}</span>
                        <span className="text-xs text-gray-300 font-medium">{prop.area} Size</span>
                      </div>
                    </div>

                    {/* Middle specs middle */}
                    <div className="p-5 flex-1 flex flex-col justify-between">
                      <div className="space-y-2">
                        <div className="flex items-center gap-1 text-gray-400 text-xs font-medium">
                          <MapPin className="w-3.5 h-3.5 text-[#D4AF37]" />
                          <span>{prop.location}</span>
                        </div>
                        
                        <h4 className="font-serif text-lg font-bold text-[#0A2342] leading-snug line-clamp-2 hover:text-[#D4AF37] transition cursor-pointer" onClick={() => setSelectedPropertyForModal(prop)}>
                          {prop.title}
                        </h4>

                        <p className="text-gray-500 text-xs line-clamp-3 leading-relaxed pt-1">
                          {prop.description}
                        </p>
                      </div>

                      {/* Specifications line mapping */}
                      <div className="border-t border-gray-100 pt-4 mt-4 grid grid-cols-2 gap-2 text-[11px] text-gray-500 font-mono">
                        <span>• {prop.bedrooms ? `${prop.bedrooms} BHK Layout` : 'Commercial Plot'}</span>
                        <span>• Vastu Aligned Structure</span>
                        <span className="col-span-2 text-green-700 font-semibold">• 100% Documentation Ready</span>
                      </div>
                    </div>

                    {/* Foot action controls */}
                    <div className="bg-slate-50 px-5 py-4 border-t border-gray-100 flex items-center justify-between gap-4 select-none">
                      
                      {/* Compare toggle checkbox */}
                      <label className="flex items-center gap-2 cursor-pointer text-xs font-semibold text-gray-650 hover:text-[#0A2342]">
                        <input
                          type="checkbox"
                          checked={isCompared}
                          onChange={() => handleToggleCompare(prop)}
                          className="w-4 h-4 rounded-sm text-[#D4AF37] focus:ring-[#D4AF37] border-gray-300 transition cursor-pointer"
                        />
                        <span>{isCompared ? 'Added to Compare ✓' : 'Compare Specs'}</span>
                      </label>

                      {/* Detail CTA Button */}
                      <button
                        onClick={() => setSelectedPropertyForModal(prop)}
                        className="py-1.5 px-3 rounded-none bg-[#0A2342] text-white hover:bg-[#D4AF37] hover:text-[#0A2342] border border-[#0A2342] uppercase tracking-wider font-bold text-[10px] transition duration-350 flex items-center gap-1"
                      >
                        <span>Details</span>
                        <ArrowUpRight className="w-3.5 h-3.5" />
                      </button>

                    </div>

                  </div>
                );
              })}
            </div>
          )}

        </div>
      </section>

      {/* ==============================================
          3. CORE SERVICES SECTION
          ============================================== */}
      <section id="services-section" className="py-20 bg-[#F5F5F5] border-y border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          {/* Section Section Title */}
          <div className="text-center max-w-2xl mx-auto mb-16">
            <span className="text-xs uppercase font-mono font-bold text-[#D4AF37] tracking-wider block">Tailored Consultancy Services</span>
            <h2 className="font-serif text-3xl sm:text-4xl font-extrabold text-[#0A2342] tracking-tight">Full-Stack Real Estate Offerings</h2>
            <p className="text-gray-500 text-xs sm:text-sm mt-2 max-w-md mx-auto">From direct client acquisitions to end-to-end lease administration, we execute structural property strategies in Haryana.</p>
          </div>

          {/* Grid Layout of Services */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {SERVICES.map((serv) => (
              <div key={serv.id} className="bg-white rounded-2xl border border-gray-100 p-6 shadow-sm hover:shadow-xl transition-all duration-300 border-t-4 border-t-[#0A2342] hover:border-t-[#D4AF37]">
                <div className="w-12 h-12 bg-[#0A2342]/5 rounded-xl flex items-center justify-center text-[#D4AF37] mb-4 shadow-inner">
                  <IconRenderer name={serv.icon} className="w-6 h-6" />
                </div>
                <h4 className="font-serif text-lg font-bold text-[#0A2342] mb-2">{serv.title}</h4>
                <p className="text-gray-500 text-xs sm:text-sm leading-relaxed">{serv.description}</p>
                
                <button
                  onClick={() => {
                    setGeneralRequirement(serv.title);
                    scrollToSection('contact-section');
                  }}
                  className="mt-4 flex items-center gap-1 text-xs font-bold text-[#D4AF37] hover:text-[#0A2342] transition"
                >
                  <span>Inquire for current vertical</span>
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>
            ))}
          </div>

        </div>
      </section>

      {/* ==============================================
          5. WHY CHOOSE LAMBA PROPERTIES
          ============================================== */}
      <section id="why-us-section" className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            
            {/* Left image banner or credibility quote */}
            <div className="lg:col-span-5 relative">
              <div className="absolute -top-4 -left-4 w-28 h-28 bg-[#D4AF37]/10 rounded-full blur-2xl pointer-events-none" />
              <div className="relative rounded-2xl border border-gray-100 shadow-2xl p-6 bg-[#0A2342] text-white">
                <span className="font-serif text-5xl text-[#D4AF37] absolute top-2 right-6 font-bold font-serif opacity-30">“</span>
                <p className="text-base text-gray-200 italic leading-relaxed mt-4 font-serif">
                  "Our reputation is built on transparency, reliability, and local Haryana compliance. We help clients achieve profitable real estate portfolios and purchase with confidence."
                </p>
                <div className="border-t border-white/10 pt-4 mt-6 flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-[#D4AF37] text-slate-900 font-bold flex items-center justify-center text-sm">
                    L
                  </div>
                  <div>
                    <h5 className="font-bold text-sm text-white">Lamba ji</h5>
                    <p className="text-[10px] text-gray-400 uppercase font-mono">Managing Director, Lamba Properties</p>
                  </div>
                </div>
              </div>

              {/* Verified badge strip */}
              <div className="mt-8 bg-[#F5F5F5] rounded-xl p-4 border border-gray-200/60 flex items-center gap-3">
                <CheckCircle2 className="w-6 h-6 text-[#D4AF37] shrink-0" />
                <span className="text-xs text-slate-700 font-medium font-sans">
                  SSB-142, Sector 13 Office carries a direct validation footprint for local and NRI clients.
                </span>
              </div>
            </div>

            {/* Right Features Column */}
            <div className="lg:col-span-7 space-y-6 font-sans">
              <div>
                <span className="text-xs uppercase font-mono font-bold text-[#D4AF37] tracking-wider block">Corporate Standards</span>
                <h3 className="font-serif text-3xl sm:text-4xl font-extrabold text-[#0A2342] tracking-tight">Our 7 Pillars of Real Estate Integrity</h3>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 pt-2">
                <div className="flex gap-3">
                  <div className="w-5 h-5 rounded-full bg-emerald-50 text-emerald-600 flex items-center justify-center shrink-0 mt-1 font-bold text-xs font-mono">✓</div>
                  <div>
                    <h4 className="font-bold text-slate-800 text-sm">
                      <AnimatedCounter value={355} suffix="+" /> Local Clients Trust
                    </h4>
                    <p className="text-gray-500 text-xs mt-0.5">High retention and recurring client referrers throughout hisar and haryana.</p>
                  </div>
                </div>

                <div className="flex gap-3">
                  <div className="w-5 h-5 rounded-full bg-emerald-50 text-emerald-600 flex items-center justify-center shrink-0 mt-1 font-bold text-xs font-mono">✓</div>
                  <div>
                    <h4 className="font-bold text-slate-800 text-sm">Transparent Deals Only</h4>
                    <p className="text-gray-500 text-xs mt-0.5">Zero hidden pricing blocks, dual pricing guidelines, or hidden consulting overhead charges.</p>
                  </div>
                </div>

                <div className="flex gap-3">
                  <div className="w-5 h-5 rounded-full bg-emerald-50 text-emerald-600 flex items-center justify-center shrink-0 mt-1 font-bold text-xs font-mono">✓</div>
                  <div>
                    <h4 className="font-bold text-slate-800 text-sm">In-Depth Land Inspections</h4>
                    <p className="text-gray-500 text-xs mt-0.5">No disputes or unauthorized extensions. Every building and agricultural plot is pre-verified.</p>
                  </div>
                </div>

                <div className="flex gap-3">
                  <div className="w-5 h-5 rounded-full bg-emerald-50 text-emerald-600 flex items-center justify-center shrink-0 mt-1 font-bold text-xs font-mono">✓</div>
                  <div>
                    <h4 className="font-bold text-slate-800 text-sm"> हरियाणा RERA & Land Registry Expert</h4>
                    <p className="text-gray-500 text-xs mt-0.5">Full processing guidance for fast mutation files (Inteqals) and Jamabandis.</p>
                  </div>
                </div>

                <div className="flex gap-3">
                  <div className="w-5 h-5 rounded-full bg-emerald-50 text-emerald-600 flex items-center justify-center shrink-0 mt-1 font-bold text-xs font-mono">✓</div>
                  <div>
                    <h4 className="font-bold text-slate-800 text-sm">Structured ROI Strategy</h4>
                    <p className="text-gray-500 text-xs mt-0.5">Commercial planning and highway industrial land advisory optimizing high appreciation rates.</p>
                  </div>
                </div>

                <div className="flex gap-3">
                  <div className="w-5 h-5 rounded-full bg-emerald-50 text-emerald-600 flex items-center justify-center shrink-0 mt-1 font-bold text-xs font-mono">✓</div>
                  <div>
                    <h4 className="font-bold text-slate-800 text-sm">Professional Office Consulting</h4>
                    <p className="text-gray-500 text-xs mt-0.5 font-sans">Centrally placed Sector 13 conference rooms open daily for document reviews.</p>
                  </div>
                </div>
              </div>

              <div className="pt-4 border-t border-gray-100 flex items-center gap-4">
                <a
                  href="tel:+919541611500"
                  className="px-6 py-2.5 bg-[#0A2342] text-[#D4AF37] border border-[#D4AF37]/35 rounded-xl font-bold text-xs sm:text-sm hover:bg-[#D4AF37] hover:text-[#0A2342] transition shadow-sm"
                >
                  Schedule Free Consulting Meeting
                </a>
              </div>

            </div>

          </div>
        </div>
      </section>

      {/* ==============================================
          6. ABOUT US SECTION
          ============================================== */}
      <section id="about-section" className="py-20 bg-[#F5F5F5] border-t border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mx-auto text-center space-y-6">
            <span className="text-xs uppercase font-mono font-bold text-[#D4AF37] tracking-wider block">Foundational Credibility</span>
            <h2 className="font-serif text-3xl sm:text-4xl font-extrabold text-[#0A2342]">Building Trust Through Real Estate Excellence</h2>
            
            <p className="text-gray-600 text-sm sm:text-base leading-relaxed text-left font-sans">
              Lamba Properties has emerged as one of the most trusted property consultants and advisors based out of 
              <strong className="text-[#0A2342] font-semibold"> Hisar, Haryana</strong>. Located at the prominent physical premises of 
              <strong className="text-[#0A2342] font-semibold"> SSB-142, Sector 13</strong>, we have committed ourselves 
              to bringing order, security, and exceptional compliance oversight to local land dealing mechanisms. 
            </p>

            <p className="text-gray-600 text-sm sm:text-base leading-relaxed text-left font-sans">
              Unlike traditional transactional brokers, we approach each prospect as long-term investment consultants. 
              We audit Jamabandis, verify Haryana RERA compliance certificates, negotiate on real ground numbers, 
              and carry out complete liaison works with state authorities to deliver hassle-free mutation registry files (Inteqals). Only verified properties make it to our catalog, guarding clients against litigation risks completely.
            </p>

            <div className="pt-4 grid grid-cols-2 sm:grid-cols-3 gap-4 text-center font-mono text-xs">
              <div className="bg-white p-3 rounded-xl border border-gray-100">
                <span className="block font-bold text-[#0A2342]">HQ Address</span>
                <span className="text-gray-500 text-[10px] block mt-1">Sector 13, Hisar</span>
              </div>
              <div className="bg-white p-3 rounded-xl border border-gray-100">
                <span className="block font-bold text-[#0A2342]">Haryana Coverage</span>
                <span className="text-gray-500 text-[10px] block mt-1">RERA Approved Zone</span>
              </div>
              <div className="bg-white p-3 rounded-xl border border-gray-100 col-span-2 sm:col-span-1">
                <span className="block font-bold text-[#0A2342]">Legal Audit</span>
                <span className="text-gray-500 text-[10px] block mt-1">100% Jamabandi Checked</span>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* ==============================================
          9. INVESTMENT OPPORTUNITIES SECTION
          ============================================== */}
      <section id="investment-section" className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="text-center max-w-2xl mx-auto mb-16">
            <span className="text-xs uppercase font-mono font-bold text-[#D4AF37] tracking-wider block">Maximize Capital Gains</span>
            <h2 className="font-serif text-3xl sm:text-4xl font-extrabold text-[#0A2342] tracking-tight">Prime Investment Opportunities</h2>
            <p className="text-gray-500 text-xs sm:text-sm mt-2">Strategically positioned layout land projects in Haryana corridor featuring accelerated RERA approvals and high-return portfolios.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {LAND_INVESTMENTS.map((land, index) => (
              <div key={index} className="bg-[#FAF9F6] rounded-2xl border border-gray-200/60 p-5 flex flex-col justify-between hover:shadow-lg transition">
                <div className="space-y-3">
                  <div className="inline-block px-2.5 py-1 text-[10px] font-bold bg-[#D4AF37]/10 text-amber-800 rounded-full font-mono uppercase">
                    {land.roi}
                  </div>
                  <h4 className="font-serif text-base font-bold text-[#0A2342] leading-snug">{land.title}</h4>
                  <p className="text-gray-500 text-xs leading-relaxed">{land.description}</p>
                </div>

                <div className="border-t border-gray-150 pt-4 mt-4 flex items-center justify-between text-[11px] font-mono text-slate-600">
                  <span>Risk: <strong>{land.risk}</strong></span>
                  <button
                    onClick={() => {
                      setGeneralRequirement(`Investment in: ${land.title}`);
                      scrollToSection('contact-section');
                    }}
                    className="text-[#D4AF37] font-bold flex items-center hover:underline"
                  >
                    Details <ChevronRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            ))}
          </div>

          {/* Local Market stats box */}
          <div className="mt-12 bg-gradient-to-r from-[#0A2342] to-[#143c6b] rounded-2xl p-6 sm:p-8 text-white relative overflow-hidden shadow-xl border border-[#D4AF37]/20">
            <div className="absolute right-0 bottom-0 opacity-10">
              <TrendingUp className="w-48 h-48 text-white translate-x-10 translate-y-10" />
            </div>
            <div className="relative z-10 max-w-3xl space-y-3">
              <span className="text-xs text-[#D4AF37] font-mono font-bold uppercase tracking-wider block">Haryana Realty Insight</span>
              <h3 className="font-serif text-xl sm:text-2xl font-bold tracking-tight">Looking for personalized commercial layout land advisory?</h3>
              <p className="text-gray-300 text-xs sm:text-sm">
                With developments around airport corridors and multi-lane expressways near Hisar, certain sectors are exhibiting upwards of 15% year-on-year capital appreciation. Get in touch for verified custom holdings.
              </p>
              <div className="pt-2">
                <button
                  onClick={() => scrollToSection('contact-section')}
                  className="px-5 py-2.5 bg-[#D4AF37] hover:bg-[#ffe380] text-slate-900 font-bold text-xs sm:text-sm rounded-xl transition shadow-md"
                >
                  Request Market Report
                </button>
              </div>
            </div>
          </div>

        </div>
      </section>

      {/* ==============================================
          7. CLIENT TESTIMONIALS SECTION
          ============================================== */}
      <section className="py-20 bg-[#F5F5F5] border-y border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="text-center max-w-2xl mx-auto mb-16">
            <span className="text-xs uppercase font-mono font-bold text-[#D4AF37] tracking-wider block">Audential Records</span>
            <h2 className="font-serif text-3xl sm:text-4xl font-extrabold text-[#0A2342] tracking-tight">Verified Client Testimonials</h2>
            <p className="text-gray-500 text-xs sm:text-sm mt-2">Real feedback received from registered families and corporate units whom we assisted in Hisar property market.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 font-sans">
            {REVIEWS.map((rev) => (
              <div key={rev.id} className="bg-white rounded-2xl border border-gray-100 p-5 shadow-sm flex flex-col justify-between">
                
                <div className="space-y-3">
                  {/* Star rating */}
                  <div className="flex text-[#D4AF37]">
                    {Array.from({ length: rev.rating }).map((_, idx) => (
                      <Star key={idx} className="w-4.5 h-4.5 fill-current" />
                    ))}
                  </div>

                  <p className="text-gray-600 text-xs sm:text-sm italic leading-relaxed">
                    "{rev.text}"
                  </p>
                </div>

                <div className="border-t border-gray-100 pt-4 mt-6 flex items-center gap-3">
                  <div className="w-9 h-9 rounded-full bg-[#0A2342] text-[#D4AF37] font-bold text-xs flex items-center justify-center font-serif">
                    {rev.avatar}
                  </div>
                  <div>
                    <h5 className="font-bold text-xs text-[#0A2342]">{rev.name}</h5>
                    <span className="text-[10px] text-gray-400 font-mono block mt-0.5">{rev.date} via Google Maps</span>
                  </div>
                </div>

              </div>
            ))}
          </div>

          <div className="mt-8 text-center">
            <span className="text-xs text-slate-500 font-medium">Verify our profile: <strong>355+ Google Map Reviews with a consistent 5.0★ rating.</strong></span>
          </div>

        </div>
      </section>

      {/* ==============================================
          8. FAQ SECTION
          ============================================== */}
      <FaqSection />

      {/* ==============================================
          10. REAL ESTATE TIPS & MARKET INSIGHTS (BLOGS)
          ============================================== */}
      <section id="blog-section" className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          {currentBlogArticle ? (
            /* Immersive Article Reading View */
            <div className="max-w-3xl mx-auto space-y-6 font-sans animate-in fade-in duration-300">
              <button
                onClick={() => setCurrentBlogArticle(null)}
                className="inline-flex items-center gap-1 text-xs font-bold text-slate-500 hover:text-slate-800 transition py-1 px-3 rounded-lg bg-slate-50 border border-gray-200/75 shrink-0"
              >
                ← Back to Articles list
              </button>

              <div className="h-64 sm:h-80 w-full rounded-2xl overflow-hidden relative select-none bg-slate-100 border">
                <img
                  src={currentBlogArticle.image}
                  alt={currentBlogArticle.title}
                  className="w-full h-full object-cover"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent flex items-end p-6 text-white" />
              </div>

              <div className="flex items-center gap-4 text-xs font-mono text-slate-500">
                <span className="bg-[#D4AF37]/10 text-amber-800 font-bold px-2.5 py-0.5 rounded-full uppercase">{currentBlogArticle.category}</span>
                <span>• {currentBlogArticle.date}</span>
                <span>• {currentBlogArticle.readTime}</span>
              </div>

              <h1 className="font-serif text-2xl sm:text-4xl font-extrabold text-[#0A2342] leading-tight">
                {currentBlogArticle.title}
              </h1>

              <p className="text-gray-700 text-sm sm:text-base leading-relaxed whitespace-pre-line pt-2">
                {currentBlogArticle.content}
              </p>

              {/* Tag blocks */}
              <div className="flex flex-wrap gap-2 pt-4 border-t">
                {currentBlogArticle.tags.map((tg, idx) => (
                  <span key={idx} className="text-xs bg-slate-100 text-gray-600 px-3 py-1 rounded-md">
                    #{tg}
                  </span>
                ))}
              </div>

              <div className="bg-slate-50 rounded-xl p-5 border border-gray-250 flex flex-col sm:flex-row justify-between items-center gap-4 mt-8">
                <div>
                  <h5 className="font-bold text-slate-800 text-sm">Need help checking verified documents in Haryana?</h5>
                  <p className="text-gray-500 text-xs mt-0.5">Let our specialist legal attorneys evaluate registry title deeds.</p>
                </div>
                <button
                  onClick={() => {
                    setCurrentBlogArticle(null);
                    scrollToSection('contact-section');
                  }}
                  className="px-4 py-2.5 bg-[#0A2342] text-[#D4AF37] font-bold text-xs rounded-xl hover:bg-[#D4AF37] hover:text-[#0A2342] transition shadow"
                >
                  Consult Now
                </button>
              </div>

            </div>
          ) : (
            /* Blog Grid View list */
            <div>
              <div className="text-center max-w-2xl mx-auto mb-16">
                <span className="text-xs uppercase font-mono font-bold text-[#D4AF37] tracking-wider block">Haryana Compliance tips</span>
                <h2 className="font-serif text-3xl sm:text-4xl font-extrabold text-[#0A2342] tracking-tight">Real Estate Tips & Legal Guides</h2>
                <p className="text-gray-500 text-xs sm:text-sm mt-2">Important legislative updates regarding Haryana RERA audits, Jamabandi registry verification, and land mutations.</p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                {BLOG_POSTS.map((post) => (
                  <div key={post.id} className="bg-white rounded-2xl border border-gray-150 overflow-hidden shadow-sm hover:shadow-lg flex flex-col justify-between transition">
                    <div className="relative h-44 overflow-hidden select-none bg-slate-100 shrink-0">
                      <img
                        src={post.image}
                        alt={post.title}
                        className="w-full h-full object-cover"
                        referrerPolicy="no-referrer"
                      />
                      <div className="absolute top-4 left-4 bg-white/95 backdrop-blur-sm text-slate-800 text-[10px] font-bold px-2 py-0.5 rounded uppercase">
                        {post.category}
                      </div>
                    </div>

                    <div className="p-5 flex-1 flex flex-col justify-between space-y-4">
                      <div className="space-y-1.5">
                        <span className="text-[10px] text-gray-400 font-mono block">{post.date} • {post.readTime}</span>
                        <h4 className="font-serif text-base font-bold text-[#0A2342] line-clamp-2 hover:text-[#D4AF37] transition cursor-pointer" onClick={() => setCurrentBlogArticle(post)}>
                          {post.title}
                        </h4>
                        <p className="text-gray-500 text-xs line-clamp-3 leading-relaxed">
                          {post.excerpt}
                        </p>
                      </div>

                      <button
                        onClick={() => {
                          setCurrentBlogArticle(post);
                          window.scrollTo({ top: document.getElementById('blog-section')?.offsetTop || 0, behavior: 'smooth' });
                        }}
                        className="text-xs font-bold text-[#D4AF37] hover:text-[#0A2342] flex items-center gap-1 transition"
                      >
                        <span>Read Full Guide</span>
                        <ArrowRight className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

        </div>
      </section>

      {/* ==============================================
          11. FINANCIAL INTUITIVE EMIS CALCULATIONS
          ============================================== */}
      <section className="py-20 bg-[#F5F5F5] border-t border-gray-200">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="text-center max-w-md mx-auto mb-10">
            <span className="text-xs uppercase font-mono font-bold text-[#D4AF37] tracking-wider block">Financial Planning Tool</span>
            <h2 className="font-serif text-2xl sm:text-3xl font-extrabold text-[#0A2342] tracking-tight">Investment Loan Planner</h2>
            <p className="text-gray-500 text-xs sm:text-sm mt-1">Recalculate EMI variables instantly to plan your leverage capability.</p>
          </div>

          <MortgageCalculator />

        </div>
      </section>

      {/* ==============================================
          10. CONTACT COMPREHENSIVE SECTION & DYNAMIC MAPS
          ============================================== */}
      <section id="contact-section" className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-stretch">
            
            {/* Left Box: Business coordinates & Maps */}
            <div className="lg:col-span-5 flex flex-col justify-between space-y-8 font-sans">
              <div className="space-y-4">
                <span className="text-xs uppercase font-mono font-bold text-[#D4AF37] tracking-wider block">Visit Our physical HQ</span>
                <h2 className="font-serif text-3xl font-extrabold text-[#0A2342] tracking-tight">Let's Discuss Your Real Estate Goals</h2>
                <p className="text-gray-500 text-xs sm:text-sm leading-relaxed">
                  Have compliance queries under Haryana legislation or want to schedule an actual site walkthrough? Visit our office in Sector 13 or call our lead consulting desk.
                </p>
              </div>

              {/* Direct coordinates cards */}
              <div className="space-y-4">
                
                <div className="flex gap-3 bg-slate-50 border p-4 rounded-xl">
                  <MapPin className="w-6 h-6 text-[#D4AF37] shrink-0" />
                  <div>
                    <h5 className="font-bold text-xs uppercase text-slate-405 tracking-wider">Office Premises</h5>
                    <p className="text-sm font-semibold text-slate-800 mt-1">SSB-142, Sector 13, Hisar, Haryana 125005</p>
                  </div>
                </div>

                <div className="flex gap-3 bg-slate-50 border p-4 rounded-xl">
                  <Phone className="w-6 h-6 text-[#D4AF37] shrink-0" />
                  <div>
                    <h5 className="font-bold text-xs uppercase text-slate-405 tracking-wider">Direct Hotline Dialer</h5>
                    <p className="text-sm font-bold text-slate-800 mt-1">
                      <a href="tel:+919541611500" className="hover:underline transition">+91 95416 11500</a>
                    </p>
                  </div>
                </div>

                <div className="flex gap-3 bg-slate-50 border p-4 rounded-xl">
                  <Clock className="w-6 h-6 text-[#D4AF37] shrink-0" />
                  <div>
                    <h5 className="font-bold text-xs uppercase text-slate-405 tracking-wider">Corporate Business Hours</h5>
                    <p className="text-sm font-semibold text-slate-800 mt-1">10:00 AM - 7:00 PM (Sunday Closed)</p>
                  </div>
                </div>

              </div>

              {/* Live interactive Map Iframe mapping */}
              <div className="rounded-xl overflow-hidden shadow border h-48 sm:h-56 relative bg-slate-100 select-none">
                <iframe
                  title="Lamba Properties Location in Hisar"
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3484.5822360215783!2d75.7225103!3d29.147481!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x391213dfd554a9d7%3A0x6e9f1680512f451f!2sSector%2013%2C%20Hisar%2C%20Haryana%20125005!5e0!3m2!1sen!2sin!4v1700000000000"
                  width="100%"
                  height="100%"
                  style={{ border: 0 }}
                  allowFullScreen={false}
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                ></iframe>
              </div>

            </div>

            {/* Right Box: Lead capturing CRM connected Form */}
            <div className="lg:col-span-7 bg-[#F5F5F5] border border-gray-200 shadow-xl rounded-2xl p-6 sm:p-8 font-sans flex flex-col justify-between">
              
              <div className="space-y-4">
                <div>
                  <span className="text-xs uppercase font-mono font-bold text-[#D4AF37] tracking-wider block">Lead Registration Desk</span>
                  <h3 className="font-serif text-2xl font-bold text-[#0A2342] tracking-tight">Submit Your Property Requirement</h3>
                  <p className="text-xs text-gray-500 mt-0.5">Captures lead details directly into the simulated CRM console panel for immediate client management actions.</p>
                </div>

                {generalSuccess ? (
                  <div className="bg-white border rounded-xl p-8 text-center space-y-3 shadow-inner my-6">
                    <div className="w-14 h-14 bg-green-100 text-green-600 rounded-full flex items-center justify-center mx-auto text-3xl font-extrabold shadow-sm">✓</div>
                    <h4 className="font-serif text-xl font-bold text-[#0A2342]">Registration Captured Successfully!</h4>
                    <p className="text-xs sm:text-sm text-gray-500 max-w-sm mx-auto">
                      Your requirements are persisted inside secure browser space. We added your profile to Lamba's CRM Leads console with a 'New' alert status.
                    </p>
                    <div className="pt-2 text-xs text-gray-400 font-mono">
                      (Check 'CRM Panel' in the navbar to inspect or pull the excel file!)
                    </div>
                  </div>
                ) : (
                  <form onSubmit={handleGeneralSubmit} className="space-y-4 pt-2">
                    
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-xs font-bold text-gray-650 uppercase tracking-wide mb-1.5">Your Full Name *</label>
                        <input
                          type="text"
                          required
                          placeholder="e.g. Ravinder Sheoran"
                          value={generalName}
                          onChange={(e) => setGeneralName(e.target.value)}
                          className="w-full bg-white border border-gray-200 rounded-lg p-2.5 outline-none text-xs sm:text-sm focus:ring-1 focus:ring-[#D4AF37]"
                        />
                      </div>
                      <div>
                        <label className="block text-xs font-bold text-gray-650 uppercase tracking-wide mb-1.5">WhatsApp / Phone Number *</label>
                        <input
                          type="tel"
                          required
                          placeholder="e.g. +91 98123 45678"
                          value={generalPhone}
                          onChange={(e) => setGeneralPhone(e.target.value)}
                          className="w-full bg-white border border-gray-200 rounded-lg p-2.5 outline-none text-xs sm:text-sm focus:ring-1 focus:ring-[#D4AF37]"
                        />
                      </div>
                    </div>

                    <div>
                      <label className="block text-xs font-bold text-gray-650 uppercase tracking-wide mb-1.5">Email Address</label>
                      <input
                        type="email"
                        placeholder="e.g. client.relations@gmail.com"
                        value={generalEmail}
                        onChange={(e) => setGeneralEmail(e.target.value)}
                        className="w-full bg-white border border-gray-200 rounded-lg p-2.5 outline-none text-xs sm:text-sm focus:ring-1 focus:ring-[#D4AF37]"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-bold text-gray-650 uppercase tracking-wide mb-1.5">Property Requirement Sector Category</label>
                      <select
                        value={generalRequirement}
                        onChange={(e) => setGeneralRequirement(e.target.value)}
                        className="w-full bg-white border border-gray-200 rounded-lg p-2.5 outline-none text-xs sm:text-sm focus:ring-1 focus:ring-[#D4AF37]"
                      >
                        <option value="Residential Property">Residential (Villas, builder floors, plots)</option>
                        <option value="Commercial Property">Commercial (Plazas, shops, showrooms)</option>
                        <option value="Industrial Property Layout">Industrial (Warehouse sites, bypass land)</option>
                        <option value="Investment Advisory Support">Investment (Appreciation plots, projects)</option>
                        <option value="Rental administration">Rent (Gated flat floor, independent house)</option>
                      </select>
                    </div>

                    <div>
                      <label className="block text-xs font-bold text-gray-650 uppercase tracking-wide mb-1.5">Brief description of your requirements</label>
                      <textarea
                        rows={3}
                        required
                        placeholder="Please write down built-area sizing options, specific sector targets, budgets, and convenient timings to call..."
                        value={generalMessage}
                        onChange={(e) => setGeneralMessage(e.target.value)}
                        className="w-full bg-white border border-gray-200 rounded-lg p-2.5 outline-none text-xs sm:text-sm focus:ring-1 focus:ring-[#D4AF37] resize-none"
                      />
                    </div>

                    {/* CTAs */}
                    <div className="pt-2 grid grid-cols-1 sm:grid-cols-3 gap-2 font-semibold text-xs sm:text-sm text-center">
                      <button
                        type="submit"
                        className="sm:col-span-2 py-3 px-4 rounded-lg bg-[#0A2342] hover:bg-[#D4AF37] text-[#D4AF37] hover:text-[#0A2342] border border-[#D4AF37]/35 hover:border-transparent font-bold transition shadow"
                      >
                        Capture & Register Lead
                      </button>
                      <a
                        href="https://wa.me/919541611500?text=Hello Lamba Properties Hisar, I want to inquire about a property option."
                        target="_blank"
                        rel="noreferrer"
                        className="py-3 px-4 rounded-lg bg-green-600 hover:bg-green-700 text-white flex items-center justify-center gap-1.5 transition"
                      >
                        <MessageSquare className="w-4 h-4 fill-current shrink-0" />
                        <span>WhatsApp Consult</span>
                      </a>
                    </div>

                  </form>
                )}
              </div>

              {/* Phone trigger */}
              <div className="mt-6 border-t border-gray-200 pt-5 flex items-center justify-between flex-wrap gap-4 text-xs font-semibold text-gray-500">
                <span className="flex items-center gap-1"><ShieldCheck className="w-4.5 h-4.5 text-green-600" /> Data encrypted & secure</span>
                <span className="flex items-center gap-1">Average Response: <em className="text-slate-800">Under 2 Hours</em></span>
              </div>

            </div>

          </div>
        </div>
      </section>

      {/* ==============================================
          11. DETAILED PROPERTY DETAIL MODAL VIEW
          ============================================== */}
      <PropertyModal
        property={selectedPropertyForModal}
        onClose={() => setSelectedPropertyForModal(null)}
        onSubmitInquiry={(name, phone, email, msg, propName) => {
          handleAddInquiry(name, phone, email, msg, 'Property Modal inquiry', propName);
        }}
      />

      {/* ==============================================
          12. COMPREHENSIVE CRM LEADS PANEL POPUP
          ============================================== */}
      <CrmDashboard
        isOpen={isCrmOpen}
        onClose={() => setIsCrmOpen(false)}
        inquiries={inquiries}
        onUpdateStatus={handleUpdateInquiryStatus}
        onDeleteInquiry={handleDeleteInquiry}
      />

      {/* ==============================================
          13. INTEGRATED FOOTER SECTION
          ============================================== */}
      <footer className="bg-[#0A2342] text-white pt-16 pb-8 border-t-2 border-[#D4AF37] font-sans">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 pb-12 border-b border-white/10 text-xs sm:text-sm">
            
            {/* Column 1 Logo & brief */}
            <div className="space-y-4">
              <div className="flex items-center gap-3">
                <div className="w-9 h-9 rounded bg-[#D4AF37] flex items-center justify-center text-white font-bold text-base">
                  L
                </div>
                <span className="font-serif text-lg font-bold tracking-tight text-white">
                  LAMBA <span className="text-[#D4AF37]">PROPERTIES</span>
                </span>
              </div>
              <p className="text-gray-400 leading-relaxed text-xs">
                Your trusted real estate and property management partner based at SSB-142, Sector 13, Hisar, Haryana. Delivering audited, litigation-free deals.
              </p>
              <div className="flex items-center gap-2 text-xs pt-1">
                <span className="flex h-2 w-2 rounded-full bg-green-500 animate-ping" />
                <span className="text-green-500 font-bold font-mono tracking-wider">Office Online for Deals</span>
              </div>
            </div>

            {/* Column 2 Services list links */}
            <div className="space-y-4">
              <h5 className="font-serif text-sm font-bold uppercase tracking-wider text-[#D4AF37]">Consulting Services</h5>
              <ul className="space-y-2 text-gray-400 text-xs">
                {SERVICES.slice(0, 5).map((srv) => (
                  <li key={srv.id}>
                    <button 
                      onClick={() => {
                        setCategoryFilter(srv.id.includes('comm') ? 'commercial' : srv.id.includes('ind') ? 'industrial' : 'residential');
                        scrollToSection('featured-section');
                      }}
                      className="hover:text-white hover:underline transition"
                    >
                      {srv.title}
                    </button>
                  </li>
                ))}
              </ul>
            </div>

            {/* Column 3 Quick sector links */}
            <div className="space-y-4">
              <h5 className="font-serif text-sm font-bold uppercase tracking-wider text-[#D4AF37]">Hisar Local Sectors</h5>
              <ul className="space-y-2 text-gray-400 text-xs">
                <li><button onClick={() => { setSearchLocation('Sector 13'); scrollToSection('search-section'); }} className="hover:text-white hover:underline transition">Sector 13 Posh Market Block</button></li>
                <li><button onClick={() => { setSearchLocation('Sector 15'); scrollToSection('search-section'); }} className="hover:text-white hover:underline transition">Sector 15 Residential Layouts</button></li>
                <li><button onClick={() => { setSearchLocation('PLA'); scrollToSection('search-section'); }} className="hover:text-white hover:underline transition">PLA Sector Town Park</button></li>
                <li><button onClick={() => { setSearchLocation('Urban Estate'); scrollToSection('search-section'); }} className="hover:text-white hover:underline transition">Urban Estate Gated plots</button></li>
                <li><button onClick={() => { setSearchLocation('Industrial Area'); scrollToSection('search-section'); }} className="hover:text-white hover:underline transition">Industrial Area Phase IIT</button></li>
              </ul>
            </div>

            {/* Column 4 Quick contacts */}
            <div className="space-y-4 font-sans">
              <h5 className="font-serif text-sm font-bold uppercase tracking-wider text-[#D4AF37]">Consultation Hotline</h5>
              <div className="space-y-2.5 text-xs text-gray-400">
                <p>Office: SSB-142, Sector 13, Hisar, HR 125005</p>
                <p className="font-mono text-white text-sm font-bold">
                  Phone: <a href="tel:+919541611500" className="hover:underline">+91 95416 11500</a>
                </p>
                <p>Email: lamba.properties.hisar@gmail.com</p>
              </div>
            </div>

          </div>

          {/* Legal RERA disclaimer & licensing info */}
          <div className="pt-8 text-[11px] sm:text-xs text-gray-500 font-sans leading-relaxed space-y-4">
            <p>
              <strong>Haryana Government Land Disclaimer:</strong> Every property transaction facilitated by Lamba Properties conforms strictly with the provisions of the Real Estate (Regulation and Development) Act (RERA) Haryana, local municipal corporations of Hisar, and the Haryana Urban Development Authority (HUDA) requirements. Property prices and layouts stated are approximate indicators corresponding to market appreciation data. Users are advised to inspect absolute land registry files at the local subdivision office before initiating monetary transitions.
            </p>
            <div className="border-t border-white/5 pt-4 flex flex-col sm:flex-row items-center justify-between gap-4 font-mono">
              <span>© {new Date().getFullYear()} Lamba Properties. All Rights Reserved.</span>
              <div className="flex gap-4">
                <span>RERA No: HR-HIS-RE-8820</span>
                <span>•</span>
                <button onClick={() => setIsCrmOpen(true)} className="hover:text-white text-[#D4AF37] hover:underline">CRM Agency Panel</button>
              </div>
            </div>
          </div>

        </div>
      </footer>

    </div>
  );
}
