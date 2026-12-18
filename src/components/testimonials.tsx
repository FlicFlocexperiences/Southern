"use client";

import React, { useEffect, useRef, useState } from "react";

const GOOGLE_REVIEWS_URL =
  "https://www.google.com/maps/place/Southern+Edge+Marketing/@28.4256901,77.0852786,17z/data=!4m8!3m7!1s0x390d2370bc13c721:0xe1dbe643eff457b4!8m2!3d28.4256901!4d77.0878535!9m1!1b1!16s%2Fg%2F11nvbgstfr";

interface GoogleReview {
  quote: string;
  name: string;
  role: string;
  rating: number;
  avatar: string;
  initials: string;
}

const googleReviews: GoogleReview[] = [
  {
    quote:
      "I was running meta ads from a long time but was not getting results , but things changed when someone suggested me Southern Edge marketing , they are the best out there for marketing..",
    name: "Hardek Ailawadi",
    role: "Local Guide · 29 Google Reviews",
    rating: 5,
    avatar:
      "https://lh3.googleusercontent.com/a-/ALV-UjW3zR6xpGOujLLlwjCW9D6xhfm0R5nyFGQp1G4n-Mp8gU7I3FspoQ=s160-c-rp-mo-ba12-br100",
    initials: "HA",
  },
  {
    quote:
      "Had a really great experience with Southern Edge Marketing. The office has a very clean, professional and peaceful environment, and the overall setup is really well maintained. The staff was friendly and cooperative, and everything was handled professionally. Definitely a place that gives a very positive first impression. Highly recommended!",
    name: "Jashan Sarao",
    role: "Verified Google Review",
    rating: 5,
    avatar:
      "https://lh3.googleusercontent.com/a-/ALV-UjW9l6BdW5-LG5LoWbBp57fCVlCs-cHJvq6KUewKn3yr91js2SDq=s160-c-rp-mo-br100",
    initials: "JS",
  },
  {
    quote:
      "Someone suggested them to me for Seo and after working with them for 3 months i can tell you they are the best.",
    name: "Sara",
    role: "Verified Google Review · 4 Reviews",
    rating: 5,
    avatar:
      "https://lh3.googleusercontent.com/a-/ALV-UjVI38IeXwABqf87IFawmod1_L3yZ4M2gaC5nMUWsobL86nX4oHcYw=s160-c-rp-mo-br100",
    initials: "S",
  },
  {
    quote:
      "Good service for SEO and online marketing. Very responsive and supportive throughout the project.",
    name: "Jashan Mokha",
    role: "Verified Google Review",
    rating: 5,
    avatar:
      "https://lh3.googleusercontent.com/a-/ALV-UjWnp3Y6BkM6eIV2W20F6h9XGQfUFCWyiyElW9ceag8tcm969Zc7=s160-c-rp-mo-br100",
    initials: "JM",
  },
];

const GoogleGIcon = ({ className = "w-5 h-5" }: { className?: string }) => (
  <svg className={className} viewBox="0 0 24 24" aria-hidden="true">
    <path
      fill="#4285F4"
      d="M23.745 12.27c0-.79-.07-1.54-.19-2.27h-11.3v4.51h6.47c-.29 1.48-1.14 2.73-2.4 3.58v3h3.86c2.26-2.09 3.56-5.17 3.56-8.82z"
    />
    <path
      fill="#34A853"
      d="M12.255 24c3.24 0 5.95-1.08 7.93-2.91l-3.86-3c-1.08.72-2.45 1.16-4.07 1.16-3.13 0-5.78-2.11-6.73-4.96h-3.98v3.09C3.515 21.3 7.565 24 12.255 24z"
    />
    <path
      fill="#FBBC05"
      d="M5.525 14.29c-.25-.72-.38-1.49-.38-2.29s.14-1.57.38-2.29V6.62h-3.98a11.86 11.86 0 0 0 0 10.76l3.98-3.09z"
    />
    <path
      fill="#EA4335"
      d="M12.255 4.75c1.77 0 3.35.61 4.6 1.8l3.42-3.42C18.205 1.19 15.495 0 12.255 0c-4.69 0-8.74 2.7-10.71 6.62l3.98 3.09c.95-2.85 3.6-4.96 6.73-4.96z"
    />
  </svg>
);

const StarRow = ({ count = 5, size = "w-4 h-4" }: { count?: number; size?: string }) => (
  <div className="flex items-center gap-0.5" aria-label={`${count} out of 5 stars`}>
    {Array.from({ length: count }).map((_, i) => (
      <svg key={i} className={`${size} text-[#FBBC04]`} viewBox="0 0 20 20" fill="currentColor" aria-hidden="true">
        <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
      </svg>
    ))}
  </div>
);

const ArrowLeftIcon = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <line x1="19" y1="12" x2="5" y2="12" />
    <polyline points="12 19 5 12 12 5" />
  </svg>
);

const ArrowRightIcon = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <line x1="5" y1="12" x2="19" y2="12" />
    <polyline points="12 5 19 12 12 19" />
  </svg>
);

