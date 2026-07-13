import { useEffect } from "react";
import { Link } from "wouter";
import Nav from "@/components/Nav";
import Footer from "@/components/Footer";
import ParallaxSection from "@/components/ParallaxSection";
import { FadeIn, StaggerContainer, StaggerItem } from "@/components/Animations";
import { ArrowRight, Infinity as InfinityIcon, Users } from "lucide-react";

const BG_DEV = "/images/bg-dev-setup.jpg";
const BG_NEURAL = "/images/bg-neural-brain.jpg";
const TEAM_ATANDI = "/images/team-atandi.jpg";
const TEAM_COSMAS = "/images/team-cosmas.jpg";

const VALUES = [
  { title: "Ownership", desc: "We treat every project like it's our own business. That means caring about outcomes, not just outputs — and speaking up when something isn't right." },
  { title: "Craft", desc: "Good enough isn't good enough. We write clean, documented, tested code and design interfaces that genuinely delight. Quality compounds." },
  { title: "Transparency", desc: "No surprises. We communicate early and often — good news and bad. Clients always know where their project stands." },
  { title: "Impact", desc: "We're in Kenya and building for Africa. We actively choose projects that improve people's lives — in finance, health, education, and beyond." },
];

const FOUNDERS: { name: string; role: string; bio: string; image: string }[] = [
  {
    name: "Atandi Brian",
    role: "Founder — Software Expert & Consultant",
    bio: "A software expert and consultant who leads Graundra's technical architecture and full-stack delivery — from system design to production infrastructure, across every project the studio takes on.",
    image: TEAM_ATANDI,
  },
  {
    name: "Cosmas Mogendi",
    role: "Co-Founder — Clinical Officer & Lecturer, Kabarak University",
    bio: "Co-founded Graundra alongside Brian. Outside the studio, Cosmas works as a clinical officer and teaches at Kabarak University — a background that shapes how carefully Graundra approaches health-sector and mission-critical systems.",
    image: TEAM_COSMAS,
  },
];

