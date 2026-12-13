import { motion, useReducedMotion } from "framer-motion";

interface AboutPanelProps {
  onNavigate: () => void;
}

export default function AboutPanel({ onNavigate }: AboutPanelProps) {
  const shouldReduceMotion = useReducedMotion();
  const enter = {
    initial: shouldReduceMotion ? false : { opacity: 0, y: 10 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: shouldReduceMotion ? 0 : 0.38, ease: [0.23, 1, 0.32, 1] as const },
  };
  const skills = ["Product Landing Pages", "Label & Packaging Design", "Advertising Posters"];

  return (
    <div className="grid grid-cols-1 items-start gap-8 md:grid-cols-12 md:gap-10 lg:gap-14">
      <motion.div {...enter} className="flex flex-col gap-7 md:col-span-5 lg:gap-9">
        <h2 className="max-w-[19ch] font-display text-[clamp(1.65rem,3vw,2.2rem)] font-bold uppercase leading-[1.16] tracking-[-0.045em] text-[#F2F0EC] [text-wrap:balance]">
          Good design should make a product easier to understand and the next step clear.
        </h2>
        <button
          type="button"
          onClick={onNavigate}
          className="inline-flex min-h-11 w-fit items-center gap-2 rounded-full border border-[#4F4E4A] px-5 py-2 text-[13px] font-semibold text-[#F2F0EC] transition-colors duration-150 hover:border-[#F2F0EC] hover:bg-[#1C1C20] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F2F0EC]"
        >
          Start a Project
          <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true"><path d="M4 12 12 4M5 4h7v7" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" /></svg>
        </button>
      </motion.div>

      <motion.div {...enter} transition={{ ...enter.transition, delay: shouldReduceMotion ? 0 : 0.06 }} className="flex max-w-prose flex-col gap-5 md:col-span-7 lg:pt-1">
        <p className="text-[15px] leading-[1.75] text-[#F2F0EC] [text-wrap:pretty] sm:text-base">
          I’m Lucian Soltan, a designer with 3+ years of experience working in <strong className="font-semibold">Figma</strong>. I design and build simple, mobile-responsive product landing pages, and create original labels, packaging, and advertising posters for products and small brands.
        </p>
        <p className="text-[14px] leading-[1.8] text-[#9B9994] [text-wrap:pretty] sm:text-[15px]">
          My focus is clear product presentation, thoughtful visual hierarchy, and practical designs that help visitors understand the product and know what to do next. Product landing pages can guide visitors to contact or order through Instagram or WhatsApp; they are not complex online stores or custom software products.
        </p>
        <div className="mt-2 border-t border-[#26262A] pt-4">
          <p className="mb-3 text-[10px] font-semibold uppercase tracking-[0.14em] text-[#9B9994]">Skills &amp; Expertise</p>
          <ul className="flex flex-wrap gap-x-5 gap-y-2" aria-label="Skills and expertise">
            {skills.map((skill) => (
              <li key={skill} className="text-xs text-[#C8C5BE]">{skill}</li>
            ))}
          </ul>
        </div>
      </motion.div>
    </div>
  );
}
