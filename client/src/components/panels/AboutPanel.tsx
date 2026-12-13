import { motion, useReducedMotion } from "framer-motion";

export default function AboutPanel() {
  const shouldReduceMotion = useReducedMotion();
  const skills = [
    "Product Landing Pages",
    "Label & Packaging Design",
    "Advertising Posters",
  ];

  return (
    <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-16">
      <motion.div
        initial={shouldReduceMotion ? false : { opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: shouldReduceMotion ? 0 : 0.45, ease: [0.23, 1, 0.32, 1] }}
        className="lg:col-span-7"
      >
        <div className="mb-10">
          <span className="mb-5 block text-[11px] font-medium uppercase tracking-[0.2em] text-[#4F7CFF]">01 / About</span>
          <h2 className="text-4xl font-semibold tracking-[-0.055em] text-[#F2F0EC] [text-wrap:balance] sm:text-5xl lg:text-6xl">About</h2>
        </div>
        <p className="max-w-2xl text-[15px] leading-[1.8] text-[#AAA8A2] sm:text-base lg:text-lg">
          I’m Lucian Soltan, a designer with 3+ years of experience working in <strong className="font-medium text-[#F2F0EC]">Figma</strong>. I design and build simple, mobile-responsive product landing pages, and create original labels, packaging, and advertising posters for products and small brands.
        </p>
        <p className="mt-5 max-w-2xl text-[15px] leading-[1.8] text-[#AAA8A2] sm:text-base lg:text-lg">
          My focus is clear product presentation, thoughtful visual hierarchy, and practical designs that help visitors understand the product and know what to do next. Product landing pages can guide visitors to contact or order through Instagram or WhatsApp; they are not complex online stores or custom software products.
        </p>

        <blockquote className="mt-9 max-w-2xl border-l border-[#4F7CFF] pl-5 sm:pl-6">
          <span className="block text-[10px] font-medium uppercase tracking-[0.18em] text-[#92918C]">Design Philosophy</span>
          <p className="mt-2 text-base font-medium leading-relaxed text-[#F2F0EC] sm:text-lg">“Good design should make a product easier to understand and the next step clear.”</p>
        </blockquote>

        <div className="mt-9">
          <p className="mb-3 text-[10px] font-medium uppercase tracking-[0.18em] text-[#92918C]">Skills &amp; Expertise</p>
          <div className="flex flex-wrap gap-2.5">
            {skills.map((skill, index) => (
              <motion.span
                key={skill}
                initial={shouldReduceMotion ? false : { opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: shouldReduceMotion ? 0 : 0.16 + index * 0.045, duration: shouldReduceMotion ? 0 : 0.3 }}
                className="rounded-sm border border-white/[0.14] px-3.5 py-2 text-[11px] font-medium text-[#C2C0BA] transition-colors duration-200 hover:border-white/35 hover:text-[#F2F0EC]"
              >
                {skill}
              </motion.span>
            ))}
          </div>
        </div>
      </motion.div>

      <motion.figure
        initial={shouldReduceMotion ? false : { opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: shouldReduceMotion ? 0 : 0.5, delay: shouldReduceMotion ? 0 : 0.08, ease: [0.23, 1, 0.32, 1] }}
        className="group relative min-h-[390px] overflow-hidden rounded-sm border border-white/[0.1] bg-[#101311] lg:col-span-5 lg:min-h-[560px]"
      >
        <img
          src="/manus-storage/fern-leaves.webp"
          alt="Close-up of dark green fern leaves, used here as a botanical visual accent."
          loading="lazy"
          className="absolute inset-0 h-full w-full object-cover object-center transition-transform duration-700 ease-[cubic-bezier(0.23,1,0.32,1)] group-hover:scale-[1.025]"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#08090a]/95 via-[#08090a]/12 to-[#08090a]/5" />
        <figcaption className="absolute inset-x-0 bottom-0 p-5 sm:p-7">
          <div className="rounded-sm border border-white/[0.12] bg-[#08090a]/80 px-4 py-5 backdrop-blur-md sm:px-5">
            <div className="grid grid-cols-3 text-center">
              <div>
                <span className="block text-2xl font-semibold leading-none text-[#F2F0EC] sm:text-3xl">3+</span>
                <span className="mt-2 block text-[9px] font-medium uppercase tracking-[0.12em] text-[#AAA8A2] sm:text-[10px]">Years Exp.</span>
              </div>
              <div className="border-x border-white/[0.13]">
                <span className="block text-2xl font-semibold leading-none text-[#F2F0EC] sm:text-3xl">15</span>
                <span className="mt-2 block text-[9px] font-medium uppercase tracking-[0.12em] text-[#AAA8A2] sm:text-[10px]">Projects</span>
              </div>
              <div>
                <span className="block text-2xl font-semibold leading-none text-[#F2F0EC] sm:text-3xl">7+</span>
                <span className="mt-2 block text-[9px] font-medium uppercase tracking-[0.12em] text-[#AAA8A2] sm:text-[10px]">Clients</span>
              </div>
            </div>
          </div>
        </figcaption>
      </motion.figure>
    </div>
  );
}
