import { motion, useReducedMotion } from "framer-motion";
import type { SectionId } from "../Sidebar";

interface HomePanelProps {
  onNavigate: (section: SectionId) => void;
}

const openingImages = [
  { src: "/manus-storage/portfolio_agessentials.webp", alt: "AGESSENTIALS label and packaging design", shape: "col-span-2 aspect-[16/8] md:col-span-1 md:aspect-[16/10]" },
  { src: "/manus-storage/portfolio_legenda.webp", alt: "Legenda Real Estate website design", shape: "aspect-[4/3] md:aspect-square" },
  { src: "/manus-storage/portfolio_archive.webp", alt: "ARCHIVE fashion app interface design", shape: "aspect-[4/3] md:aspect-[4/5]" },
];

export default function HomePanel({ onNavigate }: HomePanelProps) {
  const shouldReduceMotion = useReducedMotion();
  const reveal = (delay: number) => ({
    initial: shouldReduceMotion ? false : { opacity: 0, y: 12 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: shouldReduceMotion ? 0 : 0.42, delay: shouldReduceMotion ? 0 : delay, ease: [0.23, 1, 0.32, 1] as const },
  });

  return (
    <div className="relative">
      <div className="mb-10 grid grid-cols-2 items-start gap-3 sm:mb-14 sm:gap-5 md:grid-cols-3 lg:mb-16 lg:gap-6">
        {openingImages.map((image, index) => (
          <motion.figure
            key={image.src}
            initial={shouldReduceMotion ? false : { opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: shouldReduceMotion ? 0 : 0.38, delay: shouldReduceMotion ? 0 : index * 0.06, ease: [0.23, 1, 0.32, 1] }}
            className={`overflow-hidden bg-[#141417] ${image.shape}`}
          >
            <img src={image.src} alt={image.alt} loading={index === 0 ? "eager" : "lazy"} className="block h-full w-full object-cover" />
          </motion.figure>
        ))}
      </div>

      <div className="grid grid-cols-1 items-end gap-8 md:grid-cols-12 md:gap-10 lg:gap-14">
        <div className="flex flex-col gap-2 md:col-span-7">
          <motion.p {...reveal(0.05)} className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[#9B9994] sm:text-xs">
            Hello, I&apos;m Lucian
          </motion.p>
          <motion.h1 {...reveal(0.1)} className="max-w-[11ch] font-display text-[clamp(2.65rem,6.3vw,5rem)] font-extrabold uppercase leading-[0.98] tracking-[-0.055em] text-[#F2F0EC] [text-wrap:balance]">
            Brand &amp; Digital Designer
          </motion.h1>
        </div>

        <div className="flex flex-col gap-6 md:col-span-5 lg:gap-7">
          <motion.p {...reveal(0.15)} className="max-w-xl text-[14px] leading-[1.75] text-[#C8C5BE] [text-wrap:pretty] sm:text-base">
            I design and build simple, mobile-ready product landing pages that present one product clearly and guide customers to order via Instagram or WhatsApp. I also create original product labels, packaging, and advertising posters for small brands.
          </motion.p>
          <motion.div {...reveal(0.2)}>
            <button
              type="button"
              onClick={() => onNavigate("contact")}
              className="inline-flex min-h-11 items-center gap-2 rounded-full border border-[#4F4E4A] px-5 py-2 text-[13px] font-semibold text-[#F2F0EC] transition-colors duration-150 hover:border-[#F2F0EC] hover:bg-[#1C1C20] active:scale-[0.96] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F2F0EC]"
            >
              Start a Project
              <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true"><path d="M4 12 12 4M5 4h7v7" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" /></svg>
            </button>
          </motion.div>
          <motion.dl {...reveal(0.25)} className="grid grid-cols-3 gap-3 border-t border-[#26262A] pt-4 sm:gap-5">
            {[
              { value: "3+", label: "Years Experience" },
              { value: "15", label: "Projects" },
              { value: "7+", label: "Clients" },
            ].map((stat) => (
              <div key={stat.label} className="flex flex-col gap-1.5">
                <dd className="font-display text-[24px] font-bold leading-tight tabular-nums text-[#F2F0EC] sm:text-[28px]">{stat.value}</dd>
                <dt className="text-[11px] leading-snug text-[#9B9994] sm:text-xs">{stat.label}</dt>
              </div>
            ))}
          </motion.dl>
        </div>
      </div>
    </div>
  );
}
