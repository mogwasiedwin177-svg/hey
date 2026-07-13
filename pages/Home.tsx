import { useEffect } from "react";
import { Link } from "wouter";
import Nav from "@/components/Nav";
import Footer from "@/components/Footer";
import Reviews from "@/components/Reviews";
import { reviewsApiConfigured } from "@/lib/reviews";
import ParallaxSection from "@/components/ParallaxSection";
import { FadeIn, StaggerContainer, StaggerItem } from "@/components/Animations";
import {
  ArrowRight,
  Monitor,
  Smartphone,
  Cloud,
  Link2,
  PenTool,
  Settings,
  CheckCircle2,
  Zap,
  ShieldCheck,
} from "lucide-react";

const BG_NEURAL = "/images/bg-neural-brain.jpg";
const BG_SERVER = "/images/bg-server-room.jpg";
const BG_DEV = "/images/bg-dev-setup.jpg";
const BG_LAPTOP = "/images/bg-code-laptop.jpg";

const SERVICES_PREVIEW = [
  { title: "Web Application Development", icon: Monitor },
  { title: "Mobile App Development", icon: Smartphone },
  { title: "Cloud & DevOps", icon: Cloud },
  { title: "API Integration", icon: Link2 },
  { title: "UI/UX Design", icon: PenTool },
  { title: "Custom Software", icon: Settings },
];

const STATS = [
  { value: "2020", label: "Founded" },
  { value: "2", label: "Active Projects" },
  { value: "24h", label: "Response Time" },
  { value: "Kenya", label: "Based In" },
];

const PROCESS_STEPS = [
  {
    num: "01",
    title: "Discovery",
    desc: "We start with a deep dive into your goals, constraints, and existing systems — no templates, no guessing.",
    icon: CheckCircle2,
  },
  {
    num: "02",
    title: "Architecture",
    desc: "We design the technical blueprint: stack decisions, data models, and integration points, before writing a line of code.",
    icon: Zap,
  },
  {
    num: "03",
    title: "Build & Iterate",
    desc: "Agile sprints with weekly demos. You see progress, we stay aligned, and requirements evolve without chaos.",
    icon: Settings,
  },
  {
    num: "04",
    title: "Launch & Support",
    desc: "CI/CD pipelines, production monitoring, and ongoing support so your product thrives after go-live.",
    icon: ShieldCheck,
  },
];

