import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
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
  const heroRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ["start start", "end start"],
  });

  const imageScale = useTransform(
    scrollYProgress,
    [0, 0.85, 1],
    shouldReduceMotion ? [1, 1, 1] : [1, 1.055, 1.08],
  );
  const imageOpacity = useTransform(
    scrollYProgress,
    [0, 0.8, 1],
    shouldReduceMotion ? [1, 1, 1] : [1, 0.94, 0.72],
  );
  const heroContentY = useTransform(
    scrollYProgress,
    [0, 1],
    shouldReduceMotion ? ["0%", "0%"] : ["0%", "15%"],
  );
  const heroContentOpacity = useTransform(
    scrollYProgress,
    [0, 0.72, 1],
    shouldReduceMotion ? [1, 1, 1] : [1, 0.9, 0.24],
  );

  return (
    <div className="relative">
      <section
        ref={heroRef}
        aria-labelledby="home-title"
        className="home-hero relative left-1/2 -ml-[50vw] w-screen overflow-hidden bg-[#101316]"
      >
        <motion.div
          aria-hidden="true"
          className="absolute inset-0 will-change-transform"
          style={{ scale: imageScale, opacity: imageOpacity }}
        >
          <img
            src="/manus-storage/hero_misty_mountains.webp"
            alt=""
            fetchPriority="high"
            decoding="async"
            className="h-full w-full object-cover object-[center_58%] sm:object-center"
          />
        </motion.div>
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 bg-[linear-gradient(90deg,rgba(13,13,15,0.56)_0%,rgba(13,13,15,0.28)_58%,rgba(13,13,15,0.12)_100%)]" />
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 bg-[linear-gradient(180deg,rgba(13,13,15,0.2)_0%,rgba(13,13,15,0.05)_30%,rgba(13,13,15,0.48)_72%,#0D0D0F_100%)]" />

        <motion.div
          className="relative z-10 mx-auto flex h-full w-full max-w-7xl items-end px-5 pb-16 pt-24 sm:px-8 sm:pb-20 lg:px-10 lg:pb-24"
          style={{ y: heroContentY, opacity: heroContentOpacity }}
        >
          <div className="max-w-5xl">
            <motion.p
              initial={shouldReduceMotion ? false : { opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: shouldReduceMotion ? 0 : 0.55, ease: [0.23, 1, 0.32, 1] }}
              className="mb-4 text-[11px] font-semibold uppercase tracking-[0.18em] text-white/80 sm:mb-5 sm:text-xs"
            >
              Hello, I&apos;m Lucian
            </motion.p>
            <motion.h1
              id="home-title"
              initial={shouldReduceMotion ? false : { opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: shouldReduceMotion ? 0 : 0.62, delay: shouldReduceMotion ? 0 : 0.08, ease: [0.23, 1, 0.32, 1] }}
              className="max-w-[10ch] font-display text-[clamp(3rem,8.8vw,7.5rem)] font-extrabold uppercase leading-[0.92] tracking-[-0.06em] text-[#F2F0EC] [text-wrap:balance]"
            >
              Brand &amp; Digital Designer
            </motion.h1>
          </div>
        </motion.div>

        <a
          href="https://unsplash.com/photos/misty-mountain-range-with-green-valleys-and-dark-forests-v2Cfw2xDtcU"
          target="_blank"
          rel="noreferrer"
          className="absolute bottom-5 right-5 z-20 text-[10px] text-white/65 underline decoration-white/30 underline-offset-2 transition-colors hover:text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white sm:bottom-7 sm:right-8"
        >
          Photo by Christopher Politano / Unsplash
        </a>
      </section>

      <div className="mb-10 mt-8 grid grid-cols-2 items-start gap-3 sm:mb-14 sm:mt-10 sm:gap-5 md:grid-cols-3 lg:mb-16 lg:mt-12 lg:gap-6">
        {openingImages.map((image, index) => (
          <motion.figure
            key={image.src}
            initial={shouldReduceMotion ? false : { opacity: 0, y: 18, clipPath: "inset(0 0 8% 0)" }}
            whileInView={{ opacity: 1, y: 0, clipPath: "inset(0 0 0% 0)" }}
            viewport={{ once: true, amount: 0.12 }}
            transition={{ duration: shouldReduceMotion ? 0 : 0.5, delay: shouldReduceMotion ? 0 : index * 0.07, ease: [0.23, 1, 0.32, 1] }}
            className={`overflow-hidden bg-[#141417] ${image.shape}`}
          >
            <img src={image.src} alt={image.alt} loading="lazy" decoding="async" className="block h-full w-full object-cover" />
          </motion.figure>
        ))}
      </div>

      <div className="mt-10 grid grid-cols-1 items-start gap-8 md:mt-14 md:grid-cols-12 md:gap-10 lg:mt-16 lg:gap-14">
        <motion.p
          initial={shouldReduceMotion ? false : { opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: shouldReduceMotion ? 0 : 0.44, ease: [0.23, 1, 0.32, 1] }}
          className="max-w-2xl text-[14px] leading-[1.75] text-[#C8C5BE] [text-wrap:pretty] md:col-span-7 sm:text-base"
        >
          I design and build simple, mobile-ready product landing pages that present one product clearly and guide customers to order via Instagram or WhatsApp. I also create original product labels, packaging, and advertising posters for small brands.
        </motion.p>

        <motion.div
          initial={shouldReduceMotion ? false : { opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: shouldReduceMotion ? 0 : 0.44, delay: shouldReduceMotion ? 0 : 0.06, ease: [0.23, 1, 0.32, 1] }}
          className="flex flex-col gap-6 md:col-span-5 lg:gap-7"
        >
          <button
            type="button"
            onClick={() => onNavigate("contact")}
            className="inline-flex min-h-11 w-fit items-center gap-2 rounded-full border border-[#4F4E4A] px-5 py-2 text-[13px] font-semibold text-[#F2F0EC] transition-colors duration-150 hover:border-[#F2F0EC] hover:bg-[#1C1C20] active:scale-[0.96] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F2F0EC]"
          >
            Start a Project
            <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true"><path d="M4 12 12 4M5 4h7v7" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" /></svg>
          </button>
          <dl className="grid grid-cols-3 gap-3 border-t border-[#26262A] pt-4 sm:gap-5">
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
          </dl>
        </motion.div>
      </div>
    </div>
  );
}
