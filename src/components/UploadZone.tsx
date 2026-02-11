'use client';

import React, { useState, useCallback } from 'react';
import { useDropzone } from 'react-dropzone';
import { Upload, FileText, Loader2, X } from 'lucide-react';
import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';

function cn(...inputs: ClassValue[]) {
    return twMerge(clsx(inputs));
}

interface UploadZoneProps {
    onDataExtracted: (data: any, file: File) => void;
}

export default function UploadZone({ onDataExtracted }: UploadZoneProps) {
    const [isUploading, setIsUploading] = useState(false);
    const [error, setError] = useState<string | null>(null);

    const onDrop = useCallback(async (acceptedFiles: File[]) => {
        const file = acceptedFiles[0];
        if (!file) return;

        setIsUploading(true);
        setError(null);

        const formData = new FormData();
        formData.append('file', file);

        try {
            const response = await fetch('/api/process-pdf', {
                method: 'POST',
                body: formData,
            });

            if (!response.ok) {
                throw new Error('Failed to process PDF');
            }

            const data = await response.json();
            onDataExtracted(data, file);
        } catch (err: any) {
            setError(err.message || 'Something went wrong');
        } finally {
            setIsUploading(false);
        }
    }, [onDataExtracted]);

    const { getRootProps, getInputProps, isDragActive } = useDropzone({
        onDrop,
        accept: {
            'application/pdf': ['.pdf'],
        },
        multiple: false,
    });

    return (
        <div className="w-full">
            <div
                {...getRootProps()}
                className={cn(
                    "relative border-2 border-dashed rounded-xl p-12 transition-all cursor-pointer flex flex-col items-center justify-center gap-4",
                    isDragActive ? "border-primary bg-primary/5" : "border-border hover:border-primary/50 hover:bg-muted/50",
                    isUploading && "pointer-events-none opacity-60"
                )}
            >
                <input {...getInputProps()} />

                {isUploading ? (
                    <div className="flex flex-col items-center gap-2">
                        <Loader2 className="w-10 h-10 text-primary animate-spin" />
                        <p className="text-sm font-medium text-muted-foreground">Extracting data with AI...</p>
                    </div>
                ) : (
                    <>
                        <div className="p-4 rounded-full bg-primary/10">
                            <Upload className="w-8 h-8 text-primary" />
                        </div>
                        <div className="text-center">
                            <p className="text-lg font-semibold text-foreground">
                                {isDragActive ? "Drop the PDF here" : "Upload vendor quotation"}
                            </p>
                            <p className="text-sm text-muted-foreground mt-1">
                                Drag and drop or click to browse (PDF only)
                            </p>
                        </div>
                    </>
                )}
            </div>

            {error && (
                <div className="mt-4 p-3 rounded-lg bg-destructive/10 border border-destructive/20 flex items-center gap-3 text-destructive">
                    <X className="w-4 h-4 cursor-pointer" onClick={() => setError(null)} />
                    <p className="text-sm font-medium">{error}</p>
                </div>
            )}
        </div>
    );
}
