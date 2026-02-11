"use client";

import { useState, useEffect } from "react";
import { supabase } from "@/lib/supabase";
import {
  Building2,
  Plus,
  LayoutDashboard,
  Bell,
  Search,
  User,
  PlusCircle
} from "lucide-react";
import AnalyticsCards from "@/components/AnalyticsCards";
import QuoteTable from "@/components/QuoteTable";
import TextExtractionZone from "@/components/TextExtractionZone";
import ReviewModal from "@/components/ReviewModal";
import { QuoteInsert } from "@/types/database";

export default function Home() {
  const [quotes, setQuotes] = useState<any[]>([]);
  const [activeTab, setActiveTab] = useState<'dashboard' | 'add'>('dashboard');
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [extractedData, setExtractedData] = useState<any>(null);
  const [isSaving, setIsSaving] = useState(false);

  useEffect(() => {
    fetchQuotes();
  }, []);

  const fetchQuotes = async () => {
    const { data, error } = await supabase
      .from('quotes')
      .select('*')
      .order('created_at', { ascending: false });

    if (error) console.error('Error fetching quotes:', error);
    else setQuotes(data || []);
  };

  const handleDataExtracted = (data: any) => {
    setExtractedData(data);
    setIsModalOpen(true);
  };

  const handleSaveQuote = async (finalData: QuoteInsert) => {
    setIsSaving(true);
    try {
      const { error: dbError } = await supabase
        .from('quotes')
        .insert([{
          ...finalData,
          file_url: 'N/A'
        }]);

      if (dbError) throw dbError;

      setIsModalOpen(false);
      setExtractedData(null);
      await fetchQuotes();
      setActiveTab('dashboard');
    } catch (error: any) {
      console.error('Error saving quote:', error);
      alert('Failed to save quote: ' + error.message);
    } finally {
      setIsSaving(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#fafbfc]">
      {/* Top Navigation - matching the image but more professional */}
      <header className="h-20 bg-white border-b border-slate-100 sticky top-0 z-50">
        <div className="max-w-7xl mx-auto h-full px-6 flex items-center justify-between">
          {/* Logo */}
          <div className="flex items-center gap-3">
            <div className="h-10 w-10 bg-blue-600 rounded-xl flex items-center justify-center shadow-lg shadow-blue-100">
              <Building2 className="w-5 h-5 text-white" />
            </div>
            <div>
              <span className="text-lg font-black tracking-tight text-slate-900 block leading-tight">QuoteCapture</span>
              <span className="text-[10px] font-black uppercase tracking-[0.2em] text-blue-500">Enterprise</span>
            </div>
          </div>

          {/* Nav Tabs */}
          <nav className="h-full flex items-center gap-8 ml-12">
            <button
              onClick={() => setActiveTab('dashboard')}
              className={`h-full flex items-center gap-2 px-4 transition-all relative group ${activeTab === 'dashboard' ? 'text-blue-600 font-bold' : 'text-slate-500 font-semibold hover:text-slate-700'
                }`}
            >
              <LayoutDashboard className="w-4 h-4" />
              Dashboard
              {activeTab === 'dashboard' && <span className="absolute bottom-0 left-0 right-0 h-1 bg-blue-600 rounded-t-full" />}
            </button>
            <button
              onClick={() => setActiveTab('add')}
              className={`h-full flex items-center gap-2 px-4 transition-all relative group ${activeTab === 'add' ? 'text-blue-600 font-bold' : 'text-slate-500 font-semibold hover:text-slate-700'
                }`}
            >
              <PlusCircle className="w-4 h-4" />
              Add Quotation
              {activeTab === 'add' && <span className="absolute bottom-0 left-0 right-0 h-1 bg-blue-600 rounded-t-full" />}
            </button>
          </nav>

          {/* User Profile */}
          <div className="flex items-center gap-6 ml-auto">
            <div className="hidden lg:flex flex-col items-end">
              <span className="text-[11px] font-black text-slate-900 leading-tight">Operations Team</span>
              <span className="text-[9px] font-bold text-slate-400">Admin Access</span>
            </div>
            <div className="h-10 w-10 bg-slate-100 border-2 border-slate-50 rounded-2xl flex items-center justify-center text-[10px] font-black text-slate-500 shadow-soft">
              OP
            </div>
          </div>
        </div>
      </header>

      {/* Main Content Area */}
      <main className="max-w-7xl mx-auto px-6 py-12">
        {activeTab === 'add' ? (
          <div className="space-y-12 animate-in fade-in slide-in-from-bottom-4 duration-700">
            {/* Page Header */}
            <div className="space-y-2">
              <h1 className="text-3xl font-black text-slate-900 tracking-tight">Process New Quotation</h1>
              <p className="text-slate-500 font-medium text-sm">Copy text from vendor emails or WhatsApp to automatically extract structured data.</p>
            </div>

            {/* Extraction Section */}
            <TextExtractionZone onDataExtracted={handleDataExtracted} />
          </div>
        ) : (
          <div className="space-y-12 animate-in fade-in duration-500">
            <div className="space-y-2">
              <h1 className="text-3xl font-black text-slate-900 tracking-tight">Analytics Dashboard</h1>
              <p className="text-slate-500 font-medium text-sm">Overview of recent vendor activities and spending patterns.</p>
            </div>

            <AnalyticsCards quotes={quotes} />

            <div className="pt-8">
              <QuoteTable quotes={quotes} />
            </div>
          </div>
        )}
      </main>

      <ReviewModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        data={extractedData}
        onSave={handleSaveQuote}
        isSaving={isSaving}
      />
    </div>
  );
}
