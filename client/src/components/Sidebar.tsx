import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { useEffect, useRef, useState, type ReactElement } from "react";

export type SectionId = "home" | "about" | "work" | "services" | "process" | "contact";

interface SidebarProps {
  activeSection: SectionId;
  onNavigate: (section: SectionId) => void;
}

const navItems: { id: SectionId; label: string }[] = [
  { id: "home", label: "Home" },
  { id: "about", label: "About" },
  { id: "work", label: "Work" },
  { id: "services", label: "Services" },
  { id: "process", label: "Process" },
  { id: "contact", label: "Contact" },
];

interface SocialData {
  id: string;
  name: string;
  handle: string;
  url: string;
  description: string;
  icon: ReactElement;
}

const socials: SocialData[] = [
  {
    id: "telegram",
    name: "Telegram",
    handle: "@Lucian_SL",
    url: "https://t.me/Lucian_SL",
    description: "Fast & direct communication",
    icon: (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M22 2L11 13M22 2l-7 20-4-9-9-4 20-7z" />
      </svg>
    ),
  },
  {
    id: "instagram",
    name: "Instagram",
    handle: "@luci_4n",
    url: "https://www.instagram.com/luci_4n",
    description: "Daily design inspiration",
    icon: (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <rect x="2" y="2" width="20" height="20" rx="5" />
        <circle cx="12" cy="12" r="5" />
        <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" />
      </svg>
    ),
  },
  {
    id: "linkedin",
    name: "LinkedIn",
    handle: "Lucian Soltan",
    url: "https://www.linkedin.com/in/lucian-soltan-4b3173261",
    description: "Professional network & career",
    icon: (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M16 8a6 6 0 016 6v7h-4v-7a2 2 0 00-4 0v7h-4v-7a6 6 0 016-6z" />
        <rect x="2" y="9" width="4" height="12" />
        <circle cx="4" cy="4" r="2" />
      </svg>
    ),
  },
];

