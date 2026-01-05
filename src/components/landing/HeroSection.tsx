import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { ShoppingBag, Users, ArrowRight, Sparkles } from "lucide-react";

export function HeroSection() {
  return (
    <section className="relative overflow-hidden py-16 md:py-24">
      {/* Background Gradient */}
      <div className="absolute inset-0 bg-[var(--gradient-hero)]" />
      <div className="absolute top-20 left-10 w-72 h-72 bg-primary/20 rounded-full blur-3xl" />
      <div className="absolute bottom-10 right-10 w-80 h-80 bg-accent/20 rounded-full blur-3xl" />
      
      <div className="container-main relative">
        <div className="max-w-3xl mx-auto text-center">
          {/* Badge */}
          <div className="inline-flex items-center gap-2 bg-primary/10 text-primary px-4 py-2 rounded-full text-sm font-medium mb-6 animate-fade-in">
            <Sparkles className="h-4 w-4" />
            Built for Day Scholar Students
          </div>

          {/* Headline */}
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-heading font-bold text-foreground mb-6 animate-slide-up">
            Connect. Share. Grow —{" "}
            <span className="text-gradient">Together on Campus</span>
          </h1>

          {/* Subtext */}
          <p className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto mb-8 animate-slide-up" style={{ animationDelay: "0.1s" }}>
            A verified campus platform for resources, guidance, and opportunities. 
            No hostel? No problem — we've got your back.
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center animate-slide-up" style={{ animationDelay: "0.2s" }}>
            <Link to="/marketplace">
              <Button size="xl" variant="hero" className="w-full sm:w-auto group">
                <ShoppingBag className="h-5 w-5" />
                Explore Marketplace
                <ArrowRight className="h-4 w-4 group-hover:translate-x-1 transition-transform" />
              </Button>
            </Link>
            <Link to="/community">
              <Button size="xl" variant="outline" className="w-full sm:w-auto">
                <Users className="h-5 w-5" />
                Join Community
              </Button>
            </Link>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-3 gap-6 mt-14 pt-10 border-t border-border/50 animate-slide-up" style={{ animationDelay: "0.3s" }}>
            <div>
              <div className="text-3xl md:text-4xl font-heading font-bold text-primary">500+</div>
              <div className="text-sm text-muted-foreground mt-1">Students Connected</div>
            </div>
            <div>
              <div className="text-3xl md:text-4xl font-heading font-bold text-success">200+</div>
              <div className="text-sm text-muted-foreground mt-1">Items Exchanged</div>
            </div>
            <div>
              <div className="text-3xl md:text-4xl font-heading font-bold text-accent">50+</div>
              <div className="text-sm text-muted-foreground mt-1">Teams Formed</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
