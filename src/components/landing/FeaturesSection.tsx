import { ShoppingBag, MessageCircle, Trophy, ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";

const features = [
  {
    icon: ShoppingBag,
    title: "Buy & Sell Academic Essentials",
    description: "Exchange calculators, lab coats, drawing kits, and textbooks with verified students. Save money and help juniors.",
    color: "primary",
    link: "/marketplace",
    linkText: "Browse Marketplace",
  },
  {
    icon: MessageCircle,
    title: "Ask Seniors, Resolve Doubts",
    description: "Connect with seniors for academic guidance, placement tips, and project help. Get answers from those who've been there.",
    color: "success",
    link: "/community",
    linkText: "Join Discussions",
  },
  {
    icon: Trophy,
    title: "Find Competitions & Teammates",
    description: "Discover hackathons, coding contests, and design challenges. Form teams with skilled peers who share your interests.",
    color: "accent",
    link: "/opportunities",
    linkText: "Explore Opportunities",
  },
];

const colorStyles: Record<string, { bg: string; icon: string; button: string }> = {
  primary: {
    bg: "bg-primary/10",
    icon: "text-primary",
    button: "soft",
  },
  success: {
    bg: "bg-success/10",
    icon: "text-success",
    button: "soft-success",
  },
  accent: {
    bg: "bg-accent/10",
    icon: "text-accent",
    button: "soft-accent",
  },
};

export function FeaturesSection() {
  return (
    <section className="py-16 md:py-24">
      <div className="container-main">
        <div className="text-center mb-14">
          <h2 className="text-3xl md:text-4xl font-heading font-bold text-foreground mb-4">
            Everything You Need, <span className="text-primary">One Platform</span>
          </h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            Built by students, for students. Simple tools that make campus life better.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {features.map((feature, index) => {
            const Icon = feature.icon;
            const styles = colorStyles[feature.color];
            return (
              <div
                key={index}
                className="group p-8 bg-card rounded-3xl border border-border/50 shadow-soft hover:shadow-elevated transition-all duration-300 hover:-translate-y-1 animate-scale-in"
                style={{ animationDelay: `${index * 0.15}s` }}
              >
                <div className={`w-14 h-14 rounded-2xl ${styles.bg} flex items-center justify-center mb-6`}>
                  <Icon className={`h-7 w-7 ${styles.icon}`} />
                </div>
                <h3 className="text-xl font-heading font-semibold text-foreground mb-3">
                  {feature.title}
                </h3>
                <p className="text-muted-foreground mb-6 leading-relaxed">
                  {feature.description}
                </p>
                <Link to={feature.link}>
                  <Button variant={styles.button as "soft" | "soft-success" | "soft-accent"} className="group/btn">
                    {feature.linkText}
                    <ArrowRight className="h-4 w-4 group-hover/btn:translate-x-1 transition-transform" />
                  </Button>
                </Link>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
