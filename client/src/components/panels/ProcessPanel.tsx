import { motion, useReducedMotion } from "framer-motion";

const steps = [
  { number: "01", title: "Brief & Scope", description: "We clarify your product, audience, goals, deliverables, timeline, and the materials needed before work begins." },
  { number: "02", title: "Visual Direction", description: "I develop a clear visual direction and design the landing page, label, packaging, or poster in Figma." },
  { number: "03", title: "Review & Refinement", description: "You review the first version and share feedback. Revisions are completed according to the scope agreed for your project." },
  { number: "04", title: "Build & Delivery", description: "Product landing pages are built and checked on mobile and desktop. Poster and packaging projects are delivered in the agreed export formats, with editable Figma files when included in the project." },
];

export default function ProcessPanel() {
  const shouldReduceMotion = useReducedMotion();

  return (
    <div>
      <motion.div
        initial={shouldReduceMotion ? false : { opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: shouldReduceMotion ? 0 : 0.45, ease: [0.23, 1, 0.32, 1] }}
        className="mb-10 sm:mb-12"
      >
        <span className="mb-5 block text-[11px] font-medium uppercase tracking-[0.2em] text-[#4F7CFF]">04 / How we work</span>
        <h2 className="text-4xl font-semibold tracking-[-0.055em] text-[#F2F0EC] [text-wrap:balance] sm:text-5xl lg:text-6xl">Process</h2>
        <p className="mt-4 max-w-xl text-sm leading-relaxed text-[#AAA8A2] sm:text-base">
          A clear, collaborative process from the first conversation to final delivery.
        </p>
      </motion.div>

      <div className="grid grid-cols-1 border-l border-t border-white/[0.13] md:grid-cols-2">
        {steps.map((step, index) => (
          <motion.article
            key={step.number}
            initial={shouldReduceMotion ? false : { opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: shouldReduceMotion ? 0 : index * 0.05, duration: shouldReduceMotion ? 0 : 0.35, ease: [0.23, 1, 0.32, 1] }}
            className="min-h-48 border-b border-r border-white/[0.13] bg-[#0a0b0c]/90 p-5 sm:min-h-52 sm:p-7 lg:p-8"
          >
            <div className="mb-6 flex items-center gap-4">
              <span className="text-[11px] font-medium tracking-[0.14em] text-[#A8B9FF]">{step.number}</span>
              <span className="h-px flex-1 bg-white/[0.12]" aria-hidden="true" />
            </div>
            <h3 className="text-lg font-medium tracking-[-0.02em] text-[#F2F0EC] sm:text-xl">{step.title}</h3>
            <p className="mt-3 max-w-xl text-[13px] leading-[1.75] text-[#AAA8A2] sm:text-sm">{step.description}</p>
          </motion.article>
        ))}
      </div>
    </div>
  );
}
