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
        initial={shouldReduceMotion ? false : { opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: shouldReduceMotion ? 0 : 0.38, ease: [0.23, 1, 0.32, 1] }}
        className="mb-8 grid grid-cols-1 items-end gap-4 md:mb-10 md:grid-cols-12 md:gap-10"
      >
        <h2 className="font-display text-[clamp(2rem,4vw,3.5rem)] font-bold uppercase leading-none tracking-[-0.055em] text-[#F2F0EC] md:col-span-5 [text-wrap:balance]">Process</h2>
        <p className="max-w-prose text-sm leading-[1.7] text-[#9B9994] md:col-span-7 sm:text-[15px]">
          A clear, collaborative process from the first conversation to final delivery.
        </p>
      </motion.div>

      <ol className="grid grid-cols-1 divide-y divide-[#26262A] border-y border-[#26262A] md:grid-cols-4 md:divide-y-0">
        {steps.map((step, index) => (
          <motion.li
            key={step.number}
            initial={shouldReduceMotion ? false : { opacity: 0, y: 7 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: shouldReduceMotion ? 0 : index * 0.04, duration: shouldReduceMotion ? 0 : 0.28, ease: [0.23, 1, 0.32, 1] }}
            className={`flex flex-col gap-3 py-5 md:pr-5 md:pt-5 lg:gap-4 lg:pr-7 ${index < steps.length - 1 ? "md:border-r md:border-[#26262A] md:mr-5 lg:mr-7" : ""}`}
          >
            <span className="font-display text-lg font-semibold tabular-nums text-[#9B9994]">{step.number}</span>
            <h3 className="font-display text-sm font-bold uppercase leading-snug tracking-[-0.02em] text-[#F2F0EC] sm:text-base">{step.title}</h3>
            <p className="max-w-prose text-[13px] leading-[1.7] text-[#9B9994] sm:text-sm">{step.description}</p>
          </motion.li>
        ))}
      </ol>
    </div>
  );
}
