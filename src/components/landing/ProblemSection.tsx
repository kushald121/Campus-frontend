import { AlertCircle, Clock, Users, HelpCircle } from "lucide-react";

const problems = [
  {
    icon: AlertCircle,
    title: "No access to senior resources",
    description: "Expensive books, lab coats, and equipment you can't find locally",
  },
  {
    icon: Clock,
    title: "Limited campus time",
    description: "Day scholars miss out on organic peer connections and networking",
  },
  {
    icon: Users,
    title: "Hard to find teammates",
    description: "Hackathons and competitions need teams, but you don't know who's interested",
  },
  {
    icon: HelpCircle,
    title: "No guidance channel",
    description: "Questions about courses, placements, and projects go unanswered",
  },
];

export function ProblemSection() {
  return (
    <section className="py-16 md:py-24 bg-muted/50">
      <div className="container-main">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-heading font-bold text-foreground mb-4">
            No Hostel? <span className="text-accent">No Problem.</span>
          </h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            We understand the unique challenges day scholars face. That's why we built CampusConnect.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-4xl mx-auto">
          {problems.map((problem, index) => {
            const Icon = problem.icon;
            return (
              <div
                key={index}
                className="flex gap-4 p-6 bg-card rounded-2xl border border-border/50 shadow-soft hover:shadow-elevated transition-all duration-300 animate-slide-up"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <div className="flex-shrink-0">
                  <div className="w-12 h-12 rounded-xl bg-accent/10 flex items-center justify-center">
                    <Icon className="h-6 w-6 text-accent" />
                  </div>
                </div>
                <div>
                  <h3 className="font-heading font-semibold text-foreground mb-1">
                    {problem.title}
                  </h3>
                  <p className="text-sm text-muted-foreground">
                    {problem.description}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
