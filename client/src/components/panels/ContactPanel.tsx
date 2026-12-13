import { motion, useReducedMotion } from "framer-motion";
import { useState, useEffect } from "react";
import { toast } from "sonner";
import { sendContactEmail } from "@/lib/email";
import TurnstileWidget from "@/components/TurnstileWidget";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";

interface ContactPanelProps {
  preselectedService?: string;
  onClearService?: () => void;
}

const socialLinks = [
  { name: "Telegram", handle: "@Lucian_SL", url: "https://t.me/Lucian_SL" },
  { name: "Instagram", handle: "@luci_4n", url: "https://www.instagram.com/luci_4n" },
  { name: "LinkedIn", handle: "Lucian Soltan", url: "https://www.linkedin.com/in/lucian-soltan-4b3173261" },
];

export default function ContactPanel({ preselectedService, onClearService }: ContactPanelProps) {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    company: "",
    projectType: "",
    budget: "",
    description: "",
  });
  const [sending, setSending] = useState(false);
  const [turnstileToken, setTurnstileToken] = useState("");
  const [turnstileResetKey, setTurnstileResetKey] = useState(0);
  const shouldReduceMotion = useReducedMotion();

  useEffect(() => {
    if (preselectedService) {
      setFormData((previous) => ({ ...previous, projectType: preselectedService }));
      onClearService?.();
    }
  }, [preselectedService, onClearService]);

  const handleSubmit = async (event: React.FormEvent) => {
    event.preventDefault();
    if (sending || !turnstileToken) {
      toast.error("Please complete the spam protection check before sending.");
      return;
    }
    setSending(true);

    try {
      const result = await sendContactEmail({ ...formData, turnstileToken });
      if (result.success) {
        toast.success(result.message);
        setFormData({ name: "", email: "", company: "", projectType: "", budget: "", description: "" });
      } else {
        toast.error(result.message);
      }
    } catch (error) {
      console.error("Error sending message:", error);
      toast.error("Something went wrong. Please try again or email directly.");
    } finally {
      setSending(false);
      setTurnstileToken("");
      setTurnstileResetKey((key) => key + 1);
    }
  };

  const handleChange = (event: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    setFormData((previous) => ({ ...previous, [event.target.name]: event.target.value }));
  };

  const fieldClass = "min-h-12 w-full rounded-sm border border-[#26262A] bg-[#141417] px-4 py-3 text-sm text-[#F2F0EC] transition-colors duration-150 placeholder:text-[#7D7C77] focus:border-[#9B9994] focus:outline-none";
  const labelClass = "mb-2 block text-[11px] font-semibold text-[#F2F0EC]";

  return (
    <div className="grid grid-cols-1 items-start gap-8 md:grid-cols-12 md:gap-10 lg:gap-14">
      <motion.div
        initial={shouldReduceMotion ? false : { opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: shouldReduceMotion ? 0 : 0.36, ease: [0.23, 1, 0.32, 1] }}
        className="flex flex-col gap-6 md:col-span-5 lg:gap-8"
      >
        <div>
          <h2 className="font-display text-[clamp(2rem,4vw,3.5rem)] font-bold uppercase leading-none tracking-[-0.055em] text-[#F2F0EC] [text-wrap:balance]">Let&apos;s Work Together</h2>
          <p className="mt-4 max-w-prose text-sm leading-[1.75] text-[#9B9994] sm:text-[15px]">
            Every great project begins with a conversation. Tell me about your vision and let&apos;s create something exceptional together.
          </p>
        </div>
        <ul className="max-w-md border-t border-[#26262A]">
          {socialLinks.map((link) => (
            <li key={link.name}>
              <a
                href={link.url}
                target="_blank"
                rel="noopener noreferrer"
                className="flex min-h-12 items-center justify-between gap-3 border-b border-[#26262A] py-2 text-sm text-[#F2F0EC] transition-colors duration-150 hover:text-[#C8C5BE] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F2F0EC]"
              >
                <span>{link.name}</span>
                <span className="text-xs text-[#9B9994]">{link.handle}</span>
              </a>
            </li>
          ))}
        </ul>
      </motion.div>

      <motion.div
        initial={shouldReduceMotion ? false : { opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: shouldReduceMotion ? 0 : 0.05, duration: shouldReduceMotion ? 0 : 0.36, ease: [0.23, 1, 0.32, 1] }}
        className="md:col-span-7"
      >
        <form onSubmit={handleSubmit} className="grid grid-cols-1 gap-x-5 gap-y-5 sm:grid-cols-2 sm:gap-x-6 sm:gap-y-6">
          <div>
            <label htmlFor="contact-name" className={labelClass}>Name *</label>
            <input id="contact-name" type="text" name="name" value={formData.name} onChange={handleChange} required autoComplete="name" className={fieldClass} placeholder="Your name" />
          </div>
          <div>
            <label htmlFor="contact-email" className={labelClass}>Email *</label>
            <input id="contact-email" type="email" name="email" value={formData.email} onChange={handleChange} required autoComplete="email" className={fieldClass} placeholder="your@email.com" />
          </div>
          <div className="sm:col-span-2">
            <label htmlFor="contact-company" className={labelClass}>Company</label>
            <input id="contact-company" type="text" name="company" value={formData.company} onChange={handleChange} autoComplete="organization" className={fieldClass} placeholder="Your company" />
          </div>
          <div>
            <label htmlFor="contact-project-type" className={labelClass}>Project Type</label>
            <Select value={formData.projectType} onValueChange={(projectType) => setFormData((previous) => ({ ...previous, projectType }))}>
              <SelectTrigger id="contact-project-type" className={`${fieldClass} text-left [&>svg]:transition-transform [&>svg]:duration-200 data-[state=open]:border-[#5A5953] data-[state=open]:bg-[#1C1C20] data-[state=open]:[&>svg]:rotate-180`}>
                <SelectValue placeholder="Select a service" />
              </SelectTrigger>
              <SelectContent position="popper" align="start" sideOffset={8} className="z-[120] min-w-[var(--radix-select-trigger-width)] rounded-sm border-[#343438] bg-[#151517] p-1.5 text-[#F2F0EC] shadow-[0_18px_48px_rgba(0,0,0,0.55)] data-[state=open]:animate-in data-[state=open]:fade-in-0 data-[state=open]:zoom-in-95 data-[state=open]:slide-in-from-top-1 data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=closed]:zoom-out-95">
                <SelectItem value="Product Landing Page" className="min-h-10 rounded-sm px-3 text-[13px] text-[#C8C5BE] focus:bg-[#242429] focus:text-[#F2F0EC]">Product Landing Page</SelectItem>
                <SelectItem value="Label & Packaging Design" className="min-h-10 rounded-sm px-3 text-[13px] text-[#C8C5BE] focus:bg-[#242429] focus:text-[#F2F0EC]">Label &amp; Packaging Design</SelectItem>
                <SelectItem value="Advertising Posters" className="min-h-10 rounded-sm px-3 text-[13px] text-[#C8C5BE] focus:bg-[#242429] focus:text-[#F2F0EC]">Advertising Posters</SelectItem>
                <SelectItem value="Other" className="min-h-10 rounded-sm px-3 text-[13px] text-[#C8C5BE] focus:bg-[#242429] focus:text-[#F2F0EC]">Other</SelectItem>
              </SelectContent>
            </Select>
          </div>
          <div>
            <label htmlFor="contact-budget" className={labelClass}>Budget</label>
            <Select value={formData.budget} onValueChange={(budget) => setFormData((previous) => ({ ...previous, budget }))}>
              <SelectTrigger id="contact-budget" className={`${fieldClass} text-left [&>svg]:transition-transform [&>svg]:duration-200 data-[state=open]:border-[#5A5953] data-[state=open]:bg-[#1C1C20] data-[state=open]:[&>svg]:rotate-180`}>
                <SelectValue placeholder="Select budget range" />
              </SelectTrigger>
              <SelectContent position="popper" align="start" sideOffset={8} className="z-[120] min-w-[var(--radix-select-trigger-width)] rounded-sm border-[#343438] bg-[#151517] p-1.5 text-[#F2F0EC] shadow-[0_18px_48px_rgba(0,0,0,0.55)] data-[state=open]:animate-in data-[state=open]:fade-in-0 data-[state=open]:zoom-in-95 data-[state=open]:slide-in-from-top-1 data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=closed]:zoom-out-95">
                <SelectItem value="under-1500" className="min-h-10 rounded-sm px-3 text-[13px] text-[#C8C5BE] focus:bg-[#242429] focus:text-[#F2F0EC]">Under MDL 1,500</SelectItem>
                <SelectItem value="1500-3500" className="min-h-10 rounded-sm px-3 text-[13px] text-[#C8C5BE] focus:bg-[#242429] focus:text-[#F2F0EC]">MDL 1,500 - 3,500</SelectItem>
                <SelectItem value="3500-6500" className="min-h-10 rounded-sm px-3 text-[13px] text-[#C8C5BE] focus:bg-[#242429] focus:text-[#F2F0EC]">MDL 3,500 - 6,500</SelectItem>
                <SelectItem value="6500-10000" className="min-h-10 rounded-sm px-3 text-[13px] text-[#C8C5BE] focus:bg-[#242429] focus:text-[#F2F0EC]">MDL 6,500 - 10,000</SelectItem>
                <SelectItem value="10000+" className="min-h-10 rounded-sm px-3 text-[13px] text-[#C8C5BE] focus:bg-[#242429] focus:text-[#F2F0EC]">MDL 10,000+</SelectItem>
              </SelectContent>
            </Select>
          </div>
          <div className="sm:col-span-2">
            <label htmlFor="contact-description" className={labelClass}>Project Description *</label>
            <textarea id="contact-description" name="description" value={formData.description} onChange={handleChange} rows={5} required className={`${fieldClass} min-h-36 resize-y`} placeholder="Tell me about your project, goals, and timeline..." />
          </div>
          <div className="sm:col-span-2" aria-label="Email spam protection">
            <TurnstileWidget onTokenChange={setTurnstileToken} resetKey={turnstileResetKey} />
          </div>
          <div className="sm:col-span-2">
            <button
              type="submit"
              disabled={sending || !turnstileToken}
              className="inline-flex min-h-11 items-center gap-2 rounded-full border border-[#4F4E4A] px-5 text-[13px] font-semibold text-[#F2F0EC] transition-colors duration-150 hover:border-[#F2F0EC] hover:bg-[#1C1C20] active:scale-[0.96] disabled:cursor-not-allowed disabled:opacity-60 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F2F0EC]"
            >
              {sending ? (
                <>
                  <svg className="h-4 w-4 animate-spin" viewBox="0 0 24 24" fill="none" aria-hidden="true"><circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" /><path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 0 1 8-8V0C5.373 0 0 5.373 0 12h4z" /></svg>
                  Sending...
                </>
              ) : (
                <>
                  Send Message
                  <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true"><path d="M4 12 12 4M5 4h7v7" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" /></svg>
                </>
              )}
            </button>
          </div>
          <p className="border-t border-[#26262A] pt-4 text-xs leading-relaxed text-[#7D7C77] sm:col-span-2">
            Your message will be sent securely to the email address configured for this form. Average response time: &lt; 9 hours.
          </p>
        </form>
      </motion.div>
    </div>
  );
}
