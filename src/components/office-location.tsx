"use client";

import React from "react";

interface ActionPillButtonProps {
  href: string;
  label: string;
  external?: boolean;
  className?: string;
}

const ActionPillButton = ({
  href,
  label,
  external = false,
  className = "w-full sm:w-auto shrink-0",
}: ActionPillButtonProps) => (
  <a
    href={href}
    target={external ? "_blank" : undefined}
    rel={external ? "noopener noreferrer" : undefined}
    aria-label={label}
    className={`relative inline-flex items-center justify-between h-[48px] md:h-[50px] 2xl:h-[54px] rounded-full bg-gradient-to-b from-[#ffa479] to-[#de5e18] overflow-hidden shadow-[0px_6px_16px_rgba(222,94,24,0.35)] hover:shadow-[0px_8px_20px_rgba(222,94,24,0.5)] transition-all group cursor-pointer ${className}`}
  >
    {/* Inner Left Pill with right shadow */}
    <span className="flex-1 sm:flex-none h-full px-3.5 md:px-4 2xl:px-5 rounded-full bg-gradient-to-b from-[#ffa479] to-[#de5e18] drop-shadow-[4px_0px_6px_rgba(0,0,0,0.25)] flex items-center justify-center gap-[5px] md:gap-[6px] transform group-hover:translate-x-[3px] transition-transform duration-300 z-10">
      <span className="w-[7px] h-[7px] 2xl:w-[8px] 2xl:h-[8px] rounded-full bg-[#00ff00] shrink-0 shadow-[0_0_8px_#00ff00] animate-pulse" />
      <span className="font-medium text-[13px] md:text-[13.5px] 2xl:text-[15px] text-white tracking-tight whitespace-nowrap">
        {label}
      </span>
    </span>

    {/* Right Arrow Icon */}
    <span className="pl-2.5 pr-3 md:pl-3 md:pr-3.5 2xl:pl-3.5 2xl:pr-4 flex items-center justify-center transform group-hover:translate-x-[3px] transition-transform duration-300 z-0 shrink-0">
      <svg
        className="w-[16px] h-[16px] md:w-[17px] md:h-[17px] 2xl:w-[19px] 2xl:h-[19px] text-white"
        fill="none"
        stroke="currentColor"
        strokeWidth={1.5}
        viewBox="0 0 24 24"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
      >
        <path strokeLinecap="round" strokeLinejoin="round" d="M17.25 8.25L21 12m0 0l-3.75 3.75M21 12H3" />
      </svg>
    </span>
  </a>
);

const MAP_EMBED_URL =
  "https://www.google.com/maps/embed?origin=mfe&pb=!1m3!2m1!1s28.439158,77.0909696!6i16";

const OfficeMapEmbed = React.memo(function OfficeMapEmbed() {
  return (
    <iframe
      src={MAP_EMBED_URL}
      allowFullScreen
      referrerPolicy="no-referrer-when-downgrade"
      title="Southern Edge Marketing Location"
      className="absolute inset-0 block w-full h-full border-0"
    />
  );
});