export const Testimonials = () => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [failedAvatars, setFailedAvatars] = useState<Record<string, boolean>>({});
  const trackRef = useRef<HTMLDivElement>(null);
  const ignoreScrollUntilRef = useRef(0);

  const goTo = (index: number) => {
    const wrapped = (index + googleReviews.length) % googleReviews.length;
    setCurrentIndex(wrapped);
    const track = trackRef.current;
    const slide = track?.children[wrapped] as HTMLElement | undefined;
    if (track && slide) {
      ignoreScrollUntilRef.current = Date.now() + 500;
      track.scrollTo({ left: slide.offsetLeft, behavior: "smooth" });
    }
  };

  const prev = () => goTo(currentIndex - 1);
  const next = () => goTo(currentIndex + 1);

  const handleScroll = () => {
    if (Date.now() < ignoreScrollUntilRef.current) return;
    const track = trackRef.current;
    if (!track) return;
    let closestIdx = 0;
    let minDiff = Infinity;
    for (let i = 0; i < track.children.length; i++) {
      const child = track.children[i] as HTMLElement;
      const diff = Math.abs(child.offsetLeft - track.scrollLeft);
      if (diff < minDiff) {
        minDiff = diff;
        closestIdx = i;
      }
    }
    if (closestIdx !== currentIndex) {
      setCurrentIndex(closestIdx);
    }
  };

  useEffect(() => {
    const onResize = () => {
      const track = trackRef.current;
      const slide = track?.children[currentIndex] as HTMLElement | undefined;
      if (track && slide) {
        track.scrollTo({ left: slide.offsetLeft, behavior: "auto" });
      }
    };
    window.addEventListener("resize", onResize);
    return () => window.removeEventListener("resize", onResize);
  }, [currentIndex]);

  return (
    <section className="w-full bg-[#f2decc] py-16 md:py-24 px-6 md:px-10 lg:px-[90px] flex flex-col items-center relative z-10">
      <div className="w-full max-w-[1280px] flex flex-col items-center">
        
        {/* Section Pill Label */}
        <p className="font-medium text-[20px] lg:text-[24px] mb-4 tracking-wide text-center">
          <span className="text-[#de5e18]">[</span>
          <span className="text-black mx-2 uppercase">GOOGLE REVIEWS</span>
          <span className="text-[#de5e18]">]</span>
        </p>

        {/* Section Heading */}
        <h2 className="text-[48px] sm:text-[64px] md:text-[80px] lg:text-[100px] font-bold text-black leading-[0.95] tracking-tight uppercase mb-6 md:mb-8 text-center">
          WHAT PEOPLE SAY
        </h2>

        {/* Google Rating Summary Pill */}
        <a
          href={GOOGLE_REVIEWS_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex flex-wrap items-center justify-center gap-2.5 bg-white/90 hover:bg-white border border-black/10 rounded-full px-5 py-2.5 mb-10 md:mb-12 shadow-sm hover:shadow-md transition-all group"
        >
          <GoogleGIcon className="w-5 h-5 shrink-0" />
          <span className="text-[16px] font-bold text-[#0f0f0f]">4.9</span>
          <StarRow count={5} size="w-4 h-4" />
          <span className="text-[14px] text-black/65 font-medium">
            Based on 26 Google reviews
          </span>
          <svg
            className="w-3.5 h-3.5 text-black/45 group-hover:text-[#de5e18] group-hover:translate-x-0.5 transition-all"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2.2"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
          >
            <path d="M7 17L17 7M17 7H7M17 7v10" />
          </svg>
        </a>

        {/* Testimonial Card */}
        <div className="w-full max-w-[1100px] bg-white rounded-[28px] md:rounded-[36px] py-8 md:py-12 lg:py-14 border border-black/5 shadow-[0_10px_40px_rgba(0,0,0,0.03)] flex flex-col justify-between relative overflow-hidden transition-all duration-300">
          {/* Subtle Quote Watermark (top-right on desktop) */}
          <div className="hidden md:block absolute top-8 right-10 text-black/[0.06] select-none pointer-events-none">
            <svg width="48" height="48" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
              <path d="M14.017 21v-7.391c0-5.704 3.731-9.57 8.983-10.609l.995 2.151c-2.432.917-3.995 3.638-3.995 5.849h4v10h-9.983zm-14.017 0v-7.391c0-5.704 3.748-9.57 9-10.609l.996 2.151c-2.433.917-3.996 3.638-3.996 5.849h3.983v10h-9.983z" />
            </svg>
          </div>
          
          {/* Swipeable Review Track (native touch scroll-snap on mobile, smooth slide on arrows) */}
          <div
            ref={trackRef}
            onScroll={handleScroll}
            className="w-full flex overflow-x-auto md:overflow-x-hidden snap-x snap-mandatory scrollbar-none mb-8 md:mb-12"
            role="region"
            aria-roledescription="carousel"
            aria-label="Google client reviews"
          >
            {googleReviews.map((review) => {
              const avatarFailed = !!failedAvatars[review.name];
              return (
                <div
                  key={review.name}
                  className="w-full shrink-0 snap-center snap-always px-8 md:px-12 lg:px-14"
                >
                  <div className="grid grid-cols-1 md:grid-cols-12 gap-8 md:gap-12 items-start md:items-center md:h-full">
                    {/* Left: Author Info */}
                    <div className="md:col-span-5 flex md:flex-col items-center md:items-start gap-4 md:gap-5 border-b md:border-b-0 md:border-r border-black/5 pb-6 md:pb-0 md:pr-8">
                      <div className="w-[72px] h-[72px] md:w-[84px] md:h-[84px] rounded-full overflow-hidden shrink-0 border-2 border-white shadow-md bg-[#f2decc] flex items-center justify-center">
                        {avatarFailed ? (
                          <span className="text-[22px] md:text-[26px] font-bold text-[#de5e18] select-none">
                            {review.initials}
                          </span>
                        ) : (
                          <img
                            src={review.avatar}
                            alt={review.name}
                            width={84}
                            height={84}
                            referrerPolicy="no-referrer"
                            onError={() =>
                              setFailedAvatars((prevMap) => ({ ...prevMap, [review.name]: true }))
                            }
                            className="w-full h-full object-cover"
                          />
                        )}
                      </div>
                      <div className="flex flex-col text-left">
                        <h3 className="text-[22px] md:text-[26px] font-bold text-[#0f0f0f] leading-tight">
                          {review.name}
                        </h3>
                        <p className="text-[14px] md:text-[15px] text-black/60 font-medium mt-1">
                          {review.role}
                        </p>
                        <div className="flex items-center gap-2 mt-2.5">
                          <StarRow count={review.rating} size="w-4 h-4" />
                          <span className="inline-flex items-center gap-1 text-[12px] font-semibold text-black/50">
                            <GoogleGIcon className="w-3.5 h-3.5" />
                            Google
                          </span>
                        </div>
                      </div>
                    </div>

                    {/* Right: Quote Text */}
                    <div className="md:col-span-7 flex flex-col justify-center min-h-[140px] md:min-h-[180px]">
                      <p className="text-[19px] md:text-[23px] lg:text-[26px] font-normal leading-[1.45] text-[#1a1a1a] tracking-tight">
                        “{review.quote}”
                      </p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Mobile Swipe Dots */}
          <div className="flex md:hidden items-center justify-center gap-2 mb-6 px-8" aria-label="Select review">
            {googleReviews.map((review, idx) => (
              <button
                key={review.name}
                type="button"
                onClick={() => goTo(idx)}
                aria-label={`Show review by ${review.name}`}
                aria-current={idx === currentIndex ? "true" : undefined}
                className={`h-2 rounded-full transition-all duration-300 cursor-pointer ${
                  idx === currentIndex ? "w-6 bg-[#de5e18]" : "w-2 bg-black/15"
                }`}
              />
            ))}
          </div>

          {/* Bottom Bar Controls: Left & Right Arrows on Corners */}
          <div className="w-full px-6 sm:px-8 md:px-12 lg:px-14">
            <div className="w-full flex items-center justify-between gap-3 pt-6 border-t border-black/5">
              {/* Left Corner: Previous Arrow */}
              <button
                type="button"
                onClick={prev}
                className="w-[46px] h-[46px] md:w-[50px] md:h-[50px] shrink-0 rounded-full border border-black/15 flex items-center justify-center text-black hover:bg-[#de5e18] hover:border-[#de5e18] hover:text-white transition-all duration-300 cursor-pointer shadow-sm active:scale-95"
                aria-label="Previous Review"
              >
                <ArrowLeftIcon />
              </button>

              {/* Center: Counter & Google Link */}
              <div className="flex flex-col sm:flex-row items-center justify-center gap-1 sm:gap-3 text-center">
                <span className="text-[14px] md:text-[16px] font-semibold text-black/45 font-mono">
                  {currentIndex + 1} of {googleReviews.length}
                </span>
                <span className="hidden sm:inline text-black/15" aria-hidden="true">•</span>
                <a
                  href={GOOGLE_REVIEWS_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-[13px] md:text-[14px] font-semibold text-[#de5e18] hover:underline whitespace-nowrap"
                >
                  <span>View all on Google</span>
                  <svg
                    className="w-3.5 h-3.5"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2.2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                  >
                    <path d="M7 17L17 7M17 7H7M17 7v10" />
                  </svg>
                </a>
              </div>

              {/* Right Corner: Next Arrow */}
              <button
                type="button"
                onClick={next}
                className="w-[46px] h-[46px] md:w-[50px] md:h-[50px] shrink-0 rounded-full border border-black/15 flex items-center justify-center text-black hover:bg-[#de5e18] hover:border-[#de5e18] hover:text-white transition-all duration-300 cursor-pointer shadow-sm active:scale-95"
                aria-label="Next Review"
              >
                <ArrowRightIcon />
              </button>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
};
