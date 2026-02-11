"use client";

import { useState } from "react";
import {
    Loader2,
    FileText,
    Zap,
    ClipboardPaste,
    Trash2,
    CheckCircle2,
    AlertCircle,
    ArrowRight,
    Quote
} from "lucide-react";

interface TextExtractionZoneProps {
    onDataExtracted: (data: any) => void;
}

export default function TextExtractionZone({ onDataExtracted }: TextExtractionZoneProps) {
    const [text, setText] = useState("");
    const [isExtracting, setIsExtracting] = useState(false);
    const [error, setError] = useState<string | null>(null);
    const [copySuccess, setCopySuccess] = useState(false);

    const handleExtract = async () => {
        if (!text.trim()) return;
        setIsExtracting(true);
        setError(null);
        try {
            const response = await fetch("/api/extract-text", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ text }),
            });

            if (!response.ok) throw new Error("Cloud processing failed. Please check your API key.");
            const data = await response.json();
            onDataExtracted(data);
        } catch (err: any) {
            setError(err.message || "Failed to parse content");
        } finally {
            setIsExtracting(false);
        }
    };

    const handlePaste = async () => {
        try {
            const clipboardText = await navigator.clipboard.readText();
            if (clipboardText) {
                setText(prev => prev + (prev ? "\n" : "") + clipboardText);
                setCopySuccess(true);
                setTimeout(() => setCopySuccess(false), 2000);
            }
        } catch (err) {
            setError("Clipboard permission denied");
        }
    };

    return (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 h-full min-h-[500px]">
            {/* Input Side */}
            <div className="flex flex-col gap-4">
                <div className="bg-white rounded-[2rem] border border-slate-100 shadow-premium p-10 flex flex-col flex-1 relative group transition-all duration-500 hover:shadow-2xl hover:border-blue-100">
                    <div className="flex items-center justify-between mb-8">
                        <div className="h-12 w-12 bg-blue-50/50 rounded-2xl flex items-center justify-center">
                            <Quote className="w-5 h-5 text-blue-500 opacity-20" />
                        </div>
                        <div className="flex items-center gap-4">
                            <button
                                onClick={handlePaste}
                                className={`text-[10px] font-bold uppercase tracking-widest transition-all ${copySuccess ? 'text-emerald-500' : 'text-blue-500 hover:text-blue-600'
                                    }`}
                            >
                                {copySuccess ? 'Pasted!' : 'Paste from Clipboard'}
                            </button>
                            <button
                                onClick={() => setText("")}
                                className="p-2 text-slate-300 hover:text-red-500 transition-colors"
                            >
                                <Trash2 className="w-4 h-4" />
                            </button>
                        </div>
                    </div>

                    <textarea
                        value={text}
                        onChange={(e) => setText(e.target.value)}
                        placeholder="Paste vendor text here...&#10;&#10;Example:&#10;'Hello,&#10;Here is the quote:&#10;50 units of Dell Monuments...'"
                        className="w-full flex-1 bg-transparent text-sm font-medium text-slate-700 outline-none resize-none placeholder:text-slate-200 leading-relaxed"
                    />

                    {error && (
                        <div className="mt-4 p-4 bg-red-50 rounded-xl flex items-center gap-3 animate-in fade-in slide-in-from-top-2">
                            <AlertCircle className="w-4 h-4 text-red-500" />
                            <span className="text-xs font-bold text-red-600 uppercase tracking-tight">{error}</span>
                        </div>
                    )}
                </div>

                <button
                    onClick={handleExtract}
                    disabled={isExtracting || !text.trim()}
                    className="h-16 bg-blue-600 hover:bg-blue-700 disabled:bg-slate-100 disabled:text-slate-300 text-white rounded-[1.5rem] font-bold text-sm flex items-center justify-center gap-3 transition-all shadow-xl shadow-blue-100 active:scale-[0.98]"
                >
                    {isExtracting ? (
                        <>
                            <Loader2 className="w-5 h-5 animate-spin" />
                            Extracting Information...
                        </>
                    ) : (
                        <>
                            <Zap className="w-4 h-4 fill-white" />
                            Extract Information
                        </>
                    )}
                </button>
            </div>

            {/* Empty State / Preview Side */}
            <div className="bg-[#fafbfc]/50 rounded-[2rem] border-2 border-dashed border-slate-100 flex flex-col items-center justify-center text-center p-12 transition-all duration-700 group/empty hover:border-blue-200 hover:bg-white">
                <div className="h-20 w-20 bg-white rounded-full flex items-center justify-center shadow-premium border border-slate-50 mb-8 group-hover/empty:scale-110 transition-transform">
                    <ArrowRight className="w-6 h-6 text-slate-300 group-hover/empty:text-blue-500 group-hover/empty:translate-x-1 transition-all" />
                </div>
                <div className="space-y-4 max-w-[280px]">
                    <h3 className="text-lg font-bold text-slate-800 tracking-tight">Ready to Extract</h3>
                    <p className="text-[13px] font-medium text-slate-400 leading-relaxed italic">
                        Extracted quotation details will appear here for your review before saving to the database.
                    </p>
                </div>

                <div className="mt-12 w-full max-w-[200px] h-1.5 bg-slate-100 rounded-full overflow-hidden">
                    <div className={`h-full bg-blue-500 transition-all duration-1000 ${isExtracting ? 'w-full active-progress' : 'w-0'}`} />
                </div>
            </div>
        </div>
    );
}
