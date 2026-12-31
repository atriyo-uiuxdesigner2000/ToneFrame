import React from 'react';

const ENABLE_AD_SLOTS = false;

interface AdSlotProps {
  slotId: string;
  placement: 'below-results' | 'above-faq';
}

export const AdSlot: React.FC<AdSlotProps> = ({ slotId, placement }) => {
  if (!ENABLE_AD_SLOTS) {
    return null;
  }

  return (
    <aside
      aria-label="Advertisement"
      data-ad-slot={slotId}
      data-ad-placement={placement}
      className="my-8 mx-auto w-full max-w-4xl min-h-[100px] sm:min-h-[120px] flex items-center justify-center border border-[#E7E3DA] bg-[#F5F2EB] rounded-xl text-xs text-zinc-500"
    >
      <span>Sponsored Placement</span>
    </aside>
  );
};
