import { useEffect } from "react";
import Nav from "@/components/Nav";
import Footer from "@/components/Footer";
import { FadeIn } from "@/components/Animations";

const SECTIONS = [
  {
    title: "1. Acceptance of Terms",
    body: `By accessing or using any Graundra website, platform, or service, you agree to be bound by these Terms and Conditions. If you do not agree, please do not use our services. These terms apply to all visitors, clients, and users of Graundra's digital properties.`,
  },
  {
    title: "2. Services",
    body: `Graundra provides custom software development, web and mobile application development, cloud and DevOps services, API integration, UI/UX design, and related professional services. The specific scope, deliverables, timelines, and pricing for any engagement are governed by a separate written agreement or statement of work agreed upon with the client.`,
  },
  {
    title: "3. Intellectual Property",
    body: `Unless explicitly agreed otherwise in writing, all work product, code, designs, and deliverables produced by Graundra remain the intellectual property of Graundra until full payment has been received. Upon receipt of full payment, ownership of the agreed deliverables transfers to the client. Graundra retains the right to display work in its portfolio unless the client requests otherwise in writing.`,
  },
  {
    title: "4. Client Responsibilities",
    body: `Clients are responsible for providing accurate, complete, and timely information, materials, and feedback required for the delivery of services. Delays caused by the client may affect agreed timelines and Graundra shall not be held liable for such delays. Clients must ensure they have the legal right to any materials, content, or assets provided to Graundra for use in a project.`,
  },
  {
    title: "5. Payment Terms",
    body: `Payment terms are defined in individual project agreements. Unless otherwise agreed, invoices are due within 14 days of issue. Graundra reserves the right to pause or suspend work on any project where payment obligations are not met. Late payments may incur interest at a rate of 1.5% per month.`,
  },
  {
    title: "6. Confidentiality",
    body: `Both parties agree to keep confidential any proprietary or sensitive information shared during the course of an engagement. Graundra will not disclose client data, business information, or project details to third parties without prior written consent, except where required by law.`,
  },
  {
    title: "7. Limitation of Liability",
    body: `Graundra's total liability to any client for any claim arising out of or in connection with our services shall not exceed the total fees paid by that client in the three months preceding the claim. Graundra is not liable for indirect, consequential, incidental, or punitive damages of any kind, including loss of data, revenue, or business opportunity.`,
  },
  {
    title: "8. Warranties and Disclaimers",
    body: `Graundra warrants that services will be performed with reasonable care and skill. We do not guarantee that software will be entirely free of defects, or that it will meet every specific requirement unless expressly agreed in writing. All other warranties, express or implied, are disclaimed to the fullest extent permitted by law.`,
  },
  {
    title: "9. Termination",
    body: `Either party may terminate a project engagement with 14 days' written notice. Upon termination, the client is responsible for payment of all work completed up to the termination date. Graundra will deliver all completed work product upon receipt of outstanding payment.`,
  },
  {
    title: "10. Governing Law",
    body: `These Terms and Conditions are governed by the laws of Kenya. Any disputes arising from these terms or from our services shall be subject to the exclusive jurisdiction of the courts of Nairobi, Kenya.`,
  },
  {
    title: "11. Changes to These Terms",
    body: `Graundra reserves the right to update these Terms and Conditions at any time. Changes will be posted on this page with an updated effective date. Continued use of our services after changes are posted constitutes acceptance of the updated terms.`,
  },
  {
    title: "12. Contact",
    body: `For questions about these Terms and Conditions, please contact us at contact@graundra.com.`,
  },
];

export default function Terms() {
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
            Terms &amp; Conditions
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
