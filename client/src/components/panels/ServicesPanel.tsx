import { motion, useReducedMotion } from "framer-motion";
import type { SectionId } from "../Sidebar";

interface Service {
  id: number;
  title: string;
  description: string;
  price?: string;
  priceDetails?: string[];
  delivery?: string;
  scope: string[];
  available: boolean;
}

const services: Service[] = [
  {
    id: 1,
    title: "Product Landing Page",
    description: "Design and build of a simple, mobile-responsive website that presents one product clearly and guides visitors to contact or order through Instagram or WhatsApp.",
    price: "MDL 6,500+",
    delivery: "7–10 days",
    scope: [
      "One page for one product",
      "Up to five content sections",
      "Responsive design for mobile and desktop",
      "One simple contact or order call to action",
      "Client provides the final product information, copy, and photographs",
      "Domain, paid hosting, e-commerce, payment processing, complex backend features, and advanced integrations are not included; these can be discussed separately",
    ],
    available: true,
  },
  {
    id: 2,
    title: "Label & Packaging Design",
    description: "Original visual design for a product label or packaging, developed to present the product clearly and consistently.",
    priceDetails: ["Label only: MDL 1,500+", "Label + packaging: MDL 3,500+"],
    delivery: "7–12 days",
    scope: [
      "One product or SKU",
      "One initial visual direction",
      "Up to two rounds of revisions",
      "Presentation mockup included",
      "Client supplies product information and the package dimensions or dieline",
      "Printing and physical production are not included",
      "Print-ready technical files are included only if agreed in advance and based on the printer’s specifications",
    ],
    available: true,
  },
  {
    id: 3,
    title: "Advertising Posters",
    description: "Original poster designs for products, offers, launches, and local promotions, created in Figma.",
    priceDetails: ["1 poster: MDL 500+", "Set of 3: MDL 1,200+"],
    delivery: "1 poster: 2–3 days · 3 posters: 4–6 days",
    scope: [
      "One round of minor revisions",
      "Client supplies or approves the final copy, product details, and photographs",
      "Use client-supplied or properly licensed visual assets; do not use AI-generated imagery in client deliverables",
      "Story-size adaptations, photography, extensive copywriting, printing, and additional revisions are quoted separately",
      "Delivery starts after all required content and the project deposit are received",
    ],
    available: true,
  },
  { id: 4, title: "UI/UX Design", description: "Interface and user-flow design for apps and digital products, including clickable Figma prototypes.", scope: [], available: false },
  { id: 5, title: "Social Media Design", description: "Visual templates and design systems for consistent social media content.", scope: [], available: false },
];

interface ServicesPanelProps {
  onNavigate: (section: SectionId, service?: string) => void;
}

