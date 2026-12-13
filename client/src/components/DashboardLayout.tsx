import { useState, useCallback, useEffect } from "react";
import { useReducedMotion } from "framer-motion";
import type { ReactElement } from "react";
import Sidebar, { type SectionId } from "./Sidebar";
import HomePanel from "./panels/HomePanel";
import AboutPanel from "./panels/AboutPanel";
import WorkPanel from "./panels/WorkPanel";
import ServicesPanel from "./panels/ServicesPanel";
import ProcessPanel from "./panels/ProcessPanel";
import ContactPanel from "./panels/ContactPanel";

function BotanicalBackdrop() {
  const foliage = "/manus-storage/fern-leaves.webp";
  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-0 z-0 overflow-hidden">
      <img
        src={foliage}
        alt=""
        className="botanical-ribbon botanical-ribbon-left absolute -left-12 top-[5rem] h-[42rem] w-32 object-cover opacity-55 sm:-left-8 sm:w-44"
        style={{ clipPath: "polygon(37% 0,69% 2%,96% 8%,79% 12%,49% 17%,39% 22%,57% 27%,89% 32%,100% 37%,79% 41%,47% 46%,35% 52%,52% 57%,83% 63%,95% 68%,73% 73%,48% 78%,39% 84%,59% 89%,86% 94%,100% 98%,72% 100%,0 100%,0 0)" }}
      />
      <img
        src={foliage}
        alt=""
        className="botanical-ribbon botanical-ribbon-right absolute -right-14 top-[31%] h-[47rem] w-36 object-cover opacity-45 sm:-right-10 sm:w-48"
        style={{ clipPath: "polygon(28% 0,61% 2%,91% 7%,100% 12%,72% 17%,48% 21%,39% 26%,58% 31%,84% 36%,97% 41%,71% 47%,43% 52%,33% 57%,55% 62%,86% 67%,100% 72%,76% 77%,50% 82%,41% 87%,61% 92%,90% 97%,74% 100%,0 100%,0 0)" }}
      />
      <img
        src={foliage}
        alt=""
        className="botanical-ribbon botanical-ribbon-left absolute -left-10 top-[69%] h-[39rem] w-32 object-cover opacity-40 sm:-left-6 sm:w-40"
        style={{ clipPath: "polygon(42% 0,73% 3%,100% 9%,79% 14%,50% 18%,37% 23%,58% 29%,87% 34%,97% 40%,72% 45%,46% 51%,34% 57%,56% 62%,88% 68%,100% 74%,74% 80%,49% 85%,40% 91%,64% 96%,84% 100%,0 100%,0 0)" }}
      />
    </div>
  );
}

export default function DashboardLayout() {
  const [activeSection, setActiveSection] = useState<SectionId>("home");
  const [selectedService, setSelectedService] = useState<string | undefined>(undefined);
  const shouldReduceMotion = useReducedMotion();

  const handleNavigate = useCallback((section: SectionId, service?: string) => {
    setActiveSection(section);
    if (service) setSelectedService(service);
    document.getElementById(section)?.scrollIntoView({
      behavior: shouldReduceMotion ? "auto" : "smooth",
      block: "start",
    });
  }, [shouldReduceMotion]);

  useEffect(() => {
    const targets = Array.from(document.querySelectorAll<HTMLElement>("[data-portfolio-section]"));
    if (!targets.length) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const current = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top)[0];
        const id = current?.target.getAttribute("data-portfolio-section") as SectionId | null;
        if (id) setActiveSection(id);
      },
      { rootMargin: "-22% 0px -66% 0px", threshold: 0 },
    );

    targets.forEach((target) => observer.observe(target));
    return () => observer.disconnect();
  }, []);

  const panels: Record<SectionId, ReactElement> = {
    home: <HomePanel onNavigate={handleNavigate} />,
    about: <AboutPanel />,
    work: <WorkPanel />,
    services: <ServicesPanel onNavigate={handleNavigate} />,
    process: <ProcessPanel />,
    contact: (
      <ContactPanel
        preselectedService={selectedService}
        onClearService={() => setSelectedService(undefined)}
      />
    ),
  };

  const orderedSections: { id: SectionId; content: ReactElement }[] = [
    { id: "home", content: panels.home },
    { id: "about", content: panels.about },
    { id: "work", content: panels.work },
    { id: "services", content: panels.services },
    { id: "process", content: panels.process },
    { id: "contact", content: panels.contact },
  ];

  return (
    <div className="relative min-h-screen overflow-x-clip bg-[#08090a] text-[#F2F0EC]">
      <a href="#main-content" className="skip-link">Skip to content</a>
      <BotanicalBackdrop />
      <div className="relative z-10">
        <Sidebar activeSection={activeSection} onNavigate={handleNavigate} />
        <main id="main-content" tabIndex={-1} className="mx-auto w-full max-w-7xl px-4 sm:px-7 lg:px-10">
          {orderedSections.map((section, index) => (
            <section
              key={section.id}
              id={section.id}
              data-portfolio-section={section.id}
              aria-label={section.id === "home" ? "Introduction" : undefined}
              className={`portfolio-section ${index === 0 ? "flex min-h-[calc(100svh-8rem)] items-center py-16 sm:py-20" : "border-t border-white/[0.09] py-20 sm:py-24 lg:py-28"}`}
            >
              <div className="relative z-10 w-full">{section.content}</div>
            </section>
          ))}
          <footer className="flex flex-col gap-3 border-t border-white/[0.09] py-7 text-xs text-[#92918C] sm:flex-row sm:items-center sm:justify-between">
            <span>© {new Date().getFullYear()} Soltan Lucian</span>
            <button
              type="button"
              onClick={() => handleNavigate("home")}
              className="flex min-h-11 w-fit items-center gap-2 text-left transition-colors duration-200 hover:text-[#F2F0EC] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#4F7CFF]"
            >
              Back to top
              <svg width="14" height="14" viewBox="0 0 16 16" fill="none" aria-hidden="true"><path d="M8 13V3M4 7l4-4 4 4" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" /></svg>
            </button>
          </footer>
        </main>
      </div>
    </div>
  );
}