export default function Home() {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const tickerItems = [
    "Custom Software",
    "Web Applications",
    "Mobile Apps",
    "Cloud Solutions",
    "API Integration",
    "UI/UX Design",
    "DevOps & CI/CD",
    "Database Architecture",
  ];
  const doubled = [...tickerItems, ...tickerItems];

  return (
    <div className="min-h-screen bg-background">
      <Nav />

      <ParallaxSection
        image={BG_NEURAL}
        overlayOpacity={0.7}
        tint="linear-gradient(135deg, rgba(2,231,252,0.06) 0%, rgba(8,12,24,0) 60%)"
        minHeight="min-h-screen"
        className="flex flex-col justify-center pt-20"
      >
        <div className="max-w-7xl mx-auto px-6 md:px-10 py-24 w-full">
          <div className="max-w-4xl">
            <FadeIn>
              <div className="inline-flex items-center gap-2 mb-8 px-4 py-2 rounded-full border border-primary/25 bg-primary/10 text-xs font-semibold tracking-widest uppercase text-primary">
                <span className="w-2 h-2 rounded-full bg-primary animate-pulse" />
                Nairobi · Kenya
              </div>
            </FadeIn>

            <FadeIn delay={0.05}>
              <h1 className="text-5xl sm:text-6xl md:text-7xl lg:text-[5.5rem] leading-[1.05] tracking-tight font-display font-bold mb-8">
                Engineering Scalable Digital Infrastructure for{" "}
                <span className="text-gradient">Enterprise and Institutional Performance</span>
                <br/>
                <span className="text-foreground"> </span>
              </h1>
            </FadeIn>

            <FadeIn delay={0.15}>
              <p className="text-lg md:text-xl text-muted-foreground leading-relaxed mb-12 max-w-2xl font-medium">
               Graundra provides end-to-end software engineering across web, mobile, and cloud environments. We deliver technical architectures optimized for operational efficiency, institutional-grade reliability, and measurable business impact.

              </p>
            </FadeIn>

            <FadeIn delay={0.25} className="flex flex-col sm:flex-row gap-4">
              <Link
                href="/contact"
                className="h-14 px-8 inline-flex items-center justify-center gap-2 rounded-lg bg-primary text-primary-foreground text-base font-semibold transition-all hover:bg-primary/90 hover:scale-[1.02] shadow-[0_0_32px_rgba(2,231,252,0.25)]"
              >
                Start a Project
                <ArrowRight className="w-5 h-5" />
              </Link>
              <Link
                href="/portfolio"
                className="h-14 px-8 inline-flex items-center justify-center gap-2 rounded-lg bg-white/5 text-foreground text-base font-semibold transition-all hover:bg-white/10 border border-white/15 backdrop-blur-sm"
              >
                View Our Work
              </Link>
            </FadeIn>
          </div>
        </div>

        <div className="w-full border-t border-white/10 bg-black/30 backdrop-blur-sm mt-auto">
          <div className="max-w-7xl mx-auto px-6 md:px-10 py-8 grid grid-cols-2 md:grid-cols-4 gap-8">
            {STATS.map((s, i) => (
              <FadeIn key={s.label} delay={0.3 + i * 0.05}>
                <div className="text-center">
                  <p className="text-3xl font-display font-bold text-primary">
                    {s.value}
                  </p>
                  <p className="text-xs text-muted-foreground mt-1 uppercase tracking-widest font-medium">
                    {s.label}
                  </p>
                </div>
              </FadeIn>
            ))}
          </div>
        </div>
      </ParallaxSection>

      <div className="border-y border-border bg-card py-6 overflow-hidden">
        <div className="ticker-track gap-12">
          {doubled.map((item, i) => (
            <span key={i} className="flex items-center gap-12 flex-shrink-0">
              <span className="text-sm font-semibold tracking-widest uppercase text-muted-foreground">
                {item}
              </span>
              <span className="w-1.5 h-1.5 rounded-full bg-primary/40" />
            </span>
          ))}
        </div>
      </div>

      <section className="py-32 bg-background">
        <div className="max-w-7xl mx-auto px-6 md:px-10">
          <FadeIn className="mb-20">
            <div className="inline-flex items-center gap-2 mb-6 px-3 py-1.5 rounded-full border border-primary/20 bg-primary/8 text-xs font-semibold tracking-widest uppercase text-primary">
              What We Do
            </div>
            <h2 className="text-4xl md:text-5xl font-display font-bold tracking-tight mb-6 max-w-2xl">
              Full-Spectrum{" "}
              <span className="text-primary">Software Engineering</span>
            </h2>
            <p className="text-lg text-muted-foreground leading-relaxed max-w-2xl">
              We cover every layer of the stack — from pixel-perfect interfaces
              to resilient backend systems and cloud infrastructure.
            </p>
          </FadeIn>

          <StaggerContainer className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {SERVICES_PREVIEW.map(({ title, icon: Icon }) => (
              <StaggerItem key={title}>
                <div className="group bg-card border border-border rounded-2xl p-8 hover:border-primary/40 hover:bg-card/80 transition-all duration-300 cursor-pointer h-full flex items-start gap-5">
                  <div className="w-11 h-11 rounded-xl bg-primary/10 border border-primary/20 flex items-center justify-center flex-shrink-0 group-hover:bg-primary/15 transition-colors">
                    <Icon className="w-5 h-5 text-primary" />
                  </div>
                  <div>
                    <h3 className="font-display font-semibold text-foreground leading-snug mb-2">
                      {title}
                    </h3>
                    <Link
                      href="/services"
                      className="text-xs font-semibold text-primary/70 hover:text-primary flex items-center gap-1 transition-colors"
                    >
                      Learn more <ArrowRight className="w-3 h-3" />
                    </Link>
                  </div>
                </div>
              </StaggerItem>
            ))}
          </StaggerContainer>

          <FadeIn delay={0.1} className="mt-12 text-center">
            <Link
              href="/services"
              className="inline-flex items-center gap-2 text-primary font-semibold hover:gap-3 transition-all"
            >
              See all services <ArrowRight className="w-4 h-4" />
            </Link>
          </FadeIn>
        </div>
      </section>

      <ParallaxSection
        image={BG_SERVER}
        overlayOpacity={0.78}
        tint="linear-gradient(180deg, rgba(8,12,24,0.4) 0%, rgba(8,12,24,0) 50%, rgba(8,12,24,0.4) 100%)"
        minHeight="min-h-0"
        className="py-32"
      >
        <div className="max-w-7xl mx-auto px-6 md:px-10">
          <FadeIn className="mb-20 text-center">
            <div className="inline-flex items-center gap-2 mb-6 px-3 py-1.5 rounded-full border border-primary/20 bg-primary/10 text-xs font-semibold tracking-widest uppercase text-primary">
              How We Work
            </div>
            <h2 className="text-4xl md:text-5xl font-display font-bold tracking-tight mb-6">
              Engineered for <span className="text-gradient">Predictability</span>
            </h2>
            <p className="text-lg text-muted-foreground leading-relaxed max-w-2xl mx-auto">
              Every engagement follows the same structured process — so you
              always know what's happening and what comes next.
            </p>
          </FadeIn>

          <StaggerContainer className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {PROCESS_STEPS.map(({ num, title, desc, icon: Icon }) => (
              <StaggerItem key={num}>
                <div className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-2xl p-8 h-full hover:border-primary/30 hover:bg-white/8 transition-all duration-300">
                  <div className="flex items-center justify-between mb-6">
                    <span className="text-4xl font-display font-bold text-primary/25">
                      {num}
                    </span>
                    <div className="w-10 h-10 rounded-lg bg-primary/15 border border-primary/25 flex items-center justify-center">
                      <Icon className="w-4.5 h-4.5 text-primary" />
                    </div>
                  </div>
                  <h3 className="font-display font-bold text-lg text-foreground mb-3">
                    {title}
                  </h3>
                  <p className="text-sm text-muted-foreground leading-relaxed">
                    {desc}
                  </p>
                </div>
              </StaggerItem>
            ))}
          </StaggerContainer>
        </div>
      </ParallaxSection>

      <ParallaxSection
        image={BG_DEV}
        overlayOpacity={0.82}
        tint="linear-gradient(90deg, rgba(8,12,24,0.6) 0%, rgba(8,12,24,0) 60%)"
        minHeight="min-h-0"
        className="py-32"
      >
        <div className="max-w-7xl mx-auto px-6 md:px-10 grid lg:grid-cols-2 gap-16 items-center">
          <FadeIn>
            <div className="inline-flex items-center gap-2 mb-6 px-3 py-1.5 rounded-full border border-primary/20 bg-primary/10 text-xs font-semibold tracking-widest uppercase text-primary">
              Why Graundra
            </div>
            <h2 className="text-4xl md:text-5xl font-display font-bold tracking-tight mb-8">
              Built for Africa,{" "}
              <span className="text-gradient">Scaled for the World</span>
            </h2>
            <p className="text-lg text-muted-foreground leading-relaxed mb-10">
              We're a Nairobi-based studio with a global technical standard. We
              understand the real constraints of building for African markets —
              bandwidth, device diversity, payment rails — and we build around
              them.
            </p>
            <Link
              href="/about"
              className="inline-flex items-center gap-2 text-primary font-semibold hover:gap-3 transition-all"
            >
              Our story <ArrowRight className="w-4 h-4" />
            </Link>
          </FadeIn>

          <StaggerContainer className="grid grid-cols-1 gap-4">
            {[
              "Clean, documented, tested code — no cowboy engineering",
              "Transparent communication and weekly progress updates",
              "Optimised for low-bandwidth and diverse device environments",
              "Full ownership handover: all source code, docs, and credentials yours",
              "Post-launch support and SLA-backed maintenance options",
            ].map((item) => (
              <StaggerItem key={item}>
                <div className="flex items-start gap-4 bg-white/5 backdrop-blur-sm border border-white/10 rounded-xl p-5 hover:border-primary/25 transition-colors">
                  <CheckCircle2 className="w-5 h-5 text-primary flex-shrink-0 mt-0.5" />
                  <span className="text-sm text-muted-foreground leading-relaxed">
                    {item}
                  </span>
                </div>
              </StaggerItem>
            ))}
          </StaggerContainer>
        </div>
      </ParallaxSection>

      {reviewsApiConfigured() && (
      <section className="py-32 bg-background">
        <div className="max-w-7xl mx-auto px-6 md:px-10">
          <FadeIn className="mb-16">
            <div className="inline-flex items-center gap-2 mb-6 px-3 py-1.5 rounded-full border border-primary/20 bg-primary/8 text-xs font-semibold tracking-widest uppercase text-primary">
              Client Voices
            </div>
            <h2 className="text-4xl md:text-5xl font-display font-bold tracking-tight mb-6">
              What Clients <span className="text-primary">Say</span>
            </h2>
            <p className="text-lg text-muted-foreground leading-relaxed max-w-xl">
              We build long-term partnerships based on transparency, ownership,
              and technical excellence.
            </p>
          </FadeIn>
          <Reviews />
        </div>
      </section>
      )}

      <ParallaxSection
        image={BG_LAPTOP}
        overlayOpacity={0.8}
        tint="linear-gradient(135deg, rgba(2,231,252,0.07) 0%, rgba(8,12,24,0) 70%)"
        minHeight="min-h-0"
        className="py-40"
      >
        <div className="max-w-4xl mx-auto px-6 md:px-10 text-center">
          <FadeIn>
            <div className="inline-flex items-center gap-2 mb-8 px-4 py-2 rounded-full border border-primary/25 bg-primary/10 text-xs font-semibold tracking-widest uppercase text-primary">
              <span className="w-2 h-2 rounded-full bg-primary animate-pulse" />
              Available for New Projects
            </div>
            <h2 className="text-4xl md:text-6xl font-display font-bold tracking-tight mb-8">
              Ready to build{" "}
              <span className="text-gradient">something great?</span>
            </h2>
            <p className="text-xl text-muted-foreground mb-12 max-w-2xl mx-auto leading-relaxed">
              Tell us about your project and we'll get back within 24 hours to
              discuss how we can help.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link
                href="/contact"
                className="h-14 px-10 inline-flex items-center justify-center gap-2 rounded-lg bg-primary text-primary-foreground text-base font-semibold transition-all hover:bg-primary/90 hover:scale-[1.02] shadow-[0_0_40px_rgba(2,231,252,0.3)]"
              >
                Get in Touch
                <ArrowRight className="w-5 h-5" />
              </Link>
              <Link
                href="/services"
                className="h-14 px-10 inline-flex items-center justify-center gap-2 rounded-lg bg-white/5 text-foreground text-base font-semibold transition-all hover:bg-white/10 border border-white/15 backdrop-blur-sm"
              >
                Explore Services
              </Link>
            </div>
          </FadeIn>
        </div>
      </ParallaxSection>

      <Footer />
    </div>
  );
}