export default function ServicesPanel({ onNavigate }: ServicesPanelProps) {
  const shouldReduceMotion = useReducedMotion();

  return (
    <div>
      <motion.div
        initial={shouldReduceMotion ? false : { opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: shouldReduceMotion ? 0 : 0.45, ease: [0.23, 1, 0.32, 1] }}
        className="mb-10 sm:mb-12"
      >
        <span className="mb-5 block text-[11px] font-medium uppercase tracking-[0.2em] text-[#4F7CFF]">03 / What I do</span>
        <h2 className="text-4xl font-semibold tracking-[-0.055em] text-[#F2F0EC] [text-wrap:balance] sm:text-5xl lg:text-6xl">Services</h2>
        <p className="mt-4 max-w-xl text-sm leading-relaxed text-[#AAA8A2] sm:text-base">
          Focused design services for products, packaging, websites, and promotional visuals.
        </p>
      </motion.div>

      <div className="grid grid-cols-1 border-l border-t border-white/[0.13] sm:grid-cols-2 xl:grid-cols-3">
        {services.map((service, index) => (
          <motion.article
            key={service.id}
            initial={shouldReduceMotion ? false : { opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: shouldReduceMotion ? 0 : index * 0.045, duration: shouldReduceMotion ? 0 : 0.35, ease: [0.23, 1, 0.32, 1] }}
            className={`group relative flex flex-col border-b border-r border-white/[0.13] bg-[#0a0b0c]/90 p-5 transition-colors duration-200 sm:p-6 lg:p-7 ${service.available ? "hover:bg-[#101112]" : ""}`}
          >
            <div className="mb-6 flex items-start justify-between gap-3">
              <span className="text-[10px] font-medium tracking-[0.17em] text-[#A8B9FF]">{String(service.id).padStart(2, "0")}</span>
              {!service.available && (
                <span className="rounded-full border border-white/[0.15] px-2.5 py-1 text-[9px] font-medium uppercase tracking-[0.12em] text-[#AAA8A2]">Currently unavailable</span>
              )}
            </div>

            <h3 className="text-lg font-medium leading-snug tracking-[-0.02em] text-[#F2F0EC] sm:text-xl">{service.title}</h3>
            <p className="mt-3 text-[13px] leading-[1.7] text-[#AAA8A2]">{service.description}</p>

            {service.available ? (
              <>
                <div className="mt-6 grid grid-cols-[minmax(0,1.25fr)_minmax(0,1fr)] gap-3 border-y border-white/[0.12] py-4">
                  <div className="min-w-0">
                    <span className="block text-[9px] font-medium uppercase tracking-[0.16em] text-[#92918C]">Price</span>
                    {service.price && <p className="mt-1 text-[13px] font-medium leading-snug text-[#F2F0EC]">{service.price}</p>}
                    {service.priceDetails?.map((price) => <p key={price} className="mt-1 text-[12px] font-medium leading-snug text-[#F2F0EC]">{price}</p>)}
                  </div>
                  <div className="min-w-0 border-l border-white/[0.12] pl-3">
                    <span className="block text-[9px] font-medium uppercase tracking-[0.16em] text-[#92918C]">Delivery</span>
                    <p className="mt-1 text-[12px] font-medium leading-snug text-[#F2F0EC]">{service.delivery}</p>
                  </div>
                </div>

                <details className="group/details mt-4">
                  <summary className="flex min-h-11 cursor-pointer list-none items-center gap-2 text-[11px] font-medium text-[#C4C2BC] transition-colors duration-200 hover:text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#4F7CFF] [&::-webkit-details-marker]:hidden">
                    Scope details
                    <svg width="12" height="12" viewBox="0 0 12 12" fill="none" className="transition-transform duration-200 group-open/details:rotate-180" aria-hidden="true"><path d="m2 4.5 4 4 4-4" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round" /></svg>
                  </summary>
                  <ul className="space-y-2 border-l border-white/[0.15] pb-1 pl-4 text-[11px] leading-[1.65] text-[#AAA8A2]">
                    {service.scope.map((detail) => <li key={detail} className="relative before:absolute before:-left-[9px] before:top-[0.65em] before:h-1 before:w-1 before:rounded-full before:bg-[#A8B9FF]">{detail}</li>)}
                  </ul>
                </details>

                <button
                  type="button"
                  onClick={() => onNavigate("contact", service.title)}
                  className="mt-auto inline-flex min-h-11 w-fit items-center gap-2 pt-5 text-xs font-medium text-[#C4C2BC] transition-colors duration-200 hover:text-[#A8B9FF] active:scale-[0.96] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#4F7CFF]"
                >
                  Get a Quote
                  <svg width="14" height="14" viewBox="0 0 16 16" fill="none" className="transition-transform duration-200 group-hover:translate-x-1"><path d="M3 8h10M9 4l4 4-4 4" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round" /></svg>
                </button>
              </>
            ) : (
              <p className="mt-auto border-t border-white/[0.12] pt-4 text-[11px] leading-relaxed text-[#92918C]">This service is not currently accepting new projects.</p>
            )}
          </motion.article>
        ))}
      </div>
    </div>
  );
}
