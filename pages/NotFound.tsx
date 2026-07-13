import { Link } from "wouter";
import { ArrowLeft } from "lucide-react";

export default function NotFound() {
  return (
    <div className="min-h-screen bg-background flex items-center justify-center px-6">
      <div className="text-center max-w-lg">
        <p className="text-8xl font-display font-bold text-primary/20 mb-6">404</p>
        <h1 className="text-3xl font-display font-bold text-foreground mb-4">Page not found</h1>
        <p className="text-muted-foreground leading-relaxed mb-10">
          The page you're looking for doesn't exist or has been moved.
        </p>
        <Link
          href="/"
          className="inline-flex items-center gap-2 h-12 px-6 rounded-lg bg-primary text-primary-foreground font-semibold transition-all hover:bg-primary/90"
        >
          <ArrowLeft className="w-4 h-4" />
          Back to Home
        </Link>
      </div>
    </div>
  );
}
