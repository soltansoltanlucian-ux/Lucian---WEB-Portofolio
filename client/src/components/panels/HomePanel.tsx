import { motion, useReducedMotion } from "framer-motion";
import type { SectionId } from "../Sidebar";

interface HomePanelProps {
  onNavigate: (section: SectionId) => void;
}

export default function HomePanel({ onNavigate }: HomePanelProps) {
  const shouldReduceMotion = useReducedMotion();
  const reveal = (delay: number) => ({
    initial: shouldReduceMotion ? false : { opacity: 0, y: 16 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: shouldReduceMotion ? 0 : 0.55, delay: shouldReduceMotion ? 0 : delay, ease: [0.23, 1, 0.32, 1] as const },
  });

  return (
    <div className="relative w-full">
      <motion.div {...reveal(0)} className="mb-6 flex items-center gap-3">
        <span className="h-px w-9 bg-[#4F7CFF]" aria-hidden="true" />
        <span className="text-[11px] font-medium uppercase tracking-[0.22em] text-[#B4B2AC]">Brand &amp; Digital Designer</span>
      </motion.div>

      <motion.h1
        {...reveal(0.08)}
        className="max-w-5xl text-[clamp(4rem,11vw,9rem)] font-semibold leading-[0.82] tracking-[-0.075em] text-[#F2F0EC] [text-wrap:balance]"
      >
        <span className="block">SOLTAN</span>
        <span className="mt-2 block">LUCIAN</span>
      </motion.h1>

      <motion.p
        {...reveal(0.16)}
        className="mt-8 max-w-2xl text-[15px] leading-[1.75] text-[#AAA8A2] [text-wrap:pretty] sm:mt-10 sm:text-base lg:text-lg"
      >
        I design and build simple, mobile-ready product landing pages that present one product clearly and guide customers to order via Instagram or WhatsApp. I also create original product labels, packaging, and advertising posters for small brands.
      </motion.p>

      <motion.div {...reveal(0.24)} className="mt-9 flex flex-wrap items-center gap-x-0 gap-y-4 border-y border-white/[0.12] py-5 sm:mt-11 sm:py-6">
        <div className="min-w-[112px] pr-6 sm:min-w-[145px] sm:pr-8">
          <span className="block text-2xl font-semibold leading-none tracking-tight text-[#F2F0EC] sm:text-3xl">3+</span>
          <span className="mt-2 block text-[10px] uppercase tracking-[0.15em] text-[#92918C] sm:text-[11px]">Years Exp.</span>
        </div>
        <div className="min-w-[112px] border-l border-white/[0.12] px-6 sm:min-w-[145px] sm:px-8">
          <span className="block text-2xl font-semibold leading-none tracking-tight text-[#F2F0EC] sm:text-3xl">15</span>
          <span className="mt-2 block text-[10px] uppercase tracking-[0.15em] text-[#92918C] sm:text-[11px]">Projects</span>
        </div>
        <div className="min-w-[112px] border-l border-white/[0.12] px-6 sm:min-w-[145px] sm:px-8">
          <span className="block text-2xl font-semibold leading-none tracking-tight text-[#F2F0EC] sm:text-3xl">7+</span>
          <span className="mt-2 block text-[10px] uppercase tracking-[0.15em] text-[#92918C] sm:text-[11px]">Clients</span>
        </div>
      </motion.div>

      <motion.div {...reveal(0.32)} className="mt-8 flex flex-wrap gap-3 sm:mt-9">
        <button
          type="button"
          onClick={() => onNavigate("contact")}
          className="action-button inline-flex min-h-12 items-center gap-3 rounded-sm bg-[#F2F0EC] px-6 text-sm font-medium text-[#111211] transition-colors duration-200 hover:bg-white active:scale-[0.96] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#4F7CFF] sm:px-7"
        >
          Start a Project
          <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true"><path d="M3 8h10M9 4l4 4-4 4" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" /></svg>
        </button>
        <button
          type="button"
          onClick={() => onNavigate("work")}
          className="action-button inline-flex min-h-12 items-center gap-2 rounded-sm border border-white/20 px-6 text-sm font-medium text-[#F2F0EC] transition-colors duration-200 hover:border-white/50 hover:bg-white/[0.04] active:scale-[0.96] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#4F7CFF] sm:px-7"
        >
          View Portfolio
        </button>
      </motion.div>

      <motion.div {...reveal(0.4)} className="mt-10 flex flex-wrap gap-x-7 gap-y-2 sm:mt-12">
        {[
          { label: "About", id: "about" as SectionId },
          { label: "Services", id: "services" as SectionId },
          { label: "Process", id: "process" as SectionId },
        ].map((link) => (
          <button
            key={link.id}
            type="button"
            onClick={() => onNavigate(link.id)}
            className="inline-flex min-h-11 items-center gap-2 text-xs text-[#92918C] transition-colors duration-200 hover:text-[#F2F0EC] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#4F7CFF]"
          >
            <span className="h-px w-4 bg-[#4F7CFF]/70" aria-hidden="true" />
            {link.label}
          </button>
        ))}
      </motion.div>
    </div>
  );
}
