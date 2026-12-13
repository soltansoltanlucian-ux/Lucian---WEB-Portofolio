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
        initial={shouldReduceMotion ? false : { opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: shouldReduceMotion ? 0 : 0.38, ease: [0.23, 1, 0.32, 1] }}
        className="mb-8 grid grid-cols-1 items-end gap-4 md:mb-10 md:grid-cols-12 md:gap-10"
      >
        <h2 className="font-display text-[clamp(2rem,4vw,3.5rem)] font-bold uppercase leading-none tracking-[-0.055em] text-[#F2F0EC] md:col-span-5 [text-wrap:balance]">Services</h2>
        <p className="max-w-prose text-sm leading-[1.7] text-[#9B9994] md:col-span-7 sm:text-[15px]">
          Focused design services for products, packaging, websites, and promotional visuals.
        </p>
      </motion.div>

      <div className="divide-y divide-[#26262A] border-t border-[#26262A]">
        {services.filter((service) => service.available).map((service, index) => (
          <motion.article
            key={service.id}
            initial={shouldReduceMotion ? false : { opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: shouldReduceMotion ? 0 : index * 0.035, duration: shouldReduceMotion ? 0 : 0.3, ease: [0.23, 1, 0.32, 1] }}
            className="grid grid-cols-1 items-start gap-4 py-6 md:grid-cols-12 md:gap-6 lg:gap-8 lg:py-8"
          >
            <div className="flex flex-col gap-2 md:col-span-4">
              <p className="font-display text-[10px] font-semibold uppercase tracking-[0.16em] text-[#7D7C77]">{String(service.id).padStart(2, "0")}</p>
              <h3 className="font-display text-base font-bold uppercase leading-snug tracking-[-0.025em] text-[#F2F0EC] sm:text-lg">{service.title}</h3>
              <div className="flex flex-col gap-1 text-xs font-medium leading-relaxed tabular-nums text-[#9B9994]">
                {service.price && <p>{service.price} · Delivery {service.delivery}</p>}
                {service.priceDetails && <>
                  {service.priceDetails.map((price) => <p key={price}>{price}</p>)}
                  <p>Delivery · {service.delivery}</p>
                </>}
              </div>
            </div>

            <div className="flex flex-col gap-3 md:col-span-6">
              <p className="text-[14px] leading-[1.75] text-[#C8C5BE] [text-wrap:pretty]">{service.description}</p>
              <details className="group/details">
                <summary className="inline-flex min-h-10 cursor-pointer list-none items-center gap-2 text-xs font-semibold text-[#9B9994] transition-colors duration-150 hover:text-[#F2F0EC] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F2F0EC] [&::-webkit-details-marker]:hidden">
                  Scope details
                  <svg width="12" height="12" viewBox="0 0 12 12" fill="none" className="transition-transform duration-150 group-open/details:rotate-180" aria-hidden="true"><path d="m2 4.5 4 4 4-4" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round" /></svg>
                </summary>
                <ul className="mt-1 space-y-2 border-l border-[#4F4E4A] pl-4 text-xs leading-[1.7] text-[#9B9994]">
                  {service.scope.map((detail) => <li key={detail} className="relative before:absolute before:-left-[9px] before:top-[0.7em] before:h-1 before:w-1 before:rounded-full before:bg-[#9B9994]">{detail}</li>)}
                </ul>
              </details>
            </div>

            <div className="md:col-span-2 md:flex md:justify-end">
              <button
                type="button"
                onClick={() => onNavigate("contact", service.title)}
                className="inline-flex min-h-11 w-fit items-center gap-2 rounded-full border border-[#4F4E4A] px-4 text-[11px] font-semibold text-[#F2F0EC] transition-colors duration-150 hover:border-[#F2F0EC] hover:bg-[#1C1C20] active:scale-[0.96] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F2F0EC]"
              >
                Get a Quote
                <svg width="15" height="15" viewBox="0 0 16 16" fill="none" aria-hidden="true"><path d="M4 12 12 4M5 4h7v7" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round" /></svg>
              </button>
            </div>
          </motion.article>
        ))}

        {services.filter((service) => !service.available).map((service) => (
          <div key={service.id} className="grid grid-cols-1 items-center gap-2 py-4 md:grid-cols-12 md:gap-6">
            <h3 className="font-display text-sm font-bold uppercase tracking-[-0.02em] text-[#7D7C77] md:col-span-4">{service.title}</h3>
            <p className="text-xs font-medium text-[#7D7C77] md:col-span-8">Currently unavailable</p>
          </div>
        ))}
      </div>
    </div>
  );
}
