import React from 'react';
import { Property } from '../types';
import { X, Check, ArrowRight, Table, Landmark } from 'lucide-react';

interface PropertyComparisonProps {
  selectedProperties: Property[];
  onRemove: (id: string) => void;
  onClear: () => void;
  onInquire: (property: Property) => void;
}

export default function PropertyComparison({
  selectedProperties,
  onRemove,
  onClear,
  onInquire
}: PropertyComparisonProps) {
  if (selectedProperties.length === 0) {
    return (
      <div className="bg-white rounded-2xl border border-gray-100 shadow-lg p-8 text-center">
        <div className="w-16 h-16 mx-auto rounded-full bg-slate-50 flex items-center justify-center text-gray-400 mb-3">
          <Table className="w-8 h-8" />
        </div>
        <h4 className="font-serif text-lg font-bold text-[#0A2342]">Property Comparison Tool</h4>
        <p className="text-gray-500 text-sm max-w-sm mx-auto mt-1">
          Add up to 3 properties using the "Compare" checkbox on the property cards to see features mapped side-by-side.
        </p>
      </div>
    );
  }

  return (
    <div className="bg-white rounded-2xl border border-gray-100 shadow-xl overflow-hidden font-sans">
      <div className="bg-[#0A2342] px-6 py-4 flex items-center justify-between text-white border-b border-[#D4AF37]/20">
        <div className="flex items-center gap-2">
          <Landmark className="w-5 h-5 text-[#D4AF37]" />
          <h4 className="font-serif text-lg font-bold">Comparing {selectedProperties.length} Real Estates</h4>
        </div>
        <button
          onClick={onClear}
          className="text-xs font-mono text-gray-300 hover:text-white hover:underline focus:outline-none"
        >
          Clear All
        </button>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full text-left border-collapse table-fixed min-w-[640px]">
          <thead>
            <tr className="bg-slate-50 border-b border-gray-200">
              <th className="p-4 text-xs font-bold text-gray-500 uppercase tracking-wider w-1/4">Features</th>
              {selectedProperties.map((prop) => (
                <th key={prop.id} className="p-4 w-1/4 relative group">
                  <button
                    onClick={() => onRemove(prop.id)}
                    className="absolute top-2 right-2 p-1 rounded-full bg-red-50 hover:bg-red-100 text-red-600 transition"
                    title="Remove from comparison"
                  >
                    <X className="w-4 h-4" />
                  </button>
                  <div className="mt-2">
                    <img
                      src={prop.image}
                      alt={prop.title}
                      className="w-full h-24 object-cover rounded-lg border border-gray-200 shadow-sm"
                      referrerPolicy="no-referrer"
                    />
                    <h5 className="font-serif text-sm font-semibold text-[#0A2342] line-clamp-1 mt-2">{prop.title}</h5>
                    <span className="inline-block text-[10px] bg-[#D4AF37]/10 text-amber-800 px-2 py-0.5 rounded-full font-mono font-bold uppercase mt-1">
                      {prop.type}
                    </span>
                  </div>
                </th>
              ))}
              {/* Fillers if comparing less than 3 */}
              {Array.from({ length: Math.max(0, 3 - selectedProperties.length) }).map((_, idx) => (
                <th key={`empty-header-${idx}`} className="p-4 w-1/4 bg-slate-50/50 text-center text-xs text-gray-400 font-mono italic">
                  Select key property below to compare
                </th>
              ))}
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-200 text-xs sm:text-sm">
            {/* Price Row */}
            <tr className="hover:bg-slate-50/50 transition">
              <td className="p-4 font-semibold text-gray-600">Offered Price</td>
              {selectedProperties.map((p) => (
                <td key={`price-${p.id}`} className="p-4 font-bold text-[#0A2342] text-sm">{p.formattedPrice}</td>
              ))}
              {Array.from({ length: Math.max(0, 3 - selectedProperties.length) }).map((_, idx) => (
                <td key={`empty-price-${idx}`} className="p-4 text-gray-300">-</td>
              ))}
            </tr>

            {/* Location Row */}
            <tr className="hover:bg-slate-50/50 transition">
              <td className="p-4 font-semibold text-gray-600">Location Locality</td>
              {selectedProperties.map((p) => (
                <td key={`loc-${p.id}`} className="p-4 text-gray-700 font-medium">{p.location}</td>
              ))}
              {Array.from({ length: Math.max(0, 3 - selectedProperties.length) }).map((_, idx) => (
                <td key={`empty-loc-${idx}`} className="p-4 text-gray-300">-</td>
              ))}
            </tr>

            {/* Area Row */}
            <tr className="hover:bg-slate-50/50 transition">
              <td className="p-4 font-semibold text-gray-600">Built/Plot Area</td>
              {selectedProperties.map((p) => (
                <td key={`area-${p.id}`} className="p-4 font-mono text-gray-800 font-bold">{p.area}</td>
              ))}
              {Array.from({ length: Math.max(0, 3 - selectedProperties.length) }).map((_, idx) => (
                <td key={`empty-area-${idx}`} className="p-4 text-gray-300">-</td>
              ))}
            </tr>

            {/* Bedrooms Row */}
            <tr className="hover:bg-slate-50/50 transition">
              <td className="p-4 font-semibold text-gray-600">Accommodation Beds / Baths</td>
              {selectedProperties.map((p) => (
                <td key={`beds-${p.id}`} className="p-4 text-gray-700">
                  {p.bedrooms ? `${p.bedrooms} BHK (${p.bathrooms} Baths)` : 'Commercial / Plot'}
                </td>
              ))}
              {Array.from({ length: Math.max(0, 3 - selectedProperties.length) }).map((_, idx) => (
                <td key={`empty-beds-${idx}`} className="p-4 text-gray-300">-</td>
              ))}
            </tr>

            {/* Verification Status */}
            <tr className="hover:bg-slate-50/50 transition">
              <td className="p-4 font-semibold text-gray-600">Lamba Verified Deals</td>
              {selectedProperties.map((p) => (
                <td key={`ver-${p.id}`} className="p-4">
                  <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-green-100 text-green-800 text-xs font-semibold">
                    <Check className="w-3.5 h-3.5" /> Fully Checked
                  </span>
                </td>
              ))}
              {Array.from({ length: Math.max(0, 3 - selectedProperties.length) }).map((_, idx) => (
                <td key={`empty-ver-${idx}`} className="p-4 text-gray-300">-</td>
              ))}
            </tr>

            {/* Key Features Row */}
            <tr className="hover:bg-slate-50/50 transition">
              <td className="p-4 font-semibold text-gray-600">Structural Specs</td>
              {selectedProperties.map((p) => (
                <td key={`feat-${p.id}`} className="p-4">
                  <div className="flex flex-wrap gap-1">
                    {p.features.slice(0, 4).map((f, i) => (
                      <span key={i} className="text-[10px] bg-slate-100 text-gray-600 border border-gray-200 px-2 py-0.5 rounded">
                        {f}
                      </span>
                    ))}
                  </div>
                </td>
              ))}
              {Array.from({ length: Math.max(0, 3 - selectedProperties.length) }).map((_, idx) => (
                <td key={`empty-feat-${idx}`} className="p-4 text-gray-300">-</td>
              ))}
            </tr>

            {/* CTA action trigger row */}
            <tr>
              <td className="p-4"></td>
              {selectedProperties.map((p) => (
                <td key={`action-${p.id}`} className="p-4 select-none">
                  <button
                    onClick={() => onInquire(p)}
                    className="w-full flex items-center justify-center gap-1 py-2 px-3 bg-[#0A2342] text-[#D4AF37] font-semibold text-xs rounded-lg hover:bg-[#D4AF37] hover:text-[#0A2342] transition-colors duration-300 border border-[#D4AF37]/30"
                  >
                    <span>Instant Inquiry</span>
                    <ArrowRight className="w-3 h-3" />
                  </button>
                </td>
              ))}
              {Array.from({ length: Math.max(0, 3 - selectedProperties.length) }).map((_, idx) => (
                <td key={`empty-action-${idx}`} className="p-4"></td>
              ))}
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  );
}
