"use client";

import { useState } from 'react';
import { Search, ListFilter, Calendar, ExternalLink, MoreVertical } from 'lucide-react';

interface QuoteTableProps {
    quotes: any[];
}

export default function QuoteTable({ quotes }: QuoteTableProps) {
    const [searchTerm, setSearchTerm] = useState('');
    const [sortOrder, setSortOrder] = useState<'asc' | 'desc'>('asc');

    const filteredQuotes = quotes.filter(q =>
        q.vendor_name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        q.description?.toLowerCase().includes(searchTerm.toLowerCase())
    );

    const sortedQuotes = [...filteredQuotes].sort((a, b) => {
        return sortOrder === 'asc'
            ? a.total_amount - b.total_amount
            : b.total_amount - a.total_amount;
    });

    const formatCurrency = (val: number) => {
        return new Intl.NumberFormat('en-IN', {
            style: 'currency',
            currency: 'INR',
            maximumFractionDigits: 0
        }).format(val);
    };

    return (
        <div className="space-y-6">
            {/* Filter Bar */}
            <div className="flex items-center justify-between gap-4">
                <div className="relative w-80">
                    <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-300" />
                    <input
                        type="text"
                        placeholder="Search records..."
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                        className="w-full pl-11 pr-4 py-3 rounded-2xl border border-slate-100 bg-white shadow-soft font-medium text-sm outline-none focus:ring-4 focus:ring-blue-500/5 transition-all"
                    />
                </div>

                <div className="flex items-center gap-3">
                    <button className="h-11 px-5 rounded-2xl border border-slate-100 bg-white text-xs font-bold text-slate-600 flex items-center gap-2 hover:bg-slate-50 transition-all shadow-soft active:scale-95">
                        <Calendar className="w-4 h-4 text-slate-400" />
                        Last Quarter
                    </button>
                    <button
                        onClick={() => setSortOrder(prev => prev === 'asc' ? 'desc' : 'asc')}
                        className="h-11 px-5 rounded-2xl bg-slate-900 text-white text-xs font-bold flex items-center gap-2 hover:bg-slate-800 transition-all shadow-xl shadow-slate-200 active:scale-95"
                    >
                        <ListFilter className="w-4 h-4" />
                        Sort: {sortOrder === 'asc' ? 'Lower Price' : 'Higher Price'}
                    </button>
                </div>
            </div>

            {/* Premium Table */}
            <div className="bg-white rounded-[2rem] border border-slate-100 shadow-premium overflow-hidden">
                <table className="w-full">
                    <thead>
                        <tr className="border-b border-slate-50 bg-slate-50/30">
                            <th className="px-8 py-5 text-[10px] font-bold uppercase tracking-widest text-slate-400">Vendor Participant</th>
                            <th className="px-8 py-5 text-[10px] font-bold uppercase tracking-widest text-slate-400">Project Description</th>
                            <th className="px-8 py-5 text-[10px] font-bold uppercase tracking-widest text-slate-400 text-center">Qty</th>
                            <th className="px-8 py-5 text-[10px] font-bold uppercase tracking-widest text-slate-400">Total Value</th>
                            <th className="px-8 py-5 text-[10px] font-bold uppercase tracking-widest text-slate-400">Extracted</th>
                        </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-50">
                        {sortedQuotes.map((quote) => (
                            <tr key={quote.id} className="group hover:bg-slate-50/40 transition-all duration-300">
                                <td className="px-8 py-6">
                                    <div className="flex items-center gap-3">
                                        <div className="h-9 w-9 rounded-xl bg-slate-100 flex items-center justify-center font-bold text-slate-400 text-xs text-uppercase">
                                            {quote.vendor_name.charAt(0)}
                                        </div>
                                        <span className="text-sm font-bold text-slate-700">{quote.vendor_name}</span>
                                    </div>
                                </td>
                                <td className="px-8 py-6">
                                    <p className="text-sm text-slate-500 font-medium max-w-xs truncate">{quote.description}</p>
                                </td>
                                <td className="px-8 py-6 text-center">
                                    <span className="inline-flex items-center justify-center px-3 py-1 bg-slate-100 rounded-lg text-xs font-bold text-slate-600">
                                        01
                                    </span>
                                </td>
                                <td className="px-8 py-6">
                                    <span className="text-sm font-black text-slate-800 tracking-tight">
                                        {formatCurrency(quote.total_amount)}
                                    </span>
                                </td>
                                <td className="px-8 py-6">
                                    <span className="text-xs font-bold text-slate-400 uppercase tracking-tighter">
                                        {new Date(quote.quote_date).toLocaleDateString('en-IN', {
                                            day: '2-digit',
                                            month: 'short',
                                            year: 'numeric'
                                        })}
                                    </span>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>

                {sortedQuotes.length === 0 && (
                    <div className="py-20 text-center space-y-3">
                        <div className="h-16 w-16 bg-slate-50 rounded-full flex items-center justify-center mx-auto">
                            <Search className="w-6 h-6 text-slate-200" />
                        </div>
                        <p className="text-sm font-bold text-slate-400 italic">No matching records found in database.</p>
                    </div>
                )}
            </div>
        </div>
    );
}
