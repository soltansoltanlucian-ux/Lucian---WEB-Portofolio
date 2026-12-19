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

export default function Sidebar({ activeSection, onNavigate }: SidebarProps) {
  const desktopNav = (
    <>
      {navItems.map((item) => (
        <button
          key={item.id}
          type="button"
          onClick={() => onNavigate(item.id)}
          aria-current={activeSection === item.id ? "location" : undefined}
          className={`relative inline-flex min-h-11 items-center border-b px-2 text-[13px] font-medium transition-colors duration-150 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F2F0EC] lg:px-2.5 ${
            activeSection === item.id
              ? "border-[#F2F0EC] text-[#F2F0EC]"
              : "border-transparent text-[#9B9994] hover:border-[#4F4E4A] hover:text-[#F2F0EC]"
          }`}
        >
          {item.label}
        </button>
      ))}
    </>
  );

  return (
    <header className="sticky top-0 z-50 border-b border-[#26262A] bg-[#0D0D0F]/95 backdrop-blur-md">
      <div className="mx-auto flex min-h-14 w-full max-w-7xl items-center justify-between gap-6 px-5 sm:px-8 xl:px-10">
        <button
          type="button"
          onClick={() => onNavigate("home")}
          className="inline-flex min-h-11 shrink-0 items-center gap-2.5 rounded-sm font-display text-[15px] font-bold uppercase tracking-[-0.025em] text-[#F2F0EC] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F2F0EC] sm:text-base"
          aria-label="Lucian Soltan — Home"
        >
          <svg aria-hidden="true" focusable="false" className="h-9 w-9 shrink-0" viewBox="0 0 48 48" fill="#82B989">
            <g transform="translate(4.2 6) scale(0.037) translate(-424 -485)">
              <path d="M424 485h322l131 542-453 339V485z" />
              <path d="M855 485h641v180l-531 226-110-61z" />
              <path d="M766 1288l290-232 440-8v386H766z" />
            </g>
          </svg>
          <span>LUCIAN SOLTAN</span>
        </button>
        <nav aria-label="Primary navigation" className="hidden items-center gap-3 md:flex lg:gap-5">
          {desktopNav}
        </nav>
      </div>
      <nav aria-label="Primary mobile navigation" className="grid grid-cols-3 gap-x-1 px-5 pb-1 md:hidden sm:px-8">
        {navItems.map((item) => (
          <button
            key={item.id}
            type="button"
            onClick={() => onNavigate(item.id)}
            aria-current={activeSection === item.id ? "location" : undefined}
            className={`inline-flex min-h-10 items-center justify-center border-b px-1 text-[13px] font-medium transition-colors duration-150 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F2F0EC] ${
              activeSection === item.id
                ? "border-[#F2F0EC] text-[#F2F0EC]"
                : "border-transparent text-[#9B9994] hover:text-[#F2F0EC]"
            }`}
          >
            {item.label}
          </button>
        ))}
      </nav>
    </header>
  );
}
