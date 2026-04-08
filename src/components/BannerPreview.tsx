import React from "react";
import { BannerSize } from "@/src/types";
import { AdCopy } from "@/src/services/gemini";
import { motion } from "motion/react";
import { Card } from "@/components/ui/card";

interface BannerPreviewProps {
  size: BannerSize;
  copy: AdCopy;
  imageUrl: string;
  isLoading?: boolean;
  onDownload?: () => void;
}

export const BannerPreview: React.FC<BannerPreviewProps> = ({ size, copy, imageUrl, isLoading, onDownload }) => {
  const scale = Math.min(1, 350 / size.width, 350 / size.height);

  return (
    <Card className="group overflow-hidden bg-white shadow-lg border-2 border-slate-200 relative" style={{ width: size.width, height: size.height }}>
      <div className="relative w-full h-full flex flex-col">
        {/* Download Overlay (Visible on Hover) */}
        <div className="absolute top-2 right-2 z-20 opacity-0 group-hover:opacity-100 transition-opacity">
          <button 
            onClick={(e) => {
              e.stopPropagation();
              onDownload?.();
            }}
            className="bg-white/90 hover:bg-white text-slate-900 p-1.5 rounded-md shadow-sm border border-slate-200 transition-colors"
            title="Download this size"
          >
            <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" y1="15" x2="12" y2="3"/></svg>
          </button>
        </div>

        {/* Background Image */}
        <div className="absolute inset-0 z-0">
          {imageUrl ? (
            <img
              src={imageUrl}
              alt="Product"
              className="w-full h-full object-cover"
              referrerPolicy="no-referrer"
            />
          ) : (
            <div className="w-full h-full bg-slate-100 animate-pulse" />
          )}
          <div className="absolute inset-0 bg-black/30" />
        </div>

        {/* Content Overlay */}
        <div className="relative z-10 p-4 h-full flex flex-col justify-between text-white">
          <div className="space-y-1">
            <motion.h3 
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className="font-bold leading-tight"
              style={{ fontSize: Math.max(12, size.height / 10) }}
            >
              {copy.headline}
            </motion.h3>
            <motion.p 
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              className="opacity-90 leading-snug"
              style={{ fontSize: Math.max(10, size.height / 18) }}
            >
              {copy.subheadline}
            </motion.p>
          </div>

          <motion.button
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.2 }}
            className="bg-white text-black font-bold rounded px-4 py-2 self-start hover:bg-slate-100 transition-colors"
            style={{ fontSize: Math.max(10, size.height / 20) }}
          >
            {copy.cta}
          </motion.button>
        </div>
      </div>
    </Card>
  );
};
