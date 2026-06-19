import React, { useState } from 'react';
import { Property } from '../types';
import { X, Check, Landmark, MessageSquare, Phone, CalendarRange, Share2 } from 'lucide-react';

interface PropertyModalProps {
  property: Property | null;
  onClose: () => void;
  onSubmitInquiry: (name: string, phone: string, email: string, msg: string, propertyName: string) => void;
}

export default function PropertyModal({ property, onClose, onSubmitInquiry }: PropertyModalProps) {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [msg, setMsg] = useState('I am highly interested in this property. Please share further documents and schedule an inspection visit.');
  const [submitted, setSubmitted] = useState(false);

  if (!property) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || !phone) {
      alert('Please fill out Name and Phone number.');
      return;
    }
    onSubmitInquiry(name, phone, email, msg, property.title);
    setSubmitted(true);
    setName('');
    setPhone('');
    setEmail('');
    setTimeout(() => {
      setSubmitted(false);
      onClose();
    }, 2500);
  };

  const handleShare = () => {
    const text = `Check out this verified property at Lamba Properties Hisar: ${property.title} in ${property.location} priced at ${property.formattedPrice}`;
    if (navigator.share) {
      navigator.share({
        title: property.title,
        text: text,
        url: window.location.href,
      }).catch(console.error);
    } else {
      navigator.clipboard.writeText(text);
      alert('Property details copied to clipboard!');
    }
  };

  const whatsappLink = `https://wa.me/919541611500?text=${encodeURIComponent(
    `Hello Lamba Properties, I am highly interested in the verified property listing: "${property.title}" located at "${property.location}". Please send structural blueprints and site photos.`
  )}`;

  return (
    <div className="fixed inset-0 z-50 bg-black/75 backdrop-blur-sm flex items-center justify-center p-4 overflow-y-auto">
      <div className="bg-white rounded-sm shadow-2xl border border-gray-200 max-w-4xl w-full max-h-[92vh] overflow-hidden flex flex-col sm:flex-row font-sans animate-in zoom-in-95 duration-200">
        
        {/* Left Side: Photo & Information */}
        <div className="sm:w-1/2 bg-slate-900 relative flex flex-col justify-between overflow-hidden">
          <img
            src={property.image}
            alt={property.title}
            className="w-full h-48 sm:h-full object-cover select-none"
            referrerPolicy="no-referrer"
          />
          <div className="absolute top-4 left-4 bg-[#0A2342] text-[#D4AF37] px-3 py-1 text-xs font-mono font-bold uppercase rounded-sm shadow-md border border-[#D4AF37]/30">
            {property.tag || 'Lamba Listing'}
          </div>

          <button
            onClick={onClose}
            className="sm:hidden absolute top-4 right-4 bg-black/60 hover:bg-black/80 text-white p-1.5 rounded-sm transition"
          >
            <X className="w-5 h-5" />
          </button>

          {/* Premium Gradient Overlay on Desktop */}
          <div className="hidden sm:block absolute inset-x-0 bottom-0 bg-gradient-to-t from-black via-black/40 to-transparent p-6 text-white">
            <span className="text-xs text-[#D4AF37] font-mono font-bold uppercase tracking-widest">{property.type}</span>
            <h4 className="font-serif text-xl font-bold tracking-tight mt-1">{property.title}</h4>
            <div className="flex gap-4 text-xs text-gray-300 font-mono mt-2">
              <span>{property.area} Sq. Area</span>
              {property.bedrooms && <span>• {property.bedrooms} Bed & Bath</span>}
            </div>
          </div>
        </div>

        {/* Right Side: Specifications and Lead Capture Form */}
        <div className="sm:w-1/2 p-6 sm:p-8 overflow-y-auto max-h-[60vh] sm:max-h-full space-y-6">
          <div className="hidden sm:flex items-center justify-between border-b pb-4">
            <span className="text-[10px] uppercase font-bold text-[#D4AF37] bg-[#0A2342] px-3 py-1 rounded-sm">{property.location}</span>
            <div className="flex items-center gap-2">
              <button
                onClick={handleShare}
                className="p-2 rounded-sm hover:bg-slate-100 text-gray-500 hover:text-slate-800 transition"
                title="Share Property Details"
              >
                <Share2 className="w-4 h-4" />
              </button>
              <button
                onClick={onClose}
                className="p-2 rounded-sm hover:bg-slate-100 text-gray-500 hover:text-slate-800 transition"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
          </div>

          {/* Mobile Information Block */}
          <div className="sm:hidden space-y-2 border-b pb-4">
            <span className="text-[10px] uppercase font-bold text-[#D4AF37] bg-[#0A2342] px-2.5 py-1 rounded-sm">{property.location}</span>
            <h4 className="font-serif text-lg font-bold text-[#0A2342]">{property.title}</h4>
            <div className="text-xl font-bold text-slate-800">{property.formattedPrice}</div>
          </div>

          {/* Pricing Sizing on Desktop */}
          <div className="hidden sm:flex items-baseline justify-between">
            <span className="text-2xl font-extrabold text-[#0A2342] font-mono">{property.formattedPrice}</span>
            <span className="text-xs text-green-700 bg-green-50 border border-green-200 px-2.5 py-1 rounded-sm font-bold">✓ Verified RERA Record</span>
          </div>

          {/* Descriptive Content */}
          <div className="space-y-2">
            <span className="text-xs font-semibold text-gray-400 uppercase tracking-wider block">Property Overview</span>
            <p className="text-gray-600 text-sm leading-relaxed">{property.description}</p>
          </div>

          {/* Features Checklist */}
          <div>
            <span className="text-xs font-semibold text-gray-400 uppercase tracking-wider block mb-2">Key Highlights</span>
            <div className="grid grid-cols-2 gap-2 text-xs text-slate-700">
              {property.features.map((feat, i) => (
                <div key={i} className="flex items-center gap-1.5 font-medium bg-slate-50 border border-slate-150 px-3 py-2 rounded-sm">
                  <Check className="w-3.5 h-3.5 text-green-600 shrink-0" />
                  <span className="truncate">{feat}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Inquiry form */}
          <div className="bg-[#FAF9F6] rounded-sm border border-gray-200 p-4 sm:p-5">
            {submitted ? (
              <div className="text-center py-6 space-y-2">
                <div className="w-12 h-12 bg-green-100 text-green-600 rounded-full flex items-center justify-center mx-auto text-xl font-bold">✓</div>
                <h5 className="font-bold text-[#0A2342] text-sm font-serif">Inquiry Captured!</h5>
                <p className="text-xs text-gray-500">The Lamba Properties team will call you at +91 95416-11500 shortly.</p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-3.5">
                <span className="text-xs font-bold text-slate-850 flex items-center gap-1 uppercase tracking-wider">
                  <CalendarRange className="w-4 h-4 text-[#D4AF37]" /> Get Instant Property Proposal
                </span>
                
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <input
                    type="text"
                    required
                    placeholder="Your Name *"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    className="w-full bg-white border border-gray-200 text-xs sm:text-sm rounded-sm p-2.5 outline-none focus:ring-1 focus:ring-[#D4AF37] focus:border-[#D4AF37]"
                  />
                  <input
                    type="tel"
                    required
                    placeholder="Phone Number (WhatsApp)*"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    className="w-full bg-white border border-gray-200 text-xs sm:text-sm rounded-sm p-2.5 outline-none focus:ring-1 focus:ring-[#D4AF37] focus:border-[#D4AF37]"
                  />
                </div>

                <input
                  type="email"
                  placeholder="Email Address"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full bg-white border border-gray-200 text-xs sm:text-sm rounded-sm p-2.5 outline-none focus:ring-1 focus:ring-[#D4AF37] focus:border-[#D4AF37]"
                />

                <textarea
                  rows={2}
                  placeholder="Additional message requirements..."
                  value={msg}
                  onChange={(e) => setMsg(e.target.value)}
                  className="w-full bg-white border border-gray-200 text-xs sm:text-sm rounded-sm p-2.5 outline-none focus:ring-1 focus:ring-[#D4AF37] focus:border-[#D4AF37] resize-none"
                />

                <div className="grid grid-cols-1 xs:grid-cols-2 gap-2 pt-1 font-bold text-xs uppercase tracking-wider text-center">
                  <button
                    type="submit"
                    className="w-full py-2.5 px-4 rounded-sm bg-[#0A2342] hover:bg-[#D4AF37] text-[#D4AF37] hover:text-[#0A2342] border border-[#D4AF37]/30 hover:border-transparent font-bold transition duration-300 shadow-sm"
                  >
                    Send Inquiry Record
                  </button>
                  <a
                    href={whatsappLink}
                    target="_blank"
                    rel="noreferrer"
                    className="w-full py-2.5 px-4 rounded-sm bg-green-600 hover:bg-green-700 text-white flex items-center justify-center gap-1.5 transition shadow-sm"
                  >
                    <MessageSquare className="w-4 h-4 fill-current" />
                    <span>WhatsApp Direct</span>
                  </a>
                </div>
              </form>
            )}
          </div>

          <div className="pt-2 text-[10px] text-gray-400 font-mono text-center">
            Office: SSB-142, Sector 13, Hisar | Phone: +91 95416 11500
          </div>
        </div>

      </div>
    </div>
  );
}
