import { useEffect } from "react";
import Nav from "@/components/Nav";
import Footer from "@/components/Footer";
import { FadeIn } from "@/components/Animations";

const SECTIONS = [
  {
    title: "1. Who We Are",
    body: `Graundra is a software development studio based in Nairobi, Kenya. We operate the website at graundra.com and various related subdomains. For questions about this policy, contact us at contact@graundra.com.`,
  },
  {
    title: "2. Information We Collect",
    body: `We collect information you provide directly — such as your name, email address, company name, and project details when you fill out our contact form. We also collect standard technical data automatically when you visit our website, including your IP address, browser type, pages visited, and referring URLs, through standard server logs and analytics tools.`,
  },
  {
    title: "3. How We Use Your Information",
    body: `We use the information we collect to respond to enquiries and project requests, to communicate with you about our services, to improve our website and user experience, and to comply with legal obligations. We do not use your information for automated decision-making or profiling.`,
  },
  {
    title: "4. Legal Basis for Processing",
    body: `We process your personal data on the basis of your consent (when you submit a contact form), our legitimate interests in operating and improving our business, and where necessary to fulfil a contract or take steps prior to entering into one.`,
  },
  {
    title: "5. Data Sharing",
    body: `We do not sell your personal data. We may share data with trusted third-party service providers who assist us in operating our website and delivering our services — such as email delivery services, cloud hosting providers, and analytics platforms. These providers are contractually bound to handle your data securely and only for the purposes we specify.`,
  },
  {
    title: "6. Cookies",
    body: `Our website uses cookies to provide core functionality and to understand how visitors use our site. See our Cookie Policy for full details on what cookies we use and how to manage them.`,
  },
  {
    title: "7. Data Retention",
    body: `We retain personal data only for as long as necessary to fulfil the purposes for which it was collected, or as required by law. Contact form submissions are retained for up to 2 years. You may request deletion of your data at any time.`,
  },
  {
    title: "8. Your Rights",
    body: `You have the right to access, correct, or delete your personal data. You may also object to or restrict certain types of processing. To exercise any of these rights, contact us at contact@graundra.com and we will respond within 30 days.`,
  },
  {
    title: "9. Data Security",
    body: `We implement appropriate technical and organisational measures to protect your personal data against unauthorised access, loss, or disclosure. However, no internet transmission is completely secure and we cannot guarantee absolute security.`,
  },
  {
    title: "10. Third-Party Links",
    body: `Our website may contain links to third-party websites. We are not responsible for the privacy practices or content of those sites. We encourage you to review the privacy policies of any third-party sites you visit.`,
  },
  {
    title: "11. Changes to This Policy",
    body: `We may update this Privacy Policy from time to time. Changes will be posted on this page with an updated effective date. We encourage you to review this policy periodically.`,
  },
  {
    title: "12. Contact",
    body: `For any questions or concerns about this Privacy Policy or how we handle your data, please contact us at contact@graundra.com.`,
  },
];

export default function Privacy() {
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
            Privacy Policy
          </h1>
          <p className="text-sm text-muted-foreground mb-16">Effective date: 1 January 2026</p>

          <div className="flex flex-col gap-10">
            {SECTIONS.map((s) => (
              <div key={s.title} className="border-b border-border pb-10 last:border-0 last:pb-0">
                <h2 className="text-lg font-bold text-foreground mb-3">{s.title}</h2>
                <p className="text-base text-muted-foreground leading-relaxed">{s.body}</p>
              </div>
            ))}
          </div>
        </FadeIn>
      </div>

      <Footer />
    </div>
  );
}
