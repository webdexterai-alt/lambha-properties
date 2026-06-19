import React, { useState } from 'react';
import { Plus, Minus, HelpCircle } from 'lucide-react';

interface FaqItem {
  question: string;
  answer: string;
  category: 'Buying' | 'Legal' | 'Investing' | 'Renting';
}

const FAQ_DATA: FaqItem[] = [
  {
    category: 'Legal',
    question: 'How long does the land registry and mutation (Inteqal) process take in Hisar?',
    answer: 'Generally, once the sale deed (Registry) is executed at the Sub-Registrar\'s office in Hisar, Haryana, the mutation entry (Inteqal) is updated in the official state land records within 15 to 30 days. Our dedicated legal consulting team handles complete follow-ups and state liaison works to ensure secure, hassle-free transfer of ownership documents.'
  },
  {
    category: 'Legal',
    question: 'Do you verify the official Jamabandi records before listings go live?',
    answer: 'Yes, 100% of the property listings supported by Lamba Properties undergo a rigorous pre-market title deed audit. We check the latest Jamabandi records on the online Haryana Jamabandi portal to verify the seller\'s credentials, confirm current mortgage releases, and verify that there are no active family property disputes or litigation risks.'
  },
  {
    category: 'Investing',
    question: 'What are the typical commercial rental yields in Sector 13 and PLA Markets?',
    answer: 'Commercial buildings and showrooms in prime Hisar localities like Sector 13 and PLA (Parijat Laser Apartment Markets) currently generate rental yields of 4.5% to 6.5% annually. Showrooms positioned on high-footfall main sectors or highway-facing sectors can achieve even higher commercial returns. We provide comprehensive lease-verification, background check, and rental escalation advisory for optimal return on investment.'
  },
  {
    category: 'Buying',
    question: 'Is Haryana RERA registration mandatory for all layouts or colonies in Hisar?',
    answer: 'Under current Haryana legislation, any layout project with a land development area exceeding 500 square meters or involving more than 8 residential apartments must legally be registered with HRERA. Lamba Properties strictly advises on authorized, RERA-approved colony plans to protect our buyers from structural delay and legal penalties.'
  },
  {
    category: 'Buying',
    question: 'Can Lamba Properties assist in securing home loans from nationalized banks?',
    answer: 'Absolutely. We have established strategic partnerships with leading financial institutions in Hisar, including State Bank of India (SBI), HDFC Bank, and ICICI Bank. Our professional consulting desk assists in compiling the standard document dossiers, property valuation reports, and search reports required to fast-track your home loan approval.'
  }
];

export default function FaqSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const toggleIndex = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section id="faq-section" className="py-20 bg-white border-b border-gray-200">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-14">
          <span className="text-xs uppercase font-mono font-bold text-[#D4AF37] tracking-widest block mb-2">
            Clear Insights
          </span>
          <h2 className="font-serif text-3xl sm:text-4xl font-extrabold text-[#0A2342] tracking-tight">
            Frequently Asked Questions
          </h2>
          <p className="text-gray-500 text-xs sm:text-sm mt-3 font-sans">
            Have queries about properties, jamabandis, legal processes, or investments in Hisar? Find immediate verified answers below.
          </p>
        </div>

        {/* Accordion List */}
        <div className="space-y-4">
          {FAQ_DATA.map((item, index) => {
            const isOpen = openIndex === index;
            return (
              <div 
                key={index} 
                className={`border border-gray-200 rounded-sm transition-all duration-300 ${
                  isOpen ? 'border-[#D4AF37] bg-[#FAF9F6] shadow-sm' : 'bg-white hover:border-gray-300'
                }`}
              >
                {/* Header (Trigger) */}
                <button
                  onClick={() => toggleIndex(index)}
                  className="w-full flex items-center justify-between p-5 text-left transition duration-200 focus:outline-none"
                  aria-expanded={isOpen}
                >
                  <div className="flex items-start gap-3.5 pr-4">
                    <span className="mt-1 text-[#D4AF37] shrink-0">
                      <HelpCircle className="w-4 h-4" />
                    </span>
                    <div>
                      <span className="inline-block text-[10px] font-bold font-mono uppercase bg-[#0A2342]/5 text-[#0A2342] px-2 py-0.5 rounded-sm mb-1.5 border border-[#0A2342]/10">
                        {item.category}
                      </span>
                      <h4 className="font-sans text-sm sm:text-base font-bold text-[#0A2342] leading-snug">
                        {item.question}
                      </h4>
                    </div>
                  </div>
                  <span className={`p-1.5 rounded-sm transition-all duration-300 shrink-0 ${
                    isOpen ? 'bg-[#0A2342] text-[#D4AF37]' : 'bg-slate-50 text-gray-400 group-hover:text-gray-600'
                  }`}>
                    {isOpen ? <Minus className="w-4 h-4" /> : <Plus className="w-4 h-4" />}
                  </span>
                </button>

                {/* Answer Content (Accordion Drawer) */}
                <div 
                  className={`overflow-hidden transition-all duration-300 ${
                    isOpen ? 'max-h-96 border-t border-gray-150' : 'max-h-0'
                  }`}
                >
                  <div className="p-5 text-xs sm:text-sm text-gray-600 leading-relaxed font-sans font-normal">
                    {item.answer}
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Section Footer CTA */}
        <div className="mt-12 bg-[#FAF9F6] border border-gray-200 p-6 rounded-sm text-center">
          <p className="text-xs text-gray-500 font-medium">
            Still have a specific question about an asset, Haryana registry, or Jamabandi? 
          </p>
          <div className="mt-4 flex flex-col sm:flex-row items-center justify-center gap-3">
            <span className="text-xs font-bold text-[#0A2342] uppercase tracking-wider font-mono">
              Direct Helpline: +91 95416-11500
            </span>
            <span className="hidden sm:inline text-gray-300">|</span>
            <a 
              href="https://wa.me/919541611500?text=Hello%20Lamba%20Properties%20I%20have%20a%20legal/property%20question..."
              target="_blank" 
              rel="noreferrer"
              className="px-4 py-2 bg-green-600 hover:bg-green-700 text-white font-bold text-xs uppercase tracking-wider rounded-sm flex items-center gap-1.5 transition shadow-sm"
            >
              Ask on WhatsApp
            </a>
          </div>
        </div>

      </div>
    </section>
  );
}
