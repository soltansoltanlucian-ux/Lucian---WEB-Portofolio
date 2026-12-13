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
    offset: ["start start", "end end"],
  });

  const imageScale = useTransform(
    scrollYProgress,
    [0, 0.65, 1],
    shouldReduceMotion ? [1, 1, 1] : [1, 1.06, 1.14],
  );
  const imageY = useTransform(
    scrollYProgress,
    [0, 1],
    shouldReduceMotion ? ["0%", "0%"] : ["0%", "-4%"],
  );
  const imageOpacity = useTransform(
    scrollYProgress,
    [0, 0.76, 1],
    shouldReduceMotion ? [1, 1, 1] : [1, 1, 0],
  );
  const veilOpacity = useTransform(
    scrollYProgress,
    [0, 0.68, 0.92, 1],
    shouldReduceMotion ? [0, 0, 0, 0] : [0, 0.08, 0.88, 1],
  );
  const helloY = useTransform(
    scrollYProgress,
    [0, 0.64, 0.9],
    shouldReduceMotion ? [0, 0, 0] : [0, -6, -16],
  );
  const nameY = useTransform(
    scrollYProgress,
    [0, 0.64, 0.9],
    shouldReduceMotion ? [0, 0, 0] : [0, 5, 12],
  );
  const titleOpacity = useTransform(
    scrollYProgress,
    [0, 0.76, 1],
    shouldReduceMotion ? [1, 1, 1] : [1, 1, 0],
  );
  const titleScale = useTransform(
    scrollYProgress,
    [0, 1],
    shouldReduceMotion ? [1, 1] : [1, 0.96],
  );

  return (
    <div className="relative pb-8 sm:pb-10 lg:pb-12">
      <section
        ref={heroRef}
        aria-labelledby="home-title"
        data-reduced-motion={shouldReduceMotion ? "true" : "false"}
        className="home-hero-stage relative left-1/2 -ml-[50vw] w-screen bg-[#0D0D0F]"
      >
        <div className="home-hero-sticky relative overflow-hidden bg-[#0D0D0F]">
          <motion.div
            aria-hidden="true"
            className="absolute inset-0 will-change-transform"
            style={{ scale: imageScale, y: imageY, opacity: imageOpacity }}
          >
            <img
              src="/manus-storage/hero_misty_mountains.webp"
              alt=""
              fetchPriority="high"
              decoding="async"
              className="h-full w-full object-cover object-[center_58%] brightness-[0.78] saturate-[0.72] sm:object-center"
            />
          </motion.div>
          <div aria-hidden="true" className="pointer-events-none absolute inset-0 bg-[linear-gradient(180deg,rgba(13,13,15,0.22)_0%,rgba(13,13,15,0.08)_34%,rgba(13,13,15,0.38)_72%,rgba(13,13,15,0.68)_100%)]" />
          <div aria-hidden="true" className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(13,13,15,0.1)_0%,rgba(13,13,15,0.28)_100%)]" />
          <motion.div aria-hidden="true" className="pointer-events-none absolute inset-0 bg-[#0D0D0F]" style={{ opacity: veilOpacity }} />

          <div className="relative z-10 flex h-full items-center justify-center px-5 sm:px-8 lg:px-10">
            <motion.h1
              id="home-title"
              initial={shouldReduceMotion ? false : { opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: shouldReduceMotion ? 0 : 0.55, ease: [0.23, 1, 0.32, 1] }}
              style={{ scale: titleScale, opacity: titleOpacity }}
              className="flex max-w-[16ch] flex-col items-center gap-[0.62em] text-center font-display text-[clamp(2.35rem,7.2vw,6.75rem)] font-extrabold uppercase leading-[0.98] tracking-[-0.045em] text-[#F2F0EC] [text-wrap:balance]"
            >
              <motion.span className="block" style={{ y: helloY }}>HELLO</motion.span>
              <motion.span className="block" style={{ y: nameY }}>I AM LUCIAN</motion.span>
            </motion.h1>
          </div>
        </div>
        {/* Background photo by Christopher Politano, via Unsplash: https://unsplash.com/photos/misty-mountain-range-with-green-valleys-and-dark-forests-v2Cfw2xDtcU */}
      </section>

      <motion.h2
        initial={shouldReduceMotion ? false : { opacity: 0, x: -16 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true, amount: 0.25 }}
        transition={{ duration: shouldReduceMotion ? 0 : 0.38, ease: [0.23, 1, 0.32, 1] }}
        className="mb-5 mt-6 font-display text-[clamp(1.5rem,3vw,2.35rem)] font-bold tracking-[-0.045em] text-[#F2F0EC] sm:mb-7 sm:mt-8"
      >
        Brand &amp; Digital Designer
      </motion.h2>

      <div className="mb-10 mt-4 grid grid-cols-2 items-start gap-3 sm:mb-14 sm:mt-5 sm:gap-5 md:grid-cols-3 lg:mb-16 lg:mt-6 lg:gap-6">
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
          className="max-w-2xl text-[14px] leading-[1.9] text-[#C8C5BE] [text-wrap:pretty] md:col-span-7 sm:text-base"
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
