'use client';

import React, { useState, useEffect } from 'react';
import { X, Save, Calendar, User, IndianRupee, FileText } from 'lucide-react';
import { QuoteInsert } from '@/types';

interface ReviewModalProps {
    data: any;
    isOpen: boolean;
    onClose: () => void;
    onSave: (finalData: QuoteInsert) => void;
    isSaving: boolean;
}

export default function ReviewModal({ data, isOpen, onClose, onSave, isSaving }: ReviewModalProps) {
    const [formData, setFormData] = useState<any>({
        vendor_name: '',
        quote_date: new Date().toISOString().split('T')[0],
        total_amount: 0,
        currency: 'INR',
        description: '',
    });

    useEffect(() => {
        if (data) {
            setFormData({
                vendor_name: data.vendor_name || '',
                quote_date: data.quote_date || new Date().toISOString().split('T')[0],
                total_amount: data.total_amount || 0,
                currency: data.currency || 'INR',
                description: data.brief_summary || '',
            });
        }
    }, [data]);

    if (!isOpen) return null;

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm p-4">
            <div className="bg-card w-full max-w-lg rounded-2xl shadow-2xl border border-border overflow-hidden animate-in fade-in zoom-in duration-200">
                <div className="flex items-center justify-between p-6 border-b border-border">
                    <h2 className="text-xl font-bold text-foreground flex items-center gap-2">
                        <FileText className="w-5 h-5 text-primary" />
                        Review Extracted Data
                    </h2>
                    <button onClick={onClose} className="p-2 hover:bg-muted rounded-full transition-colors">
                        <X className="w-5 h-5 text-muted-foreground" />
                    </button>
                </div>

                <div className="p-6 space-y-4">
                    <p className="text-sm text-muted-foreground">
                        Gemini has extracted the following details. Please verify and correct if necessary.
                    </p>

                    <div className="space-y-4">
                        <div>
                            <label className="text-xs font-semibold uppercase tracking-wider text-muted-foreground mb-1 block">
                                Vendor Name
                            </label>
                            <div className="relative">
                                <User className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                                <input
                                    type="text"
                                    value={formData.vendor_name}
                                    onChange={(e) => setFormData({ ...formData, vendor_name: e.target.value })}
                                    className="w-full bg-muted/50 border border-border rounded-lg py-2 pl-10 pr-4 focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none transition-all"
                                />
                            </div>
                        </div>

                        <div className="grid grid-cols-2 gap-4">
                            <div>
                                <label className="text-xs font-semibold uppercase tracking-wider text-muted-foreground mb-1 block">
                                    Quote Date
                                </label>
                                <div className="relative">
                                    <Calendar className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                                    <input
                                        type="date"
                                        value={formData.quote_date}
                                        onChange={(e) => setFormData({ ...formData, quote_date: e.target.value })}
                                        className="w-full bg-muted/50 border border-border rounded-lg py-2 pl-10 pr-4 focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none transition-all"
                                    />
                                </div>
                            </div>
                            <div>
                                <label className="text-xs font-semibold uppercase tracking-wider text-muted-foreground mb-1 block">
                                    Currency
                                </label>
                                <input
                                    type="text"
                                    value={formData.currency}
                                    onChange={(e) => setFormData({ ...formData, currency: e.target.value })}
                                    className="w-full bg-muted/50 border border-border rounded-lg py-2 px-4 focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none transition-all"
                                    placeholder="e.g. USD, EUR"
                                />
                            </div>
                        </div>

                        <div>
                            <label className="text-xs font-semibold uppercase tracking-wider text-muted-foreground mb-1 block">
                                Total Amount
                            </label>
                            <div className="relative">
                                <IndianRupee className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                                <input
                                    type="number"
                                    value={formData.total_amount}
                                    onChange={(e) => setFormData({ ...formData, total_amount: parseFloat(e.target.value) })}
                                    className="w-full bg-muted/50 border border-border rounded-lg py-2 pl-10 pr-4 focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none transition-all"
                                />
                            </div>
                        </div>

                        <div>
                            <label className="text-xs font-semibold uppercase tracking-wider text-muted-foreground mb-1 block">
                                Description / Summary
                            </label>
                            <textarea
                                rows={3}
                                value={formData.description}
                                onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                                className="w-full bg-muted/50 border border-border rounded-lg py-2 px-4 focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none transition-all resize-none"
                            />
                        </div>
                    </div>
                </div>

                <div className="p-6 bg-muted/30 border-t border-border flex items-center justify-end gap-3">
                    <button
                        onClick={onClose}
                        className="px-4 py-2 text-sm font-medium text-muted-foreground hover:text-foreground transition-colors"
                    >
                        Cancel
                    </button>
                    <button
                        onClick={() => onSave(formData)}
                        disabled={isSaving}
                        className="px-6 py-2 bg-primary text-primary-foreground rounded-lg text-sm font-semibold hover:bg-primary/90 transition-all flex items-center gap-2 disabled:opacity-50"
                    >
                        {isSaving ? (
                            <span className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                        ) : (
                            <Save className="w-4 h-4" />
                        )}
                        Save Quote
                    </button>
                </div>
            </div>
        </div>
    );
}
