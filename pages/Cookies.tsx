import { useEffect } from "react";
import Nav from "@/components/Nav";
import Footer from "@/components/Footer";
import { FadeIn } from "@/components/Animations";

const SECTIONS = [
  {
    title: "1. What Are Cookies",
    body: `Cookies are small text files placed on your device when you visit a website. They are widely used to make websites work efficiently and to provide information to website owners. Cookies do not contain personally identifiable information on their own, but they can be linked to information you provide.`,
  },
  {
    title: "2. How We Use Cookies",
    body: `Graundra uses cookies to ensure our website functions correctly, to remember your preferences, and to understand how visitors interact with our site so we can improve it. We do not use cookies for advertising or to track you across third-party websites.`,
  },
  {
    title: "3. Types of Cookies We Use",
    body: `Strictly necessary cookies: these are essential for the website to function and cannot be disabled. They enable core features such as page navigation and access to secure areas.\n\nAnalytics cookies: these help us understand how visitors use our site — such as which pages are visited most often and where visitors come from. This data is aggregated and anonymised.\n\nPreference cookies: these remember choices you make to improve your experience, such as your preferred language or region.`,
  },
  {
    title: "4. Third-Party Cookies",
    body: `We use Cloudflare Turnstile on our contact form, which may set cookies related to bot detection and security verification. Cloudflare operates under its own privacy policy, available at cloudflare.com/privacypolicy. We do not use third-party advertising cookies.`,
  },
  {
    title: "5. Managing Cookies",
    body: `You can control and manage cookies through your browser settings. Most browsers allow you to refuse cookies, delete existing cookies, or be notified when a new cookie is set. Please note that disabling certain cookies may affect the functionality of our website. Instructions for managing cookies can be found in your browser's help documentation.`,
  },
  {
    title: "6. Changes to This Policy",
    body: `We may update this Cookie Policy from time to time to reflect changes in technology, legislation, or our services. Updates will be posted on this page with a revised effective date.`,
  },
  {
    title: "7. Contact",
    body: `If you have questions about how we use cookies, please contact us at contact@graundra.com.`,
  },
];

export default function Cookies() {
  useEffect(() => { window.scrollTo(0, 0); }, []);

  return (
    <div className="min-h-screen bg-background">
      <Nav />

      <div className="pt-40 pb-16 px-6 md:px-10 max-w-4xl mx-auto">
        <FadeIn>
          <div className="inline-flex items-center gap-2 mb-6 px-3 py-1.5 rounded-full border border-primary/20 bg-primary/10 text-xs font-semibold tracking-widest uppercase text-primary">
            Legal
          </div>
          <h1 className="text-4xl md:text-6xl font-display font-bold tracking-tight mb-4">
            Cookie Policy
          </h1>
          <p className="text-sm text-muted-foreground mb-16">Effective date: 1 January 2026</p>

          <div className="flex flex-col gap-10">
            {SECTIONS.map((s) => (
              <div key={s.title} className="border-b border-border pb-10 last:border-0 last:pb-0">
                <h2 className="text-lg font-bold text-foreground mb-3">{s.title}</h2>
                <p className="text-base text-muted-foreground leading-relaxed whitespace-pre-line">{s.body}</p>
              </div>
            ))}
          </div>
        </FadeIn>
      </div>

      <Footer />
    </div>
  );
}
