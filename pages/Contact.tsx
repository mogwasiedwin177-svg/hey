import { useEffect, useState } from "react";
import Nav from "@/components/Nav";
import Footer from "@/components/Footer";
import ParallaxSection from "@/components/ParallaxSection";
import { FadeIn } from "@/components/Animations";
import Turnstile from "@/components/Turnstile";
import { ArrowRight, Mail, MapPin, CheckCircle, RefreshCw } from "lucide-react";

const CF_WORKER_URL = import.meta.env.VITE_CF_WORKER_URL as string | undefined;
const TURNSTILE_SITE_KEY = import.meta.env.VITE_TURNSTILE_SITE_KEY as string | undefined;

const BG_SERVER = "/images/bg-server-room.jpg";

const SERVICES = [
  "Web Application Development",
  "Mobile App Development",
  "Cloud & DevOps",
  "API Integration",
  "UI/UX Design",
  "Custom Software",
  "Systems Management & Upgrades",
  "Other",
];

const BUDGET_RANGES = [
  { label: "Under KSh 50,000",                equiv: "< ~$390 / €360",        value: "Under KSh 50,000" },
  { label: "KSh 50,000 – 250,000",            equiv: "~$390 – $1,940 / €360 – €1,790", value: "KSh 50,000 – 250,000" },
  { label: "KSh 250,000 – 750,000",           equiv: "~$1,940 – $5,810 / €1,790 – €5,360", value: "KSh 250,000 – 750,000" },
  { label: "KSh 750,000 – 2,500,000",         equiv: "~$5,810 – $19,380 / €5,360 – €17,860", value: "KSh 750,000 – 2,500,000" },
  { label: "KSh 2,500,000 – 7,500,000",       equiv: "~$19,380 – $58,140 / €17,860 – €53,570", value: "KSh 2,500,000 – 7,500,000" },
  { label: "Above KSh 7,500,000",             equiv: "> ~$58,140 / €53,570",  value: "Above KSh 7,500,000" },
  { label: "Not sure yet",                    equiv: "",                       value: "Not sure yet" },
];

const CURRENCIES = [
  { code: "KSh", label: "KSh", rate: 1 },
  { code: "USD", label: "USD $", rate: 1 / 129 },
  { code: "EUR", label: "EUR €", rate: 1 / 140 },
  { code: "GBP", label: "GBP £", rate: 1 / 165 },
];

function formatAmount(ksh: number, rate: number, code: string) {
  const amount = ksh * rate;
  if (code === "KSh") return `KSh ${amount.toLocaleString("en-KE", { maximumFractionDigits: 0 })}`;
  return `${CURRENCIES.find(c => c.code === code)?.label} ${amount.toLocaleString("en-US", { maximumFractionDigits: 0 })}`;
}

const RANGE_MIDPOINTS: Record<string, number> = {
  "Under KSh 50,000": 25000,
  "KSh 50,000 – 250,000": 150000,
  "KSh 250,000 – 750,000": 500000,
  "KSh 750,000 – 2,500,000": 1625000,
  "KSh 2,500,000 – 7,500,000": 5000000,
  "Above KSh 7,500,000": 10000000,
  "Not sure yet": 0,
};

type FormState = {
  name: string; email: string; company: string;
  service: string; budget: string; message: string;
};
type Status = "idle" | "sending" | "sent" | "error";

