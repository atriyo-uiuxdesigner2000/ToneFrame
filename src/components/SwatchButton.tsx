import React, { useState } from 'react';
import { Check, Copy } from 'lucide-react';

interface SwatchButtonProps {
  name: string;
  hex: string;
  cue?: string;
  compact?: boolean;
}

export const SwatchButton: React.FC<SwatchButtonProps> = ({ name, hex, cue, compact = false }) => {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      if (navigator.clipboard && navigator.clipboard.writeText) {
        await navigator.clipboard.writeText(hex.toUpperCase());
      } else {
        const textarea = document.createElement('textarea');
        textarea.value = hex.toUpperCase();
        textarea.style.position = 'fixed';
        textarea.style.opacity = '0';
        document.body.appendChild(textarea);
        textarea.select();
        document.execCommand('copy');
        document.body.removeChild(textarea);
      }
      setCopied(true);
      setTimeout(() => setCopied(false), 1600);
    } catch {
      setCopied(true);
      setTimeout(() => setCopied(false), 1600);
    }
  };

  return (
    <button
      type="button"
      onClick={handleCopy}
      aria-label={`Copy ${name} hex code ${hex}`}
      className="group text-left w-full rounded-xl border border-[#E5E0D8] bg-white hover:border-[#B45309]/50 transition-all duration-150 overflow-hidden focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B45309]"
    >
      <div
        className={`${compact ? 'h-14' : 'h-20'} w-full relative border-b border-black/5`}
        style={{ backgroundColor: hex }}
      >
        <span
          className={`absolute bottom-2 right-2 inline-flex items-center gap-1 px-2 py-0.5 rounded-md text-[11px] font-medium transition-opacity duration-150 ${
            copied
              ? 'bg-[#18181B] text-white opacity-100'
              : 'bg-white/90 text-[#18181B] opacity-0 group-hover:opacity-100'
          }`}
        >
          {copied ? (
            <>
              <Check className="w-3 h-3" />
              Copied!
            </>
          ) : (
            <>
              <Copy className="w-3 h-3" />
              Copy
            </>
          )}
        </span>
      </div>
      <div className="p-3">
        <div className="flex items-center justify-between gap-2">
          <span className="text-sm font-semibold text-[#18181B] truncate">{name}</span>
        </div>
        <div className="mt-0.5 flex items-center justify-between gap-2">
          <span className="font-mono-code text-xs text-zinc-500">
            {copied ? 'Copied!' : hex.toUpperCase()}
          </span>
        </div>
        {cue && <p className="mt-1.5 text-xs text-zinc-600 leading-snug">{cue}</p>}
      </div>
    </button>
  );
};
