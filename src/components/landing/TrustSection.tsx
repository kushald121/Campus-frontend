import { ShieldCheck, Users, Lock, CheckCircle2 } from "lucide-react";

const trustPoints = [
  {
    icon: ShieldCheck,
    title: "College Verified",
    description: "Only students with valid college email can join",
  },
  {
    icon: Lock,
    title: "Safe & Secure",
    description: "Admin-approved listings and moderated content",
  },
  {
    icon: Users,
    title: "Student-First",
    description: "Built by students who understand your needs",
  },
  {
    icon: CheckCircle2,
    title: "Trusted Community",
    description: "Real profiles, real students, real connections",
  },
];

export function TrustSection() {
  return (
    <section className="py-16 md:py-20 bg-gradient-to-br from-primary/5 via-background to-success/5">
      <div className="container-main">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-heading font-bold text-foreground mb-4">
            A Platform You Can <span className="text-success">Trust</span>
          </h2>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          {trustPoints.map((point, index) => {
            const Icon = point.icon;
            return (
              <div
                key={index}
                className="text-center p-6 animate-fade-in"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <div className="w-14 h-14 rounded-2xl bg-success/10 flex items-center justify-center mx-auto mb-4">
                  <Icon className="h-7 w-7 text-success" />
                </div>
                <h3 className="font-heading font-semibold text-foreground mb-2">
                  {point.title}
                </h3>
                <p className="text-sm text-muted-foreground">
                  {point.description}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