export default function Contact() {
  useEffect(() => { window.scrollTo(0, 0); }, []);

  const [form, setForm] = useState<FormState>({
    name: "", email: "", company: "", service: "", budget: "", message: "",
  });
  const [status, setStatus] = useState<Status>("idle");
  const [errorMsg, setErrorMsg] = useState("");
  const [cfToken, setCfToken] = useState<string>("");
  const [currency, setCurrency] = useState("KSh");

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => { setForm((f) => ({ ...f, [e.target.name]: e.target.value })); };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg("");

    if (TURNSTILE_SITE_KEY && !cfToken) {
      setErrorMsg("Please complete the CAPTCHA before submitting.");
      return;
    }

    setStatus("sending");

    try {
      if (!CF_WORKER_URL) throw new Error("no_worker");

      const res = await fetch(CF_WORKER_URL, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...form, cfToken }),
      });

      if (!res.ok) throw new Error(`http_${res.status}`);
      setStatus("sent");
    } catch {
      setStatus("error");
      setErrorMsg(
        CF_WORKER_URL
          ? "Something went wrong sending your message. Please try again or email us directly."
          : "Our contact form is being configured. In the meantime please email us at contact@graundra.com."
      );
    }
  };

  const selectedCurrency = CURRENCIES.find(c => c.code === currency)!;
  const midpoint = form.budget ? RANGE_MIDPOINTS[form.budget] : 0;
  const showConversion = midpoint > 0 && currency !== "KSh";

  const inputClass =
    "w-full px-5 py-4 rounded-xl text-base bg-secondary text-foreground placeholder:text-muted-foreground border border-border outline-none transition-all focus:border-primary focus:ring-1 focus:ring-primary/20";

  return (
    <div className="min-h-screen bg-background">
      <Nav />

      <ParallaxSection
        image={BG_SERVER}
        overlayOpacity={0.82}
        tint="linear-gradient(135deg, rgba(2,231,252,0.06) 0%, rgba(8,12,24,0) 60%)"
        minHeight="min-h-0"
        className="pt-40 pb-28"
      >
        <div className="max-w-7xl mx-auto px-6 md:px-10">
          <FadeIn>
            <div className="inline-flex items-center gap-2 mb-6 px-3 py-1.5 rounded-full border border-primary/20 bg-primary/10 text-xs font-semibold tracking-widest uppercase text-primary">
              Contact
            </div>
            <h1 className="text-5xl md:text-7xl font-display font-bold tracking-tight mb-8">
              Let's Build<br />
              <span className="text-primary">Something Great</span>
            </h1>
            <p className="text-xl text-muted-foreground max-w-2xl leading-relaxed font-medium">
              We work with individuals, businesses, and institutions. Tell us about your project and we'll get back within 24 hours.
            </p>
          </FadeIn>
        </div>
      </ParallaxSection>

      <section className="py-24 bg-background">
        <div className="max-w-7xl mx-auto px-6 md:px-10 grid lg:grid-cols-5 gap-16">

          <FadeIn className="lg:col-span-3">
            {status === "sent" ? (
              <div className="bg-card border border-border rounded-3xl p-16 text-center flex flex-col items-center gap-6">
                <div className="w-20 h-20 rounded-full bg-primary/10 flex items-center justify-center text-primary mb-2">
                  <CheckCircle className="w-10 h-10" />
                </div>
                <h2 className="text-3xl font-display font-bold text-foreground">Message sent!</h2>
                <p className="text-lg text-muted-foreground leading-relaxed max-w-md">
                  Thanks, {form.name.split(" ")[0]}. We'll reply to{" "}
                  <span className="text-foreground font-medium">{form.email}</span> within 24 hours.
                </p>
                <button
                  onClick={() => {
                    setStatus("idle");
                    setCfToken("");
                    setForm({ name: "", email: "", company: "", service: "", budget: "", message: "" });
                  }}
                  className="mt-4 text-sm text-primary hover:underline"
                >
                  Send another message
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="bg-card border border-border rounded-3xl p-8 md:p-12 flex flex-col gap-6">
                <div className="grid sm:grid-cols-2 gap-6">
                  <div className="flex flex-col gap-2">
                    <label className="text-sm font-semibold text-foreground">Name *</label>
                    <input required name="name" value={form.name} onChange={handleChange}
                      placeholder="Your name" className={inputClass} />
                  </div>
                  <div className="flex flex-col gap-2">
                    <label className="text-sm font-semibold text-foreground">Email *</label>
                    <input required type="email" name="email" value={form.email} onChange={handleChange}
                      placeholder="you@company.com" className={inputClass} />
                  </div>
                </div>
                <div className="flex flex-col gap-2">
                  <label className="text-sm font-semibold text-foreground">Company / Organisation</label>
                  <input name="company" value={form.company} onChange={handleChange}
                    placeholder="Company, institution, or personal project (optional)" className={inputClass} />
                </div>
                <div className="grid sm:grid-cols-2 gap-6">
                  <div className="flex flex-col gap-2">
                    <label className="text-sm font-semibold text-foreground">Service Needed</label>
                    <select name="service" value={form.service} onChange={handleChange} className={inputClass}>
                      <option value="">Select a service…</option>
                      {SERVICES.map((s) => <option key={s} value={s}>{s}</option>)}
                    </select>
                  </div>
                  <div className="flex flex-col gap-2">
                    <div className="flex items-center justify-between">
                      <label className="text-sm font-semibold text-foreground">Budget Range</label>
                      <div className="flex items-center gap-1 bg-secondary border border-border rounded-lg p-0.5">
                        {CURRENCIES.map((c) => (
                          <button
                            key={c.code}
                            type="button"
                            onClick={() => setCurrency(c.code)}
                            className={`text-xs font-semibold px-2 py-1 rounded-md transition-colors ${
                              currency === c.code
                                ? "bg-primary text-primary-foreground"
                                : "text-muted-foreground hover:text-foreground"
                            }`}
                          >
                            {c.code}
                          </button>
                        ))}
                      </div>
                    </div>
                    <select name="budget" value={form.budget} onChange={handleChange} className={inputClass}>
                      <option value="">Select a range…</option>
                      {BUDGET_RANGES.map((b) => <option key={b.value} value={b.value}>{b.label}</option>)}
                    </select>
                    {showConversion && (
                      <p className="text-xs text-muted-foreground flex items-center gap-1.5 mt-0.5">
                        <RefreshCw className="w-3 h-3" />
                        Approx. {formatAmount(midpoint, selectedCurrency.rate, currency)} at current rates
                      </p>
                    )}
                    {form.budget && form.budget !== "Not sure yet" && currency === "KSh" && (
                      <p className="text-xs text-muted-foreground mt-0.5">
                        {BUDGET_RANGES.find(b => b.value === form.budget)?.equiv}
                      </p>
                    )}
                  </div>
                </div>
                <div className="flex flex-col gap-2">
                  <label className="text-sm font-semibold text-foreground">Message *</label>
                  <textarea required name="message" value={form.message} onChange={handleChange}
                    rows={5} placeholder="Tell us about your project — what you're building, your timeline, and any specific requirements."
                    className={inputClass + " resize-none"} />
                </div>

                {TURNSTILE_SITE_KEY && (
                  <Turnstile siteKey={TURNSTILE_SITE_KEY} onVerify={setCfToken} />
                )}

                {errorMsg && (
                  <p className="text-sm text-amber-400 bg-amber-400/10 border border-amber-400/20 rounded-lg px-4 py-3">
                    {errorMsg}
                  </p>
                )}

                <button
                  type="submit"
                  disabled={status === "sending"}
                  className="h-14 w-full inline-flex items-center justify-center gap-2 rounded-xl bg-primary text-primary-foreground text-base font-semibold transition-all hover:bg-primary/90 hover:scale-[1.01] disabled:opacity-60 disabled:cursor-not-allowed mt-2"
                >
                  {status === "sending" ? "Sending…" : "Send Message"}
                  {status !== "sending" && <ArrowRight className="w-5 h-5" />}
                </button>
              </form>
            )}
          </FadeIn>

          <FadeIn delay={0.1} className="lg:col-span-2 flex flex-col gap-6">
            <div className="bg-card border border-border rounded-3xl p-10 flex flex-col gap-8">
              <div className="flex items-start gap-5">
                <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center text-primary shrink-0">
                  <Mail className="w-5 h-5" />
                </div>
                <div>
                  <div className="text-sm font-bold tracking-widest uppercase text-muted-foreground mb-1">Email</div>
                  <a href="mailto:contact@graundra.com"
                    className="text-lg font-medium text-foreground hover:text-primary transition-colors">
                    contact@graundra.com
                  </a>
                </div>
              </div>
              <div className="flex items-start gap-5">
                <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center text-primary shrink-0">
                  <MapPin className="w-5 h-5" />
                </div>
                <div>
                  <div className="text-sm font-bold tracking-widest uppercase text-muted-foreground mb-1">Location</div>
                  <span className="text-lg font-medium text-foreground">Nairobi, Kenya</span>
                </div>
              </div>
            </div>

            <div className="bg-card rounded-3xl p-10 border border-border">
              <div className="flex items-center gap-3 mb-4">
                <span className="w-2.5 h-2.5 rounded-full bg-primary animate-pulse" />
                <span className="text-sm font-bold tracking-widest uppercase text-primary">Who We Work With</span>
              </div>
              <p className="text-base text-muted-foreground leading-relaxed">
                We partner with <strong className="text-foreground">individuals</strong>,{" "}
                <strong className="text-foreground">businesses</strong>, and{" "}
                <strong className="text-foreground">institutions</strong> — from pre-seed founders to established enterprises and universities.
              </p>
            </div>

            <div className="bg-card rounded-3xl p-10 border border-border">
              <div className="flex items-center gap-3 mb-4">
                <span className="w-2.5 h-2.5 rounded-full bg-primary animate-pulse" />
                <span className="text-sm font-bold tracking-widest uppercase text-primary">Response Time</span>
              </div>
              <p className="text-base text-muted-foreground leading-relaxed">
                We reply to all enquiries within{" "}
                <strong className="text-foreground">24 hours</strong>, Monday to Friday.
                For urgent projects, mention it in your message.
              </p>
            </div>

            <div className="bg-secondary/30 rounded-3xl p-10 border border-border">
              <h3 className="text-xl font-display font-bold text-foreground mb-8">Common Questions</h3>
              <div className="flex flex-col gap-6">
                {[
                  { q: "How do projects get priced?", a: "After an initial call, we provide a fixed-price quote for well-defined scopes, or a time-and-materials arrangement for exploratory work." },
                  { q: "Do you work with startups?", a: "Yes — we work with everyone from pre-seed founders to large enterprises and institutions. We calibrate our process to fit your stage." },
                  { q: "Can you take over an existing codebase?", a: "Absolutely. We'll do a code audit first so we understand what we're inheriting." },
                ].map((faq, i, arr) => (
                  <div key={faq.q} className={i !== arr.length - 1 ? "border-b border-border pb-6" : ""}>
                    <div className="text-base font-bold text-foreground mb-2">{faq.q}</div>
                    <div className="text-sm text-muted-foreground leading-relaxed">{faq.a}</div>
                  </div>
                ))}
              </div>
            </div>
          </FadeIn>
        </div>
      </section>

      <Footer />
    </div>
  );
}
