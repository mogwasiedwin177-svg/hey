import { Link } from "wouter";

const LOGO = "/images/logo-mark.png";

export default function Footer() {
  return (
    <footer className="border-t border-border bg-background py-16 md:py-24">
      <div className="max-w-7xl mx-auto px-6 md:px-10">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-16">
          <div className="md:col-span-2">
            <Link href="/" className="flex items-center gap-3 mb-6">
              <img src={LOGO} alt="Graundra" className="h-7 w-auto opacity-90" />
              <span className="font-display font-bold text-xl text-foreground tracking-tight">
                Graundra
              </span>
            </Link>
            <p className="text-sm text-muted-foreground leading-relaxed max-w-xs">
              Kenya-based software engineering company specializing in custom software development,
              enterprise systems, web and mobile applications, cloud solutions and ongoing technical support. 
              We design, build, deploy and maintain reliable software for businesses, organizations and institutions.
            </p>
          </div>
          <div>
            <h4 className="text-sm font-semibold text-foreground mb-6">
              Company
            </h4>
            <ul className="space-y-4">
              {[
                { label: "Home", href: "/" },
                { label: "Services", href: "/services" },
                { label: "Portfolio", href: "/portfolio" },
                { label: "About Us", href: "/about" },
                { label: "Contact", href: "/contact" },
              ].map((item) => (
                <li key={item.label}>
                  <Link
                    href={item.href}
                    className="text-sm text-muted-foreground hover:text-primary transition-colors"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h4 className="text-sm font-semibold text-foreground mb-6">Legal</h4>
            <ul className="space-y-4">
              {[
                { label: "Terms & Conditions", href: "/terms" },
                { label: "Privacy Policy", href: "/privacy" },
                { label: "Cookie Policy", href: "/cookies" },
                { label: "Acceptable Use", href: "/acceptable-use" },
              ].map((item) => (
                <li key={item.label}>
                  <Link
                    href={item.href}
                    className="text-sm text-muted-foreground hover:text-primary transition-colors"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>
        <div className="border-t border-border pt-8 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-sm text-muted-foreground">
            © {new Date().getFullYear()} Graundra. All rights reserved.
          </p>
          <p className="text-sm text-muted-foreground">
            Nairobi, Kenya ·{" "}
            <a
              href="mailto:contact@graundra.com"
              className="hover:text-primary transition-colors"
            >
              contact@graundra.com
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}