export default function Sidebar({ activeSection, onNavigate }: SidebarProps) {
  const [isAvailable, setIsAvailable] = useState(true);
  const [activeSocial, setActiveSocial] = useState<string | null>(null);
  const socialAreaRef = useRef<HTMLDivElement>(null);
  const shouldReduceMotion = useReducedMotion();
  const activeSocialData = socials.find((social) => social.id === activeSocial);

  useEffect(() => {
    function handlePointerDown(event: PointerEvent) {
      if (socialAreaRef.current && !socialAreaRef.current.contains(event.target as Node)) {
        setActiveSocial(null);
      }
    }
    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") setActiveSocial(null);
    }

    document.addEventListener("pointerdown", handlePointerDown);
    document.addEventListener("keydown", handleKeyDown);
    return () => {
      document.removeEventListener("pointerdown", handlePointerDown);
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, []);

  return (
    <header className="sticky top-0 z-50 border-b border-white/[0.09] bg-[#08090a]/95 backdrop-blur-xl">
      <div className="mx-auto flex w-full max-w-7xl flex-wrap items-center justify-between gap-x-3 gap-y-2 px-4 py-3 sm:gap-x-7 sm:gap-y-3 sm:px-7 lg:px-10 xl:flex-nowrap xl:py-4">
        <button
          type="button"
          onClick={() => onNavigate("home")}
          className="group order-1 inline-flex min-h-11 items-center gap-2.5 rounded-sm text-left focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#4F7CFF] xl:shrink-0"
          aria-label="Soltan Lucian — Home"
        >
          <span className="flex h-8 w-8 shrink-0 items-center justify-center" aria-hidden="true">
            <svg viewBox="0 0 32 32" className="h-full w-full" fill="none">
              <path d="M4 4H8V28H4V4Z" fill="#4F7CFF" />
              <path d="M8 28H28V24H8V28Z" fill="#4F7CFF" />
            </svg>
          </span>
          <span>
            <span className="block text-[12px] font-bold tracking-[0.13em] text-[#F2F0EC] sm:text-sm">SOLTAN LUCIAN</span>
            <span className="mt-0.5 hidden text-[9px] uppercase tracking-[0.15em] text-[#92918C] sm:block sm:text-[10px]">Brand &amp; Digital Designer</span>
          </span>
        </button>

        <nav aria-label="Primary navigation" className="order-3 flex basis-full flex-nowrap justify-between gap-x-0 sm:flex-wrap sm:justify-center sm:gap-x-1 sm:gap-y-0.5 xl:order-2 xl:basis-auto xl:flex-1 xl:flex-nowrap xl:justify-center">
          {navItems.map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => onNavigate(item.id)}
              aria-current={activeSection === item.id ? "location" : undefined}
              className={`relative flex min-h-11 min-w-0 items-center justify-center rounded-sm px-1 text-[9px] font-medium uppercase tracking-[0.07em] transition-colors duration-200 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#4F7CFF] sm:min-w-[90px] sm:px-2.5 sm:text-[11px] sm:tracking-[0.15em] xl:min-w-0 xl:px-3 ${
                activeSection === item.id
                  ? "text-[#F2F0EC]"
                  : "text-[#92918C] hover:text-[#F2F0EC]"
              }`}
            >
              {item.label}
              <span
                aria-hidden="true"
                className={`absolute inset-x-3 bottom-0 h-px origin-center bg-[#4F7CFF] transition-transform duration-200 ${
                  activeSection === item.id ? "scale-x-100" : "scale-x-0"
                }`}
              />
            </button>
          ))}
        </nav>

        <div ref={socialAreaRef} className="relative order-2 ml-auto flex shrink-0 items-center gap-0.5 sm:gap-1.5 xl:order-3 xl:ml-0">
          <button
            type="button"
            onClick={() => setIsAvailable((available) => !available)}
            aria-label={isAvailable ? "Available for projects. Change status." : "Currently busy. Change status."}
            aria-pressed={isAvailable}
            className="mr-1 flex min-h-11 min-w-10 items-center justify-center gap-2 rounded-sm px-1.5 text-[10px] text-[#A5A39D] transition-colors duration-200 hover:text-[#F2F0EC] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#4F7CFF] sm:min-w-0 sm:justify-start sm:mr-2 sm:px-2"
          >
            <span className={`h-1.5 w-1.5 shrink-0 rounded-full ${isAvailable ? "bg-emerald-400" : "bg-[#686761]"}`} />
            <span className="hidden sm:inline">{isAvailable ? "Available" : "Busy"}</span>
          </button>
          {socials.map((social) => (
            <button
              key={social.id}
              type="button"
              onClick={() => setActiveSocial((current) => current === social.id ? null : social.id)}
              aria-label={`${social.name}: ${social.handle}`}
              aria-haspopup="dialog"
              aria-expanded={activeSocial === social.id}
              className={`flex h-10 w-10 items-center justify-center rounded-full border transition-colors duration-200 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#4F7CFF] sm:h-11 sm:w-11 ${
                activeSocial === social.id
                  ? "border-white/50 bg-white/[0.08] text-[#F2F0EC]"
                  : "border-white/[0.11] text-[#92918C] hover:border-white/35 hover:text-[#F2F0EC]"
              }`}
            >
              {social.icon}
            </button>
          ))}

          <AnimatePresence initial={false}>
            {activeSocialData && (
              <motion.div
                key={activeSocialData.id}
                role="dialog"
                aria-label={`${activeSocialData.name} contact details`}
                initial={shouldReduceMotion ? false : { opacity: 0, y: -4 }}
                animate={{ opacity: 1, y: 0 }}
                exit={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, y: -4 }}
                transition={{ duration: shouldReduceMotion ? 0 : 0.18, ease: [0.23, 1, 0.32, 1] }}
                className="absolute right-0 top-[calc(100%+0.75rem)] z-50 w-[min(19rem,calc(100vw-2rem))] rounded-md border border-white/10 bg-[#111211] p-4 shadow-[0_18px_60px_rgba(0,0,0,0.45)]"
              >
                <div className="flex items-center gap-3">
                  <span className="flex h-10 w-10 items-center justify-center rounded-full border border-white/10 text-[#F2F0EC]">{activeSocialData.icon}</span>
                  <span className="min-w-0 flex-1">
                    <span className="block truncate text-sm font-semibold text-[#F2F0EC]">{activeSocialData.name}</span>
                    <span className="block truncate text-xs text-[#92918C]">{activeSocialData.handle}</span>
                  </span>
                  <button
                    type="button"
                    onClick={() => setActiveSocial(null)}
                    aria-label="Close social details"
                    className="flex h-10 w-10 items-center justify-center rounded-full text-[#92918C] transition-colors hover:bg-white/[0.06] hover:text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#4F7CFF]"
                  >
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" aria-hidden="true"><path d="M18 6L6 18M6 6l12 12" /></svg>
                  </button>
                </div>
                <p className="mb-4 mt-3 text-xs leading-relaxed text-[#A5A39D]">{activeSocialData.description}</p>
                <a
                  href={activeSocialData.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex min-h-11 items-center justify-center gap-2 rounded-sm bg-[#F2F0EC] px-4 text-sm font-medium text-[#111211] transition-colors duration-200 hover:bg-white active:scale-[0.96] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#4F7CFF]"
                >
                  Follow on {activeSocialData.name}
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M14 3h7v7M10 14 21 3"/><path d="M19 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V7a2 2 0 0 1 2-2h6"/></svg>
                </a>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </header>
  );
}
