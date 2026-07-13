import { useEffect } from "react";
import { Link } from "wouter";
import Nav from "@/components/Nav";
import Footer from "@/components/Footer";
import ParallaxSection from "@/components/ParallaxSection";
import { FadeIn, StaggerContainer, StaggerItem } from "@/components/Animations";
import { ArrowRight, Monitor, Smartphone, Cloud, Link2, PenTool, Settings, RefreshCw, CheckCircle2 } from "lucide-react";

const BG_CODE_SCREEN = "/images/bg-code-screen.jpg";
const BG_SERVER = "/images/bg-server-room.jpg";

const SERVICES = [
  {
    tag: "01",
    title: "Web Application Development",
    short: "Scalable, high-performance web apps built with modern frameworks.",
    desc: "We design and build production-grade web applications — from MVPs to complex enterprise platforms. Whether you need a customer-facing product, an internal tool, or a SaaS platform, we architect it for performance, maintainability, and growth.",
    features: ["React / Next.js / Vue frontends", "RESTful & GraphQL APIs", "Authentication & authorisation", "Real-time features", "Progressive Web Apps (PWA)", "Performance optimisation"],
    icon: Monitor,
  },
  {
    tag: "02",
    title: "Mobile App Development",
    short: "Cross-platform iOS and Android apps with native-quality experiences.",
    desc: "We build high-quality mobile applications using React Native and Flutter, delivering one codebase that runs natively on both iOS and Android. Our mobile apps are fast, intuitive, and designed to retain users.",
    features: ["React Native & Flutter", "iOS & Android deployment", "Offline-first architecture", "Push notifications", "In-app payments", "App Store submission"],
    icon: Smartphone,
  },
  {
    tag: "03",
    title: "Cloud & DevOps",
    short: "Infrastructure design, CI/CD pipelines, and cloud architecture.",
    desc: "We design and operate cloud infrastructure that scales with your business. From initial architecture decisions to day-to-day operations, we set up CI/CD pipelines, containerise your apps, and monitor production systems.",
    features: ["AWS, GCP & Azure", "Docker & Kubernetes", "CI/CD pipeline setup", "Infrastructure as Code", "Monitoring & alerting", "Cost optimisation"],
    icon: Cloud,
  },
  {
    tag: "04",
    title: "API Development & Integration",
    short: "RESTful & GraphQL APIs, third-party integrations, and microservices.",
    desc: "We build the connective tissue that makes modern software work. Whether you need a new API from scratch, integrations with third-party services, or a microservices migration, we engineer it for reliability and scale.",
    features: ["RESTful API design", "GraphQL APIs", "Third-party integrations", "Payment gateway setup", "Webhook systems", "API documentation"],
    icon: Link2,
  },
  {
    tag: "05",
    title: "UI/UX Design",
    short: "User-centred design that converts — wireframes to pixel-perfect interfaces.",
    desc: "Good design isn't decoration — it's how your product works. Our design team conducts user research, builds information architecture, prototypes interactions, and delivers pixel-perfect Figma handoffs.",
    features: ["User research", "Information architecture", "Wireframing & prototyping", "High-fidelity UI design", "Design systems", "Usability testing"],
    icon: PenTool,
  },
  {
    tag: "06",
    title: "Custom Software Solutions",
    short: "Bespoke software tailored to your exact workflow and business needs.",
    desc: "When off-the-shelf software doesn't fit, we build from scratch. ERP systems, workflow automation tools, internal dashboards, data pipelines — we scope, architect, and deliver custom software that fits your processes exactly.",
    features: ["ERP & business systems", "Workflow automation", "Data pipelines", "Legacy modernisation", "Internal tooling", "SaaS product development"],
    icon: Settings,
  },
  {
    tag: "07",
    title: "Systems Management & Upgrades",
    short: "Ongoing management, maintenance, and upgrades for the systems you already run.",
    desc: "We don't just build and walk away. We manage and upgrade existing systems — patching, dependency and framework upgrades, performance tuning, and security hardening — so what you already have keeps running reliably as your needs grow.",
    features: ["Ongoing system management", "Version & framework upgrades", "Security patching", "Performance tuning", "Server & database maintenance", "Uptime monitoring & support"],
    icon: RefreshCw,
  },
];

const TECHNOLOGIES = [
  { category: "Frontend",  items: ["React", "Next.js", "Vue.js", "TypeScript", "Tailwind CSS"] },
  { category: "Mobile",   items: ["React Native", "Flutter", "Expo", "Swift", "Kotlin"] },
  { category: "Backend",  items: ["Node.js", "Django", "FastAPI", "Go", "Express.js"] },
  { category: "Database", items: ["PostgreSQL", "MongoDB", "Redis", "MySQL", "Supabase"] },
  { category: "Cloud",    items: ["AWS", "Google Cloud", "Azure", "Docker", "Kubernetes"] },
  { category: "Tools",    items: ["Git", "CI/CD", "Figma", "Terraform", "Datadog"] },
];

