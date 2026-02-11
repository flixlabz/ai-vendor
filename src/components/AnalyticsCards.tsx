"use client";

import { Users, FileText, CreditCard, ArrowUpRight } from "lucide-react";

interface AnalyticsCardsProps {
    quotes: any[];
}

export default function AnalyticsCards({ quotes }: AnalyticsCardsProps) {
    const totalQuotes = quotes.length;
    const activeVendors = new Set(quotes.map(q => q.vendor_name)).size;
    const totalValue = quotes.reduce((sum, q) => sum + (q.total_amount || 0), 0);

    const formatINR = (val: number) => {
        return new Intl.NumberFormat('en-IN', {
            style: 'currency',
            currency: 'INR',
            maximumFractionDigits: 0
        }).format(val);
    };

    const cards = [
        {
            title: "Total Quotations",
            value: totalQuotes,
            icon: FileText,
            color: "blue",
            detail: "Last 30 days"
        },
        {
            title: "Active Vendors",
            value: activeVendors,
            icon: Users,
            color: "emerald",
            detail: "Trusted partners"
        },
        {
            title: "Pipeline Value",
            value: formatINR(totalValue),
            icon: CreditCard,
            color: "indigo",
            detail: "Calculated in INR"
        }
    ];

    return (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {cards.map((card, idx) => (
                <div key={idx} className="group bg-white rounded-[2rem] p-8 border border-slate-100 shadow-premium hover:shadow-2xl hover:-translate-y-1 transition-all duration-500">
                    <div className="flex items-start justify-between mb-8">
                        <div className={`p-4 rounded-2xl bg-${card.color}-50`}>
                            <card.icon className={`w-6 h-6 text-${card.color}-600`} />
                        </div>
                        <div className="p-2 rounded-lg bg-slate-50 text-slate-300 group-hover:text-blue-500 transition-colors cursor-pointer">
                            <ArrowUpRight className="w-4 h-4" />
                        </div>
                    </div>

                    <div className="space-y-1">
                        <p className="text-slate-400 text-[11px] font-bold uppercase tracking-[0.15em]">{card.title}</p>
                        <h4 className="text-3xl font-extrabold text-slate-800 tracking-tight">{card.value}</h4>
                    </div>

                    <div className="mt-6 pt-6 border-t border-slate-50 flex items-center gap-2">
                        <div className="h-1.5 w-1.5 rounded-full bg-emerald-500 shadow-[0_0_8px_rgba(16,185,129,0.5)]" />
                        <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">{card.detail}</span>
                    </div>
                </div>
            ))}
        </div>
    );
}
