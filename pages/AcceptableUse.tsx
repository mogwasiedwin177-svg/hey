import { useEffect } from "react";
import Nav from "@/components/Nav";
import Footer from "@/components/Footer";
import { FadeIn } from "@/components/Animations";

const SECTIONS = [
  {
    title: "1. Purpose",
    body: `This Acceptable Use Policy sets out the rules for how you may use Graundra's websites, platforms, and services. By using any Graundra service, you agree to comply with this policy. Use of our services for any unlawful, harmful, or abusive purpose is strictly prohibited.`,
  },
  {
    title: "2. Prohibited Activities",
    body: `You must not use Graundra's services to:\n\n• Engage in any unlawful activity or facilitate illegal acts under Kenyan law or applicable international law.\n• Distribute malware, viruses, or any other malicious software.\n• Attempt to gain unauthorised access to any system, network, or data.\n• Engage in phishing, fraud, or any form of deception.\n• Harass, threaten, or harm any individual or group.\n• Infringe the intellectual property rights of any third party.\n• Scrape, crawl, or otherwise extract data from our services without express written permission.\n• Interfere with or disrupt the integrity or performance of our services or infrastructure.`,
  },
  {
    title: "3. Content Standards",
    body: `Any content submitted through Graundra's services — including contact form messages, project briefs, or any materials provided to us — must not be defamatory, obscene, discriminatory, or otherwise objectionable. You must have the legal right to submit any content or materials you provide to us.`,
  },
  {
    title: "4. Security",
    body: `You must not attempt to probe, scan, or test the vulnerability of any Graundra system or network, or breach any security or authentication measures. Any suspected security vulnerabilities should be reported responsibly to contact@graundra.com.`,
  },
  {
    title: "5. Fair Use",
    body: `Our services are intended for legitimate business and personal use. You must not use our services in any way that places unreasonable or disproportionate load on our infrastructure, or that degrades the experience of other users.`,
  },
  {
    title: "6. Consequences of Violation",
    body: `Graundra reserves the right to suspend or terminate access to our services for any user or client found to be in violation of this policy, without prior notice. We may also report violations to relevant law enforcement authorities where appropriate.`,
  },
  {
    title: "7. Reporting Violations",
    body: `If you become aware of any use of Graundra's services that violates this policy, please report it to us at contact@graundra.com. We take all reports seriously and will investigate promptly.`,
  },
  {
    title: "8. Changes to This Policy",
    body: `Graundra may update this Acceptable Use Policy at any time. Changes will be published on this page with an updated effective date. Continued use of our services following any update constitutes acceptance of the revised policy.`,
  },
  {
    title: "9. Contact",
    body: `For questions about this Acceptable Use Policy, please contact us at contact@graundra.com.`,
  },
];

export default function AcceptableUse() {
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
            Acceptable Use Policy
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