export const OfficeLocation = () => {
  const mapShareUrl = "https://share.google/93z22o6RCevNs5X8T";

  return (
    <section className="w-full max-w-[1400px] mx-auto mt-4 mb-16 md:mb-20">
      <div className="w-full rounded-[32px] border-4 border-[#432d1c]/10 bg-white p-3.5 sm:p-4 md:p-6 shadow-[0_12px_40px_rgba(0,0,0,0.03)] grid grid-cols-1 xl:grid-cols-12 gap-6 items-stretch">
        {/* Left Information Card */}
        <div className="xl:col-span-7 bg-[#f2decc]/30 rounded-[24px] p-5 sm:p-6 md:p-8 flex flex-col justify-between">
          <div>
            {/* Location Icon Badge */}
            <div className="w-12 h-12 rounded-2xl bg-[#fef3c7] flex items-center justify-center text-[#d97706] mb-6">
              <svg
                className="w-6 h-6"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" />
                <circle cx="12" cy="10" r="3" />
              </svg>
            </div>

            {/* Heading */}
            <h2 className="text-[28px] md:text-[34px] font-bold text-black tracking-tight leading-tight mb-4">
              Visit Our Office
            </h2>

            {/* Description */}
            <p className="text-[15px] md:text-[16px] text-black/70 leading-relaxed mb-8">
              Southern Edge Marketing is located in Gurgaon, Haryana. Drop by for a consultation or reach out to schedule an appointment.
            </p>

            {/* Office Address */}
            <div className="mb-6">
              <h3 className="text-[15px] font-bold text-black mb-1.5">Office Address</h3>
              <p className="text-[15px] text-black/75 leading-relaxed">
                Sector 57, Sushant Lok 2, Gurugram, Haryana 122011
              </p>
            </div>

            {/* Phone */}
            <div className="mb-6">
              <h3 className="text-[15px] font-bold text-black mb-1.5">Phone</h3>
              <a href="tel:+918700901769" className="text-[15px] text-[#de5e18] font-semibold hover:underline">
                +91 87009 01769
              </a>
            </div>

            {/* Office Hours */}
            <div className="mb-8">
              <h3 className="text-[15px] font-bold text-black mb-1.5">Office Hours</h3>
              <p className="text-[15px] text-black/75 leading-relaxed">
                Monday – Saturday: 10:00 AM – 7:00 PM
              </p>
            </div>
          </div>

          {/* Action Buttons: Call, WhatsApp, Directions */}
          <div className="flex flex-wrap sm:flex-nowrap items-center gap-2.5 2xl:gap-3">
            <a
              href="tel:+918700901769"
              aria-label="Call +91 87009 01769"
              title="Call +91 87009 01769"
              className="flex items-center justify-center size-[48px] md:size-[50px] 2xl:size-[54px] shrink-0 rounded-full bg-gradient-to-b from-[#ffa479] to-[#de5e18] text-white shadow-[0px_6px_16px_rgba(222,94,24,0.35)] hover:shadow-[0px_8px_20px_rgba(222,94,24,0.5)] active:scale-95 transition-all"
            >
              <svg className="w-[18px] h-[18px] md:w-[20px] md:h-[20px]" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                <path d="M6.6 10.8a15.2 15.2 0 0 0 6.6 6.6l2.2-2.2c.3-.3.7-.4 1-.2 1.1.4 2.3.6 3.6.6.6 0 1 .4 1 1V20c0 .6-.4 1-1 1A17 17 0 0 1 3 4c0-.6.4-1 1-1h3.5c.6 0 1 .4 1 1 0 1.3.2 2.5.6 3.6.1.3 0 .7-.2 1l-2.3 2.2z" />
              </svg>
            </a>
            <ActionPillButton
              href="https://wa.me/918700901769"
              label="WhatsApp Us"
              external
              className="flex-1 sm:flex-none sm:w-auto sm:shrink-0"
            />
            <ActionPillButton href={mapShareUrl} label="Get Directions" external />
          </div>
        </div>

        {/* Right Map Container */}
        <div className="xl:col-span-5 bg-white rounded-[24px] overflow-hidden border border-black/10 relative isolate flex flex-col">
          {/* Info Card: stacked cleanly above map on mobile, floating overlay on md+ */}
          <div className="relative z-10 w-full bg-white p-4 border-b border-black/10 md:border md:border-black/10 md:absolute md:top-4 md:left-4 md:w-auto md:max-w-[300px] md:bg-white/95 md:backdrop-blur-sm md:rounded-xl md:p-3.5 md:shadow-md pointer-events-auto">
            <h4 className="font-bold text-[14px] text-black tracking-tight leading-tight uppercase">
              Southern Edge Marketing
            </h4>
            <p className="text-[12px] text-black/70 mt-1 leading-snug">
              Block G, Sushant Lok 2, Sector 57, Gurugram, Haryana 122011
            </p>
            <div className="flex items-center gap-1.5 mt-2 text-[12px] text-black/80 font-medium">
              <span>5.0</span>
              <span className="text-amber-500">★★★★★</span>
              <span className="text-black/50">(Google Reviews)</span>
            </div>
            <div className="mt-3 flex items-center gap-2">
              <a
                href={mapShareUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-[12px] font-semibold text-white bg-[#1a73e8] hover:bg-[#1557b0] px-3 py-1.5 rounded-md transition-colors shadow-sm"
              >
                <span>Open in Maps</span>
                <svg className="w-3.5 h-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6" />
                  <polyline points="15 3 21 3 21 9" />
                  <line x1="10" y1="14" x2="21" y2="3" />
                </svg>
              </a>
              <a
                href={mapShareUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-8 h-8 rounded-full bg-[#1a73e8]/10 hover:bg-[#1a73e8]/20 text-[#1a73e8] flex items-center justify-center transition-colors"
                title="Directions"
              >
                <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <polygon points="3 11 22 2 13 21 11 13 3 11" />
                </svg>
              </a>
            </div>
          </div>

          {/* Interactive Google Map Wrapper: explicit height guarantees full 100% map rendering on mobile & desktop */}
          <div className="relative w-full h-[340px] sm:h-[380px] md:h-[440px] xl:h-auto xl:flex-grow xl:min-h-[480px] bg-[#ebe6dc]">
            <OfficeMapEmbed />
          </div>
        </div>
      </div>
    </section>
  );
};