export default function About() {
  useEffect(() => { window.scrollTo(0, 0); }, []);

  return (
    <div className="min-h-screen bg-background">
      <Nav />

      <ParallaxSection
        image={BG_DEV}
        overlayOpacity={0.78}
        tint="linear-gradient(90deg, rgba(8,12,24,0.5) 0%, rgba(8,12,24,0) 60%)"
        minHeight="min-h-0"
        className="pt-40 pb-28"
      >
        <div className="max-w-7xl mx-auto px-6 md:px-10">
          <FadeIn>
            <div className="inline-flex items-center gap-2 mb-6 px-3 py-1.5 rounded-full border border-primary/20 bg-primary/10 text-xs font-semibold tracking-widest uppercase text-primary">
              About Us
            </div>
            <h1 className="text-5xl md:text-7xl font-display font-bold tracking-tight mb-8">
              We Build Africa's<br />
              <span className="text-primary">Digital Future</span>
            </h1>
            <p className="text-xl text-muted-foreground max-w-2xl leading-relaxed font-medium">
              Graundra is a software development studio based in Kenya. We build technology products that solve real problems for businesses.
            </p>
          </FadeIn>
        </div>
      </ParallaxSection>

      <section className="py-32 bg-secondary/30 border-y border-border">
        <div className="max-w-7xl mx-auto px-6 md:px-10">
          <div className="grid md:grid-cols-2 gap-16 items-center">
            <FadeIn>
              <h2 className="text-4xl md:text-5xl font-display font-bold tracking-tight mb-8">
                Started By Solving<br />
                <span className="text-primary">Our Own Problem</span>
              </h2>
              <div className="space-y-6 text-lg text-muted-foreground leading-relaxed">
                <p>
                  Graundra began with Brian and Cosmas building software to solve a problem of their own. It worked well enough that people around them started asking for the same kind of help — and Graundra grew out of that, extending what started as a personal fix into a studio that serves the wider community.
                </p>
                <p>
                  Our target is simple: use modern engineering practices and the right tools for each job to get tasks done faster, without losing sight of the project along the way. We build everything from simple websites to multi-linked systems and full automation — and we stay closely involved from the first line of code to the last mile of monitoring.
                </p>
                <p>
                  We rarely say no to a client. Our default answer is yes — but we'll always advise you honestly on the best way to get there. And we prioritise first-come, first-served, whether a project is large and well-funded or small and just getting started.
                </p>
              </div>
            </FadeIn>
            <FadeIn delay={0.1}>
              <div className="grid grid-cols-2 gap-5">
                {[
                  { label: "Founded", value: "2020" },
                  { label: "Active Projects", value: "2" },
                  { label: "Core Team", value: "2" },
                  { label: "Based In", value: "Kenya" },
                ].map((s) => (
                  <div key={s.label} className="bg-card border border-border rounded-2xl p-8 text-center hover:border-primary/30 transition-colors">
                    <p className="text-4xl font-display font-bold text-primary mb-2">{s.value}</p>
                    <p className="text-sm text-muted-foreground uppercase tracking-widest font-medium">{s.label}</p>
                  </div>
                ))}
              </div>
            </FadeIn>
          </div>
        </div>
      </section>

      <ParallaxSection
        image={BG_NEURAL}
        overlayOpacity={0.82}
        tint="linear-gradient(135deg, rgba(2,231,252,0.05) 0%, rgba(8,12,24,0) 70%)"
        minHeight="min-h-0"
        className="py-32"
      >
        <div className="max-w-7xl mx-auto px-6 md:px-10">
          <FadeIn className="mb-16 text-center">
            <h2 className="text-4xl md:text-5xl font-display font-bold tracking-tight mb-6">
              What We <span className="text-primary">Stand For</span>
            </h2>
            <p className="text-lg text-muted-foreground max-w-xl mx-auto leading-relaxed">
              Four principles that guide every project, every client relationship, and every line of code.
            </p>
          </FadeIn>
          <StaggerContainer className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {VALUES.map(({ title, desc }) => (
              <StaggerItem key={title}>
                <div className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-2xl p-8 hover:border-primary/30 transition-all duration-300 h-full">
                  <div className="flex items-center gap-3 mb-4">
                    <div className="w-2 h-2 rounded-full bg-primary" />
                    <h3 className="font-display font-bold text-xl text-foreground">{title}</h3>
                  </div>
                  <p className="text-muted-foreground leading-relaxed">{desc}</p>
                </div>
              </StaggerItem>
            ))}
          </StaggerContainer>
        </div>
      </ParallaxSection>

      <section className="py-32 bg-background">
        <div className="max-w-7xl mx-auto px-6 md:px-10">
          <FadeIn className="mb-16">
            <div className="inline-flex items-center gap-2 mb-6 px-3 py-1.5 rounded-full border border-primary/20 bg-primary/8 text-xs font-semibold tracking-widest uppercase text-primary">
              The Founders
            </div>
            <h2 className="text-4xl md:text-5xl font-display font-bold tracking-tight mb-6">
              Meet the <span className="text-primary">Founders</span>
            </h2>
            <p className="text-lg text-muted-foreground max-w-xl leading-relaxed">
              Graundra is run by two founders. Beyond them, roles on any given project shift depending on what the task needs — so we keep the spotlight here rather than on a fixed team roster.
            </p>
          </FadeIn>
          <div className="max-w-3xl mx-auto">
            <StaggerContainer className="grid grid-cols-1 sm:grid-cols-2 gap-8">
              {FOUNDERS.map((member) => (
                <StaggerItem key={member.name + member.role}>
                  <div className="group bg-card border border-border rounded-3xl overflow-hidden hover:border-primary/40 hover:shadow-2xl hover:shadow-primary/10 transition-all duration-500 h-full flex flex-col">
                    <div className="relative aspect-[4/5] overflow-hidden bg-secondary">
                      <img
                        src={member.image}
                        alt={member.name}
                        className="w-full h-full object-cover grayscale-[15%] group-hover:grayscale-0 group-hover:scale-105 transition-all duration-700 ease-out"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-background via-background/10 to-transparent" />
                      <div className="absolute bottom-0 left-0 right-0 p-6">
                        <p className="font-display font-bold text-xl text-white drop-shadow-sm">{member.name}</p>
                        <p className="text-sm text-primary font-semibold tracking-wide mt-1">{member.role}</p>
                      </div>
                    </div>
                    <div className="p-6 flex-1 flex items-center">
                      <p className="text-sm text-muted-foreground leading-relaxed">{member.bio}</p>
                    </div>
                  </div>
                </StaggerItem>
              ))}
            </StaggerContainer>

            <div className="relative h-28 hidden sm:block">
              <svg className="absolute inset-0 w-full h-full text-border" viewBox="0 0 400 112" preserveAspectRatio="none" fill="none">
                <line x1="100" y1="0" x2="200" y2="56" stroke="currentColor" strokeWidth="2" />
                <line x1="300" y1="0" x2="200" y2="56" stroke="currentColor" strokeWidth="2" />
                <line x1="200" y1="56" x2="200" y2="112" stroke="currentColor" strokeWidth="2" />
              </svg>
              <div className="absolute left-1/2 top-[50px] -translate-x-1/2 -translate-y-1/2 w-14 h-14 rounded-full bg-card border-2 border-primary/40 flex items-center justify-center shadow-lg">
                <InfinityIcon className="w-7 h-7 text-primary" />
              </div>
            </div>
            <div className="sm:hidden flex flex-col items-center py-2">
              <div className="w-px h-8 bg-border" />
              <div className="w-14 h-14 rounded-full bg-card border-2 border-primary/40 flex items-center justify-center shadow-lg my-2">
                <InfinityIcon className="w-7 h-7 text-primary" />
              </div>
              <div className="w-px h-8 bg-border" />
            </div>

            <StaggerItem>
              <div className="bg-card border border-border rounded-3xl p-8 flex flex-col sm:flex-row items-center gap-6 hover:border-primary/30 transition-colors">
                <div className="w-20 h-20 rounded-2xl bg-primary/10 border border-primary/25 flex items-center justify-center flex-shrink-0">
                  <Users className="w-9 h-9 text-primary" />
                </div>
                <div className="text-center sm:text-left">
                  <p className="font-display font-bold text-xl text-foreground">Extended Team</p>
                  <p className="text-sm text-muted-foreground leading-relaxed mt-2">
                    The rest of the Graundra team rotates in depending on what a project needs — engineers, designers, and QA who join and swap roles as the work demands.
                  </p>
                </div>
              </div>
            </StaggerItem>
          </div>
        </div>
      </section>

      <section className="py-32 bg-secondary/30 border-t border-border text-center px-6">
        <FadeIn className="max-w-3xl mx-auto">
          <h2 className="text-4xl md:text-5xl font-display font-bold tracking-tight mb-8">
            Ready to work together?
          </h2>
          <p className="text-xl text-muted-foreground mb-12 leading-relaxed">
            Tell us about your project and let's figure out how we can help.
          </p>
          <Link
            href="/contact"
            className="h-14 px-10 inline-flex items-center justify-center gap-2 rounded-lg bg-primary text-primary-foreground text-base font-semibold transition-all hover:bg-primary/90 hover:scale-[1.02]"
          >
            Start a Project
            <ArrowRight className="w-5 h-5" />
          </Link>
        </FadeIn>
      </section>

      <Footer />
    </div>
  );
}
