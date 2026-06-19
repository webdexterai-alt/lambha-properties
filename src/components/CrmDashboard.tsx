import React, { useState, useEffect } from 'react';
import { Inquiry } from '../types';
import { Mail, Phone, Calendar, Landmark, CheckCircle2, UserCheck, Trash2, Download, X, Search, Clock, FileSpreadsheet } from 'lucide-react';

interface CrmDashboardProps {
  isOpen: boolean;
  onClose: () => void;
  inquiries: Inquiry[];
  onUpdateStatus: (id: string, status: 'New' | 'Contacted' | 'Closed') => void;
  onDeleteInquiry: (id: string) => void;
}

export default function CrmDashboard({
  isOpen,
  onClose,
  inquiries,
  onUpdateStatus,
  onDeleteInquiry
}: CrmDashboardProps) {
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState<'All' | 'New' | 'Contacted' | 'Closed'>('All');

  if (!isOpen) return null;

  // Filter inquiries
  const filteredInquiries = inquiries.filter((inq) => {
    const matchesSearch = 
      inq.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      inq.phone.includes(searchTerm) ||
      inq.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
      (inq.propertyTitle && inq.propertyTitle.toLowerCase().includes(searchTerm.toLowerCase())) ||
      inq.requirement.toLowerCase().includes(searchTerm.toLowerCase());
    
    const matchesStatus = statusFilter === 'All' || inq.status === statusFilter;

    return matchesSearch && matchesStatus;
  });

  // Calculate Metrics
  const totalLeads = inquiries.length;
  const newLeads = inquiries.filter((i) => i.status === 'New').length;
  const contactedLeads = inquiries.filter((i) => i.status === 'Contacted').length;
  const closedLeads = inquiries.filter((i) => i.status === 'Closed').length;

  // Export to CSV Function
  const exportToCsv = () => {
    if (inquiries.length === 0) {
      return;
    }

    const headers = ['ID', 'Date', 'Name', 'Phone', 'Email', 'Property Required', 'Requirement Brief', 'Client Message', 'CRM Status'];
    const rows = inquiries.map((inq) => [
      inq.id,
      inq.date,
      inq.name.replace(/,/g, ' '),
      inq.phone,
      inq.email,
      (inq.propertyTitle || 'General Consultation').replace(/,/g, ' '),
      inq.requirement.replace(/,/g, ' '),
      inq.message.replace(/,/g, ' ').replace(/\n/g, ' '),
      inq.status
    ]);

    const csvContent = 
      'data:text/csv;charset=utf-8,' + 
      [headers.join(','), ...rows.map(e => e.join(','))].join('\n');
    
    const encodedUri = encodeURI(csvContent);
    const link = document.createElement('a');
    link.setAttribute('href', encodedUri);
    link.setAttribute('download', `Lamba_Properties_Leads_${new Date().toISOString().slice(0, 10)}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <div className="fixed inset-0 z-50 bg-[#0A2342]/80 backdrop-blur-sm flex items-center justify-center p-4">
      <div className="bg-white rounded-2xl shadow-2xl border border-[#D4AF37]/20 w-full max-w-6xl max-h-[90vh] overflow-hidden flex flex-col font-sans animate-in zoom-in-95 duration-300">
        
        {/* Header Header */}
        <div className="bg-gradient-to-r from-[#0A2342] to-[#12315a] p-6 text-white border-b border-[#D4AF37]/20 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-lg bg-[#D4AF37]/20 flex items-center justify-center border border-[#D4AF37]/40 text-[#D4AF37]">
              <Landmark className="w-5.5 h-5.5" />
            </div>
            <div>
              <h3 className="font-serif text-lg sm:text-xl font-bold tracking-tight text-white flex items-center gap-2">
                LAMBA PROPERTIES <span className="text-xs bg-[#D4AF37] text-slate-900 px-2.5 py-0.5 rounded-full font-sans font-bold uppercase tracking-wider">CRM Console</span>
              </h3>
              <p className="text-gray-300 text-xs mt-0.5 font-sans">Internal Lead Capture & Client Relationship Manager</p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 rounded-full hover:bg-white/10 text-gray-300 hover:text-white transition focus:outline-none"
          >
            <X className="w-6 h-6" />
          </button>
        </div>

        {/* Content Body */}
        <div className="flex-1 overflow-y-auto p-6 space-y-6">
          
          {/* Metrics Metrics Grid */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <div className="bg-slate-50 border border-gray-200/60 rounded-xl p-4 flex flex-col justify-between">
              <span className="text-xs font-semibold text-gray-500 uppercase tracking-wider">Total Captured Leads</span>
              <div className="flex items-baseline gap-2 mt-2">
                <span className="text-2xl sm:text-3xl font-extrabold text-slate-800">{totalLeads}</span>
                <span className="text-[10px] text-gray-400 font-mono">lifetime</span>
              </div>
            </div>
            <div className="bg-blue-50 border border-blue-100 rounded-xl p-4 flex flex-col justify-between">
              <span className="text-xs font-semibold text-blue-700 uppercase tracking-wider">New Inquiries</span>
              <div className="flex items-baseline gap-2 mt-2">
                <span className="text-2xl sm:text-3xl font-extrabold text-blue-800 animate-pulse">{newLeads}</span>
                <span className="text-[10px] text-blue-500 font-mono">action needed</span>
              </div>
            </div>
            <div className="bg-amber-50 border border-amber-100 rounded-xl p-4 flex flex-col justify-between">
              <span className="text-xs font-semibold text-amber-700 uppercase tracking-wider">In Process / Contacted</span>
              <div className="flex items-baseline gap-2 mt-2">
                <span className="text-2xl sm:text-3xl font-extrabold text-amber-800">{contactedLeads}</span>
                <span className="text-[10px] text-amber-500 font-mono">follow-up active</span>
              </div>
            </div>
            <div className="bg-green-50 border border-green-100 rounded-xl p-4 flex flex-col justify-between">
              <span className="text-xs font-semibold text-green-700 uppercase tracking-wider">Deals Closed Successfully</span>
              <div className="flex items-baseline gap-2 mt-2">
                <span className="text-2xl sm:text-3xl font-extrabold text-green-800">{closedLeads}</span>
                <span className="text-[10px] text-green-500 font-mono">perfect success</span>
              </div>
            </div>
          </div>

          {/* Controls Controls (Search & Filters) */}
          <div className="flex flex-col md:flex-row items-stretch md:items-center justify-between gap-4 pt-1">
            <div className="relative flex-1 max-w-md">
              <Search className="absolute left-3.5 top-3 w-4 h-4 text-gray-400" />
              <input
                type="text"
                placeholder="Search leads by client name, email, phone, custom requirement..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full bg-slate-50 border border-gray-200 rounded-xl py-2 px-9 text-xs sm:text-sm text-slate-800 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-[#D4AF37] focus:bg-white transition"
              />
              {searchTerm && (
                <button onClick={() => setSearchTerm('')} className="absolute right-3 top-2.5 text-xs text-gray-400 hover:text-slate-800">Clear</button>
              )}
            </div>

            <div className="flex items-center gap-3">
              {/* Status filter buttons */}
              <div className="flex bg-slate-100 rounded-lg p-1.5 border border-gray-200 text-xs font-semibold">
                {(['All', 'New', 'Contacted', 'Closed'] as const).map((filter) => (
                  <button
                    key={filter}
                    onClick={() => setStatusFilter(filter)}
                    className={`px-3 py-1.5 rounded-md transition ${
                      statusFilter === filter 
                        ? 'bg-[#0A2342] text-[#D4AF37] shadow-sm' 
                        : 'text-gray-600 hover:text-slate-800'
                    }`}
                  >
                    {filter}
                  </button>
                ))}
              </div>

              {/* Download CSV */}
              <button
                disabled={totalLeads === 0}
                onClick={exportToCsv}
                className={`flex items-center justify-center gap-1.5 py-2 px-4 rounded-lg text-white font-bold text-xs shadow-sm transition ${
                  totalLeads === 0 
                    ? 'bg-gray-300 text-gray-500 cursor-not-allowed' 
                    : 'bg-green-600 hover:bg-green-700'
                }`}
              >
                <FileSpreadsheet className="w-4 h-4" />
                <span>Export Excel/CSV</span>
              </button>
            </div>
          </div>

          {/* Table Table leads listings */}
          <div className="border border-gray-200 rounded-xl overflow-hidden shadow-sm">
            {filteredInquiries.length === 0 ? (
              <div className="p-12 text-center text-gray-400 font-mono italic">
                No active inquiries match the selected parameters. Submit a regular property query form on the page to populate immediately!
              </div>
            ) : (
              <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse table-auto text-xs sm:text-sm">
                  <thead>
                    <tr className="bg-slate-50 text-slate-700 border-b border-gray-200">
                      <th className="p-4 font-bold uppercase tracking-wider">Client Profiles</th>
                      <th className="p-4 font-bold uppercase tracking-wider">Property of Interest / Need</th>
                      <th className="p-4 font-bold uppercase tracking-wider">Captured Message</th>
                      <th className="p-4 font-bold uppercase tracking-wider">Lead Status Action</th>
                      <th className="p-4 font-bold uppercase tracking-wider text-center">Trash</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-200">
                    {filteredInquiries.map((inq) => (
                      <tr key={inq.id} className="hover:bg-slate-50/50 transition">
                        
                        {/* Client details */}
                        <td className="p-4">
                          <div className="space-y-1.5">
                            <h5 className="font-bold text-slate-800 text-sm sm:text-base">{inq.name}</h5>
                            <div className="space-y-1 text-gray-500 font-mono text-[11px]">
                              <a href={`tel:${inq.phone}`} className="flex items-center gap-1 hover:text-[#0A2342] hover:underline">
                                <Phone className="w-3.5 h-3.5" /> {inq.phone}
                              </a>
                              <a href={`mailto:${inq.email}`} className="flex items-center gap-1 hover:text-[#0A2342] hover:underline">
                                <Mail className="w-3.5 h-3.5" /> {inq.email}
                              </a>
                              <div className="flex items-center gap-1 text-gray-400">
                                <Calendar className="w-3.5 h-3.5" /> Received {inq.date}
                              </div>
                            </div>
                          </div>
                        </td>

                        {/* Property interest */}
                        <td className="p-4 max-w-[200px]">
                          <span className="inline-block px-2 py-0.5 rounded-full text-[10px] font-bold font-mono uppercase bg-[#D4AF37]/10 text-amber-800 mb-1">
                            {inq.requirement}
                          </span>
                          <p className="font-semibold text-slate-800 text-xs sm:text-sm line-clamp-2">
                            {inq.propertyTitle || 'General Consultation Plan'}
                          </p>
                        </td>

                        {/* Personal Message */}
                        <td className="p-4 max-w-[280px]">
                          <p className="text-gray-600 italic line-clamp-3 bg-slate-50/50 hover:bg-slate-50 p-2 rounded border border-gray-100 transition">
                            "{inq.message || 'No additional message was provided.'}"
                          </p>
                        </td>

                        {/* Status dropdown selector */}
                        <td className="p-4">
                          <div className="flex items-center gap-2">
                            <span className={`w-2.5 h-2.5 rounded-full ${
                              inq.status === 'New' ? 'bg-red-500 animate-pulse' :
                              inq.status === 'Contacted' ? 'bg-amber-500' : 'bg-green-500'
                            }`} />
                            <select
                              value={inq.status}
                              onChange={(e) => onUpdateStatus(inq.id, e.target.value as any)}
                              className={`text-xs font-semibold py-1 px-2.5 rounded border outline-none focus:ring-1 focus:ring-[#D4AF37] ${
                                inq.status === 'New' ? 'bg-red-50 border-red-200 text-red-700' :
                                inq.status === 'Contacted' ? 'bg-amber-50 border-amber-200 text-amber-700' :
                                'bg-green-50 border-green-200 text-green-700'
                              }`}
                            >
                              <option value="New">🔴 New / Unread</option>
                              <option value="Contacted">🟡 Contacted / In Process</option>
                              <option value="Closed">🟢 Closed Deal / Success</option>
                            </select>
                          </div>
                        </td>

                        {/* Delete single inquiry */}
                        <td className="p-4 text-center">
                          <button
                            onClick={() => {
                              onDeleteInquiry(inq.id);
                            }}
                            className="p-1.5 rounded-lg text-gray-400 hover:text-red-600 hover:bg-red-50 transition"
                            title="Delete Lead Entry"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </td>

                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>

        </div>

        {/* Footer info info */}
        <div className="bg-slate-50 px-6 py-4 border-t border-gray-200 text-xs text-gray-500 flex flex-col sm:flex-row items-center justify-between gap-2 font-mono">
          <span>Captured leads are persists securely in client localStorage only to adhere with strict serverless rules.</span>
          <span>© Lamba Properties CRM</span>
        </div>

      </div>
    </div>
  );
}
