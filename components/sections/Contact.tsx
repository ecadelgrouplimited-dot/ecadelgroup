"use client";

import { useEffect, useState } from "react";
import { SITE, whatsappLink } from "@/lib/site";
import { track } from "@/lib/events";
import { api } from "@/lib/translated";
import { Mail, MapPin, Phone, Send, ArrowUpRight } from "lucide-react";


const QUICK_SCOPES = [
  { label: "System for an organisation", type: "services" },
  { label: "Hotel system", type: "services" },
  { label: "Payments or finance system", type: "services" },
  { label: "Website or online shop", type: "services" },
  { label: "AI system", type: "services" },
  { label: "Fleet and transport system", type: "services" },
  { label: "Government or civic system", type: "government" },
  { label: "Something else", type: "other" },
];

export default function Contact() {
  const [selectedScope, setSelectedScope] = useState<string>("");
  const [form, setForm] = useState({
    name: "",
    org: "",
    email: "",
    type: "services",
    message: "",
    website: "",
  });
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  // Links from a project or service page carry their subject: /contact?about=…
  useEffect(() => {
    const query = new URLSearchParams(window.location.search);
    const about = query.get("about")?.slice(0, 80);
    const message = query.get("message")?.slice(0, 1000) ?? (about && `I would like to talk about: ${about}.\n\n`);
    if (message) setForm((prev) => (prev.message ? prev : { ...prev, message }));
  }, []);

  const handleScopeSelect = (scopeLabel: string, inquiryType: string) => {
    setSelectedScope(scopeLabel);
    setForm((prev) => ({
      ...prev,
      type: inquiryType,
      message: prev.message
        ? prev.message
        : `We would like to talk about: ${scopeLabel.toLowerCase()}. `,
    }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError("");
    try {
      const res = await fetch(api("/api/contact"), {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      if (!res.ok) throw new Error("failed");
      track("brief", new URLSearchParams(window.location.search).get("about") ?? form.type);
      setSubmitted(true);
    } catch {
      setError("Your message did not reach us. Please send it on WhatsApp instead. The link here has it ready.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <section id="contact" className="relative py-16 sm:py-24">
      <div className="absolute inset-0 bg-intelligence-grid opacity-20" />

      <div className="relative z-10 max-w-7xl mx-auto px-6">
        <div className="grid lg:grid-cols-12 gap-12 lg:gap-16">
          {/* left */}
          <div className="lg:col-span-5">
            <h1 className="font-display font-bold text-4xl md:text-5xl text-softwhite leading-tight mb-6">
              Tell us what
              <br />
              <span style={{ color: "var(--gold)" }}>you need</span>
            </h1>
            <p className="text-platinum leading-relaxed mb-8">
              Describe your business and where the work gets stuck. We reply within 24 hours and
              tell you what we would build.
            </p>

            <div className="flex items-start gap-4 mb-6">
              <Mail size={16} className="text-emerald-deep mt-1 flex-shrink-0" />
              <a href={`mailto:${SITE.email}`} className="text-softwhite hover:text-emerald-glow transition-colors">
                {SITE.email}
              </a>
            </div>

            {/* phone / WhatsApp */}
            <div className="flex items-start gap-4 mb-6">
              <Phone size={13} className="text-emerald-deep mt-1 flex-shrink-0" />
              <div>
                <div className="text-platinum/75 text-[10px] tracking-[0.2em] uppercase mb-1">
                  Phone and WhatsApp
                </div>
                <div className="flex items-center gap-3 flex-wrap">
                  <a
                    href="tel:+256760512691"
                    className="text-softwhite/85 text-sm hover:text-emerald-glow transition-colors duration-200"
                  >
                    +256 760 512 691
                  </a>
                  <span className="text-platinum/75 text-xs">·</span>
                  <a
                    href={whatsappLink("Hello Ecadel Group, I would like to talk about a project.")}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 text-emerald-glow text-xs font-display uppercase tracking-wider border border-emerald-deep/40 bg-emerald-deep/10 px-2.5 py-1 hover:bg-emerald-deep hover:text-obsidian transition-all duration-200"
                  >
                    WhatsApp {SITE.whatsapp.display} <ArrowUpRight size={11} />
                  </a>
                </div>
              </div>
            </div>

            {/* location */}
            <div className="flex items-center gap-3 text-platinum/75 text-sm">
              <MapPin size={13} className="text-emerald-deep flex-shrink-0" />
              <span>Kampala, Uganda</span>
            </div>
          </div>

          {/* right: form */}
          <div className="lg:col-span-7">
            {submitted ? (
              <div role="status" className="h-full flex flex-col items-center justify-center text-center py-16 px-6 border border-emerald-deep/30 bg-obsidian/80">
                <div className="w-12 h-12 border border-emerald-deep flex items-center justify-center mb-6">
                  <Send size={18} className="text-emerald-glow" />
                </div>
                <h2 className="font-display font-semibold text-softwhite text-xl mb-3">
                  We have your message
                </h2>
                <p className="text-platinum/75 text-sm max-w-sm">
                  Thank you for reaching out to ECADEL GROUP LIMITED. We will reply within 24 hours.
                </p>
              </div>
            ) : (
              <form
                id="brief"
                aria-label="Project brief"
                onSubmit={handleSubmit}
                className="scroll-mt-28 space-y-5 bg-obsidian/65 border border-white/10 p-6 sm:p-8 md:p-10"
              >
                {/* Quick Project Scope Selector */}
                <div>
                  <div className="text-[10px] tracking-[0.22em] uppercase text-emerald-glow font-mono mb-2.5">
                    What do you need? (optional)
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {QUICK_SCOPES.map((sc) => {
                      const active = selectedScope === sc.label;
                      return (
                        <button
                          key={sc.label}
                          type="button"
                          aria-pressed={active}
                          onClick={() => handleScopeSelect(sc.label, sc.type)}
                          className="min-h-[40px] text-[13px] font-display px-3 py-1.5 border transition-all duration-200"
                          style={{
                            borderColor: active ? "var(--gold)" : "rgb(var(--c-line) / 0.08)",
                            background: active ? "rgb(var(--c-gold) / 0.16)" : "rgb(var(--c-raised) / 0.7)",
                            color: active ? "var(--cream)" : "rgb(var(--c-text-2) / 0.75)",
                          }}
                        >
                          {sc.label}
                        </button>
                      );
                    })}
                  </div>
                </div>

                <div className="grid sm:grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="contact-name" className="block text-[10px] tracking-[0.25em] uppercase text-platinum/75 mb-2">
                      Full Name *
                    </label>
                    <input
                      id="contact-name"
                      autoComplete="name"
                      required
                      value={form.name}
                      onChange={(e) => setForm({ ...form, name: e.target.value })}
                      className="w-full bg-carbon border border-white/10 px-4 py-3 text-sm text-softwhite placeholder-platinum/75 focus:outline-none focus:border-emerald-deep/70 transition-colors duration-200"
                      placeholder="Your full name"
                    />
                  </div>
                  <div>
                    <label htmlFor="contact-org" className="block text-[10px] tracking-[0.25em] uppercase text-platinum/75 mb-2">
                      Organisation
                    </label>
                    <input
                      id="contact-org"
                      autoComplete="organization"
                      value={form.org}
                      onChange={(e) => setForm({ ...form, org: e.target.value })}
                      className="w-full bg-carbon border border-white/10 px-4 py-3 text-sm text-softwhite placeholder-platinum/75 focus:outline-none focus:border-emerald-deep/70 transition-colors duration-200"
                      placeholder="Company or institution"
                    />
                  </div>
                </div>

                <div className="grid sm:grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="contact-email" className="block text-[10px] tracking-[0.25em] uppercase text-platinum/75 mb-2">
                      Email Address *
                    </label>
                    <input
                      id="contact-email"
                      autoComplete="email"
                      required
                      type="email"
                      value={form.email}
                      onChange={(e) => setForm({ ...form, email: e.target.value })}
                      className="w-full bg-carbon border border-white/10 px-4 py-3 text-sm text-softwhite placeholder-platinum/75 focus:outline-none focus:border-emerald-deep/70 transition-colors duration-200"
                      placeholder="you@organisation.com"
                    />
                  </div>

                  <div>
                    <label htmlFor="contact-type" className="block text-[10px] tracking-[0.25em] uppercase text-platinum/75 mb-2">
                      About
                    </label>
                    <select
                      id="contact-type"
                      value={form.type}
                      onChange={(e) => setForm({ ...form, type: e.target.value })}
                      className="w-full bg-carbon border border-white/10 px-4 py-3 text-sm text-softwhite focus:outline-none focus:border-emerald-deep/70 transition-colors duration-200"
                    >
                      <option value="services">Custom Software / Web / System Build</option>
                      <option value="partnership">Enterprise / Institutional Partnership</option>
                      <option value="government">Government / Civic Infrastructure</option>
                      <option value="investment">Investment &amp; Grant Inquiry</option>
                      <option value="media">Media &amp; Press</option>
                      <option value="research">ECADEL LABS Research</option>
                      <option value="other">Other</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label htmlFor="contact-message" className="block text-[10px] tracking-[0.25em] uppercase text-platinum/75 mb-2">
                    Project Brief / Message *
                  </label>
                  <textarea
                    id="contact-message"
                    required
                    rows={5}
                    value={form.message}
                    onChange={(e) => setForm({ ...form, message: e.target.value })}
                    className="w-full bg-carbon border border-white/10 px-4 py-3 text-sm text-softwhite placeholder-platinum/75 focus:outline-none focus:border-emerald-deep/70 transition-colors duration-200 resize-none"
                    placeholder="What does your organisation do, and where does the work get stuck?"
                  />
                </div>

                {error && (
                  <p role="alert" className="border border-[rgb(var(--c-alert)/0.4)] px-4 py-3 text-[15px] leading-relaxed text-[rgb(var(--c-alert))]">
                    {error}{" "}
                    <a className="link mt-2 !text-inherit" target="_blank" rel="noopener noreferrer" href={whatsappLink(`${form.message}\n\n${form.name}, ${form.org}`)}>Send it on WhatsApp</a>
                  </p>
                )}

                <div aria-hidden="true" className="absolute -left-[9999px] h-px w-px overflow-hidden">
                  <label>Leave this empty<input tabIndex={-1} autoComplete="off" value={form.website} onChange={(e) => setForm({ ...form, website: e.target.value })} /></label>
                </div>

                <button
                  type="submit"
                  disabled={loading}
                  className="w-full flex items-center justify-center gap-2 px-6 py-4 bg-emerald-deep text-obsidian text-xs sm:text-sm font-display font-bold uppercase tracking-[0.16em] hover:bg-emerald-glow transition-all duration-300 disabled:opacity-60 disabled:cursor-not-allowed"
                  style={{ boxShadow: "0 0 28px rgb(var(--c-gold) / 0.28)" }}
                >
                  {/* Whole pieces are swapped here, never loose text, so it also works on a translated page. */}
                  {loading ? (
                    <span key="sending" className="contents">
                      <svg className="animate-spin" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                        <path d="M12 2v4M12 18v4M4.93 4.93l2.83 2.83M16.24 16.24l2.83 2.83M2 12h4M18 12h4M4.93 19.07l2.83-2.83M16.24 7.76l2.83-2.83" />
                      </svg>
                      Sending…
                    </span>
                  ) : (
                    <span key="send" className="contents">
                      <Send size={14} />
                      Send your brief
                    </span>
                  )}
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
