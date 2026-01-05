import { Link } from "react-router-dom";
import { ShieldCheck, Users, Heart } from "lucide-react";

export function Footer() {
  return (
    <footer className="bg-foreground text-background py-12 mt-auto">
      <div className="container-main">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Brand */}
          <div className="md:col-span-2">
            <Link to="/" className="flex items-center gap-2 mb-4">
              <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-primary">
                <span className="text-lg font-bold text-primary-foreground">C</span>
              </div>
              <span className="text-xl font-heading font-bold">
                Campus<span className="text-primary">Connect</span>
              </span>
            </Link>
            <p className="text-background/70 max-w-sm mb-6">
              A verified campus platform for day scholars to share resources, get guidance, and discover opportunities.
            </p>
            <div className="flex gap-4">
              <div className="flex items-center gap-2 text-sm text-background/70">
                <ShieldCheck className="h-4 w-4 text-success" />
                College Verified
              </div>
              <div className="flex items-center gap-2 text-sm text-background/70">
                <Users className="h-4 w-4 text-primary" />
                Student First
              </div>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-heading font-semibold mb-4">Quick Links</h4>
            <ul className="space-y-2">
              <li>
                <Link to="/marketplace" className="text-background/70 hover:text-primary transition-colors">
                  Marketplace
                </Link>
              </li>
              <li>
                <Link to="/community" className="text-background/70 hover:text-primary transition-colors">
                  Community
                </Link>
              </li>
              <li>
                <Link to="/opportunities" className="text-background/70 hover:text-primary transition-colors">
                  Opportunities
                </Link>
              </li>
            </ul>
          </div>

          {/* Support */}
          <div>
            <h4 className="font-heading font-semibold mb-4">Support</h4>
            <ul className="space-y-2">
              <li>
                <Link to="/help" className="text-background/70 hover:text-primary transition-colors">
                  Help Center
                </Link>
              </li>
              <li>
                <Link to="/guidelines" className="text-background/70 hover:text-primary transition-colors">
                  Guidelines
                </Link>
              </li>
              <li>
                <Link to="/contact" className="text-background/70 hover:text-primary transition-colors">
                  Contact Us
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-background/10 mt-10 pt-6 flex flex-col sm:flex-row justify-between items-center gap-4">
          <p className="text-sm text-background/60">
            © 2025 CampusConnect. Made with{" "}
            <Heart className="inline h-3 w-3 text-accent fill-accent" /> for students.
          </p>
          <div className="flex gap-6 text-sm text-background/60">
            <Link to="/privacy" className="hover:text-primary transition-colors">
              Privacy
            </Link>
            <Link to="/terms" className="hover:text-primary transition-colors">
              Terms
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
