import { motion, useReducedMotion } from "framer-motion";
import { useState, useEffect } from "react";
import { toast } from "sonner";
import { sendContactEmail } from "@/lib/email";

interface ContactPanelProps {
  preselectedService?: string;
  onClearService?: () => void;
}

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
  const shouldReduceMotion = useReducedMotion();

  useEffect(() => {
    if (preselectedService) {
      setFormData((previous) => ({ ...previous, projectType: preselectedService }));
      onClearService?.();
    }
  }, [preselectedService, onClearService]);

  const handleSubmit = async (event: React.FormEvent) => {
    event.preventDefault();
    setSending(true);

    try {
      const result = await sendContactEmail(formData);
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
    }
  };

  const handleChange = (event: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    setFormData((previous) => ({ ...previous, [event.target.name]: event.target.value }));
  };

  const fieldClass = "min-h-12 w-full border-b border-white/[0.16] bg-transparent py-3 text-base text-[#F2F0EC] transition-colors duration-200 placeholder:text-[#77756F] focus:border-[#A8B9FF] focus:outline-none";
  const labelClass = "mb-2.5 block text-[10px] font-medium uppercase tracking-[0.17em] text-[#B7B5AF]";

  return (
    <div>
      <motion.div
        initial={shouldReduceMotion ? false : { opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: shouldReduceMotion ? 0 : 0.45, ease: [0.23, 1, 0.32, 1] }}
        className="mb-10 sm:mb-12"
      >
        <span className="mb-5 block text-[11px] font-medium uppercase tracking-[0.2em] text-[#4F7CFF]">05 / Get in touch</span>
        <h2 className="max-w-3xl text-4xl font-semibold tracking-[-0.055em] text-[#F2F0EC] [text-wrap:balance] sm:text-5xl lg:text-6xl">Let&apos;s Work Together</h2>
        <p className="mt-4 max-w-2xl text-sm leading-relaxed text-[#AAA8A2] sm:text-base">
          Every great project begins with a conversation. Tell me about your vision and let&apos;s create something exceptional together.
        </p>
      </motion.div>

      <motion.div
        initial={shouldReduceMotion ? false : { opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: shouldReduceMotion ? 0 : 0.08, duration: shouldReduceMotion ? 0 : 0.4, ease: [0.23, 1, 0.32, 1] }}
        className="max-w-4xl rounded-sm border border-white/[0.12] bg-[#0a0b0c]/90 p-5 sm:p-8 lg:p-10"
      >
        <form onSubmit={handleSubmit} className="space-y-7 sm:space-y-8">
          <div className="grid grid-cols-1 gap-x-9 gap-y-6 md:grid-cols-2 md:gap-y-8">
            <div>
              <label htmlFor="contact-name" className={labelClass}>Name *</label>
              <input id="contact-name" type="text" name="name" value={formData.name} onChange={handleChange} required autoComplete="name" className={fieldClass} placeholder="Your name" />
            </div>
            <div>
              <label htmlFor="contact-email" className={labelClass}>Email *</label>
              <input id="contact-email" type="email" name="email" value={formData.email} onChange={handleChange} required autoComplete="email" className={fieldClass} placeholder="your@email.com" />
            </div>
            <div>
              <label htmlFor="contact-company" className={labelClass}>Company</label>
              <input id="contact-company" type="text" name="company" value={formData.company} onChange={handleChange} autoComplete="organization" className={fieldClass} placeholder="Your company" />
            </div>
            <div>
              <label htmlFor="contact-project-type" className={labelClass}>Project Type</label>
              <select id="contact-project-type" name="projectType" value={formData.projectType} onChange={handleChange} className={`${fieldClass} appearance-none`}>
                <option value="" className="bg-[#111211]">Select a service</option>
                <option value="Product Landing Page" className="bg-[#111211]">Product Landing Page</option>
                <option value="Label & Packaging Design" className="bg-[#111211]">Label &amp; Packaging Design</option>
                <option value="Advertising Posters" className="bg-[#111211]">Advertising Posters</option>
                <option value="Other" className="bg-[#111211]">Other</option>
              </select>
            </div>
            <div className="md:col-span-2">
              <label htmlFor="contact-budget" className={labelClass}>Budget</label>
              <select id="contact-budget" name="budget" value={formData.budget} onChange={handleChange} className={`${fieldClass} appearance-none`}>
                <option value="" className="bg-[#111211]">Select budget range</option>
                <option value="under-1500" className="bg-[#111211]">Under MDL 1,500</option>
                <option value="1500-3500" className="bg-[#111211]">MDL 1,500 - 3,500</option>
                <option value="3500-6500" className="bg-[#111211]">MDL 3,500 - 6,500</option>
                <option value="6500-10000" className="bg-[#111211]">MDL 6,500 - 10,000</option>
                <option value="10000+" className="bg-[#111211]">MDL 10,000+</option>
              </select>
            </div>
            <div className="md:col-span-2">
              <label htmlFor="contact-description" className={labelClass}>Project Description *</label>
              <textarea id="contact-description" name="description" value={formData.description} onChange={handleChange} rows={5} required className={`${fieldClass} min-h-36 resize-y`} placeholder="Tell me about your project, goals, and timeline..." />
            </div>
          </div>

          <div className="pt-1">
            <button
              type="submit"
              disabled={sending}
              className="action-button inline-flex min-h-12 items-center gap-3 rounded-sm bg-[#F2F0EC] px-6 text-sm font-medium text-[#111211] transition-colors duration-200 hover:bg-white active:scale-[0.96] disabled:cursor-not-allowed disabled:opacity-60 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#4F7CFF] sm:px-7"
            >
              {sending ? (
                <>
                  <svg className="h-4 w-4 animate-spin" viewBox="0 0 24 24" fill="none" aria-hidden="true"><circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"/><path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z"/></svg>
                  Sending...
                </>
              ) : (
                <>
                  Send Message
                  <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true"><path d="M3 8h10M9 4l4 4-4 4" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" /></svg>
                </>
              )}
            </button>
          </div>

          <div className="flex flex-col gap-2 border-t border-white/[0.1] pt-5">
            <p className="text-xs leading-relaxed text-[#92918C]">Your message will be sent securely to the email address configured for this form.</p>
            <div className="flex items-center gap-2">
              <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" aria-hidden="true" />
              <p className="text-[10px] font-medium uppercase tracking-[0.15em] text-[#AAA8A2]">Average response time: &lt; 9 hours</p>
            </div>
          </div>
        </form>
      </motion.div>
    </div>
  );
}
