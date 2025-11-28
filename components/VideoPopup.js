'use client';

import { useEffect } from 'react';
import { X } from 'lucide-react';

export default function VideoPopup({ vimeoId, title, onClose }) {

    // Close on Escape key
    useEffect(() => {
        const handleEscape = (e) => {
            if (e.key === 'Escape') onClose();
        };
        window.addEventListener('keydown', handleEscape);
        return () => window.removeEventListener('keydown', handleEscape);
    }, [onClose]);

    // Prevent body scroll when popup is open
    useEffect(() => {
        document.body.style.overflow = 'hidden';
        return () => {
            document.body.style.overflow = 'unset';
        };
    }, []);

    return (
        <div
            className="fixed inset-0 z-[100] bg-black/90 flex items-center justify-center p-4 animate-fadeIn"
            onClick={onClose}
        >
            <div
                className="relative w-full max-w-5xl aspect-video"
                onClick={(e) => e.stopPropagation()}
            >
                {/* Close Button */}
                <button
                    onClick={onClose}
                    className="absolute -top-12 cursor-pointer right-0 text-white hover:text-[#CECECE] transition-colors z-10"
                    aria-label="Close video"
                >
                    <X size={32} />
                </button>

                {/* Video */}
                <iframe
                    src={`https://player.vimeo.com/video/${vimeoId}?autoplay=1`}
                    className="w-full h-full rounded-lg"
                    allow="autoplay; fullscreen; picture-in-picture"
                    allowFullScreen
                    title={title}
                />
            </div>
        </div>
    );
}