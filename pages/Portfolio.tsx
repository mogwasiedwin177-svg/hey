import { useEffect } from "react";
import { Link } from "wouter";
import Nav from "@/components/Nav";
import Footer from "@/components/Footer";
import ParallaxSection from "@/components/ParallaxSection";
import { FadeIn } from "@/components/Animations";
import { ArrowRight, ExternalLink } from "lucide-react";

const BG_LAPTOP = "/images/bg-code-laptop.jpg";

const PROJECTS = [
  {
    tag: "EdTech",
    title: "ClinAssess — Clinical Assessment Platform",
    year: "2026",
    desc: "A clinical assessment system for universities training healthcare students — covering skill assessment, verification, and academic integrity workflows across roughly seven core modules, with Google Workspace integration for records and documents.",
    challenge: "Universities running clinical placements needed a consistent, verifiable way to assess student performance without relying on paper forms and ad-hoc spreadsheets.",
    solution: "Built a piloting-first rollout: each institution gets its own subdomain during evaluation, so we can iterate with real users before committing to a permanent, institution-owned domain.",
    metrics: [] as { label: string; value: string }[],
    tech: ["Google Workspace", "Web App", "React", "Node.js"],
    link: { label: "View pilot site", href: "https://clinassess.graundra.com" },
  },
  {
    tag: "Memorial",
    title: "Memorial — Tribute Platform",
    year: "2026",
    desc: "A dignified digital space for remembering the people who shaped us — built for families, communities, and institutions to create lasting tributes that honour lives and preserve memories.",
    challenge: "Families and organisations lacked a purposeful, beautiful space online to create meaningful memorials — existing options were generic, impersonal, and poorly designed.",
    solution: "Built a bespoke memorial platform with rich media support, candle lighting, and a luxury aesthetic that treats remembrance with the gravity it deserves.",
    metrics: [] as { label: string; value: string }[],
    tech: ["React", "Node.js", "Web App"],
    link: { label: "Visit Memorial", href: "https://memorial.graundra.com" },
  },
];

export default function Portfolio() {
  useEffect(() => { window.scrollTo(0, 0); }, []);

  return (
    <div className="min-h-screen bg-background">
      <Nav />

      <ParallaxSection
        image={BG_LAPTOP}
        overlayOpacity={0.78}
        tint="linear-gradient(90deg, rgba(8,12,24,0.5) 0%, rgba(8,12,24,0) 60%)"
        minHeight="min-h-0"
        className="pt-40 pb-28"
      >
        <div className="max-w-7xl mx-auto px-6 md:px-10">
          <FadeIn>
            <div className="inline-flex items-center gap-2 mb-6 px-3 py-1.5 rounded-full border border-primary/20 bg-primary/10 text-xs font-semibold tracking-widest uppercase text-primary">
              Portfolio
            </div>
            <h1 className="text-5xl md:text-7xl font-display font-bold tracking-tight mb-8">
              Work That<br />
              <span className="text-primary">Speaks For Itself</span>
            </h1>
            <p className="text-xl text-muted-foreground max-w-2xl leading-relaxed font-medium">
              We only showcase projects that are in pilot stage and still under active development. Once a project ships, it becomes private to the business or institution — we are fully committed to our clients' privacy and to honouring what they want.
            </p>
          </FadeIn>
        </div>
      </ParallaxSection>

      <section className="py-24 bg-background">
        <div className="max-w-7xl mx-auto px-6 md:px-10 flex flex-col gap-12">
          {PROJECTS.length === 0 && (
            <FadeIn>
              <div className="bg-card border border-border border-dashed rounded-3xl p-16 text-center">
                <p className="text-lg text-muted-foreground font-medium">
                  No case studies published yet. Check back as we ship real projects.
                </p>
              </div>
            </FadeIn>
          )}

          {PROJECTS.map((p, i) => (
            <FadeIn key={i} delay={i * 0.1}>
              <div className="bg-card border border-border rounded-3xl overflow-hidden group hover:border-primary/40 transition-colors duration-500">
                <div className="h-1 w-full bg-gradient-to-r from-primary via-primary/60 to-transparent" />
                <div className="p-8 md:p-12 lg:p-16">
                  <div className="flex flex-wrap items-center gap-4 mb-8">
                    <span className="text-xs font-bold tracking-widest uppercase px-4 py-2 rounded-full bg-primary/10 text-primary border border-primary/20">
                      {p.tag}
                    </span>
                    <span className="text-sm font-semibold text-muted-foreground">{p.year}</span>
                  </div>

                  <h2 className="text-3xl md:text-5xl font-display font-bold text-foreground mb-6">{p.title}</h2>
                  <p className="text-lg text-muted-foreground leading-relaxed mb-12 max-w-4xl">{p.desc}</p>

                  <div className="grid md:grid-cols-2 gap-8 mb-12">
                    <div className="bg-secondary/50 rounded-2xl p-8 border border-border">
                      <h4 className="text-sm font-bold tracking-widest uppercase text-primary mb-4">The Challenge</h4>
                      <p className="text-base text-muted-foreground leading-relaxed">{p.challenge}</p>
                    </div>
                    <div className="bg-secondary/50 rounded-2xl p-8 border border-border">
                      <h4 className="text-sm font-bold tracking-widest uppercase text-primary mb-4">Our Solution</h4>
                      <p className="text-base text-muted-foreground leading-relaxed">{p.solution}</p>
                    </div>
                  </div>

                  {p.metrics && p.metrics.length > 0 && (
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-12">
                      {p.metrics.map((m) => (
                        <div key={m.label} className="bg-secondary/30 rounded-2xl p-6 text-center border border-border">
                          <div className="text-3xl font-display font-bold text-primary mb-2">{m.value}</div>
                          <div className="text-sm font-medium text-muted-foreground uppercase tracking-wider">{m.label}</div>
                        </div>
                      ))}
                    </div>
                  )}

                  <div className="flex flex-wrap gap-3 mb-10">
                    {p.tech.map((t) => (
                      <span key={t} className="text-sm px-4 py-2 rounded-lg font-mono font-medium text-muted-foreground bg-secondary border border-border">
                        {t}
                      </span>
                    ))}
                  </div>

                  {p.link && (
                    <a
                      href={p.link.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 text-base font-semibold text-primary hover:gap-3 transition-all"
                    >
                      {p.link.label}
                      <ExternalLink className="w-5 h-5" />
                    </a>
                  )}
                </div>
              </div>
            </FadeIn>
          ))}
        </div>
      </section>

      <section className="py-32 bg-secondary/30 border-t border-border text-center px-6">
        <FadeIn className="max-w-3xl mx-auto">
          <h2 className="text-4xl md:text-5xl font-display font-bold tracking-tight mb-8">
            Want to be our <span className="text-primary">next case study?</span>
          </h2>
          <p className="text-xl text-muted-foreground mb-12 leading-relaxed">
            Let's build something worth talking about.
          </p>
          <Link
            href="/contact"
            className="h-14 px-10 inline-flex items-center justify-center gap-2 rounded-lg bg-primary text-primary-foreground text-base font-semibold transition-all hover:bg-primary/90 hover:scale-[1.02]"
          >
            Start Your Project
            <ArrowRight className="w-5 h-5" />
          </Link>
        </FadeIn>
      </section>

      <Footer />
    </div>
  );
}