export default function Services() {
  useEffect(() => { window.scrollTo(0, 0); }, []);

  return (
    <div className="min-h-screen bg-background">
      <Nav />

      <ParallaxSection
        image={BG_CODE_SCREEN}
        overlayOpacity={0.80}
        tint="linear-gradient(135deg, rgba(2,231,252,0.06) 0%, rgba(8,12,24,0) 60%)"
        minHeight="min-h-0"
        className="pt-40 pb-28"
      >
        <div className="max-w-7xl mx-auto px-6 md:px-10">
          <FadeIn>
            <div className="inline-flex items-center gap-2 mb-6 px-3 py-1.5 rounded-full border border-primary/20 bg-primary/10 text-xs font-semibold tracking-widest uppercase text-primary">
              Services
            </div>
            <h1 className="text-5xl md:text-7xl font-display font-bold tracking-tight mb-8">
              Everything You Need<br />
              <span className="text-primary">to Ship & Scale</span>
            </h1>
            <p className="text-xl text-muted-foreground max-w-2xl leading-relaxed font-medium">
              From initial concept to production infrastructure — we cover the full software delivery lifecycle.
            </p>
          </FadeIn>
        </div>
      </ParallaxSection>

      <section className="py-24 bg-background">
        <div className="max-w-7xl mx-auto px-6 md:px-10 flex flex-col gap-6">
          {SERVICES.map((s, i) => {
            const Icon = s.icon;
            return (
              <FadeIn key={s.tag} delay={i * 0.04}>
                <div className="bg-card border border-border rounded-2xl p-8 md:p-10 hover:border-primary/30 transition-colors duration-300 group">
                  <div className="flex flex-col md:flex-row md:items-start gap-8">
                    <div className="flex items-center gap-5 flex-shrink-0">
                      <span className="text-3xl font-display font-bold text-primary/20">{s.tag}</span>
                      <div className="w-12 h-12 rounded-xl bg-primary/10 border border-primary/20 flex items-center justify-center group-hover:bg-primary/15 transition-colors">
                        <Icon className="w-5 h-5 text-primary" />
                      </div>
                    </div>
                    <div className="flex-1">
                      <h3 className="text-xl md:text-2xl font-display font-bold text-foreground mb-2">{s.title}</h3>
                      <p className="text-primary/80 font-medium mb-4 text-sm">{s.short}</p>
                      <p className="text-muted-foreground leading-relaxed mb-6 max-w-2xl">{s.desc}</p>
                      <div className="flex flex-wrap gap-2">
                        {s.features.map((f) => (
                          <span key={f} className="flex items-center gap-2 text-sm px-4 py-2 rounded-lg font-medium text-muted-foreground bg-secondary border border-border">
                            <CheckCircle2 className="w-3.5 h-3.5 text-primary/60 flex-shrink-0" />
                            {f}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              </FadeIn>
            );
          })}
        </div>
      </section>

      <ParallaxSection
        image={BG_SERVER}
        overlayOpacity={0.82}
        minHeight="min-h-0"
        className="py-32"
      >
        <div className="max-w-7xl mx-auto px-6 md:px-10">
          <FadeIn className="mb-16">
            <div className="inline-flex items-center gap-2 mb-6 px-3 py-1.5 rounded-full border border-primary/20 bg-primary/10 text-xs font-semibold tracking-widest uppercase text-primary">
              Technology
            </div>
            <h2 className="text-4xl md:text-5xl font-display font-bold tracking-tight mb-6">
              Our <span className="text-primary">Tech Stack</span>
            </h2>
            <p className="text-lg text-muted-foreground leading-relaxed max-w-xl">
              We choose mature, ecosystem-backed technologies that offer long-term stability and developer velocity.
            </p>
          </FadeIn>

          <StaggerContainer className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {TECHNOLOGIES.map((g) => (
              <StaggerItem key={g.category}>
                <div className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-2xl p-8 hover:border-primary/30 transition-colors duration-300 h-full">
                  <div className="flex items-center gap-3 mb-6">
                    <div className="w-2 h-2 rounded-full bg-primary" />
                    <span className="text-sm font-bold tracking-widest uppercase text-foreground">{g.category}</span>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {g.items.map((item) => (
                      <span key={item} className="text-sm px-4 py-2 rounded-lg font-medium text-muted-foreground bg-white/5 border border-white/10">
                        {item}
                      </span>
                    ))}
                  </div>
                </div>
              </StaggerItem>
            ))}
          </StaggerContainer>
        </div>
      </ParallaxSection>

      <section className="py-32 bg-primary text-primary-foreground text-center px-6">
        <FadeIn className="max-w-3xl mx-auto">
          <h2 className="text-4xl md:text-5xl font-display font-bold tracking-tight mb-8">
            Ready to get started?
          </h2>
          <p className="text-xl text-primary-foreground/80 mb-12 leading-relaxed">
            Tell us what you're building and we'll put together the right team for you.
          </p>
          <Link
            href="/contact"
            className="h-14 px-10 inline-flex items-center justify-center gap-2 rounded-lg bg-background text-foreground text-base font-semibold transition-all hover:bg-secondary hover:scale-[1.02]"
          >
            Start a Conversation
            <ArrowRight className="w-5 h-5" />
          </Link>
        </FadeIn>
      </section>

      <Footer />
    </div>
  );
}
