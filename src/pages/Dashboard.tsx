import { Link } from "react-router-dom";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { useAuth } from "@/context/AuthContext";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { 
  Plus, 
  MessageCircle, 
  Trophy, 
  ShoppingBag,
  Bell,
  ChevronRight,
  Clock,
  CheckCircle2,
  XCircle,
  Eye
} from "lucide-react";

const quickActions = [
  {
    title: "Post an Item",
    description: "Sell or rent your academic essentials",
    icon: Plus,
    link: "/upload-item",
    color: "primary",
  },
  {
    title: "Ask a Doubt",
    description: "Get help from seniors",
    icon: MessageCircle,
    link: "/community",
    color: "success",
  },
  {
    title: "Find Opportunities",
    description: "Discover competitions & hackathons",
    icon: Trophy,
    link: "/opportunities",
    color: "accent",
  },
];

const notifications = [
  {
    id: "1",
    type: "approved",
    message: "Your item 'Scientific Calculator' has been approved",
    time: "2 hours ago",
  },
  {
    id: "2",
    type: "reply",
    message: "Rahul M. replied to your question about DSA",
    time: "5 hours ago",
  },
  {
    id: "3",
    type: "pending",
    message: "Your item 'Drawing Kit' is pending approval",
    time: "1 day ago",
  },
  {
    id: "4",
    type: "opportunity",
    message: "New hackathon posted: HackMIT 2025",
    time: "2 days ago",
  },
];

const myItems = [
  {
    id: "1",
    name: "Scientific Calculator",
    status: "approved",
    views: 24,
  },
  {
    id: "2",
    name: "Drawing Kit",
    status: "pending",
    views: 0,
  },
  {
    id: "3",
    name: "Lab Coat",
    status: "rejected",
    views: 0,
    reason: "Image not clear",
  },
];

const colorStyles: Record<string, string> = {
  primary: "bg-primary/10 text-primary",
  success: "bg-success/10 text-success",
  accent: "bg-accent/10 text-accent",
};

const Dashboard = () => {
  const { user } = useAuth();
  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <main className="flex-1 bg-muted/30 py-8">
        <div className="container-main">
          {/* Welcome Section */}
          <div className="mb-8">
            <h1 className="text-3xl font-heading font-bold text-foreground mb-2">
              Welcome back, {user?.name || user?.email?.split('@')[0] || 'User'}! 👋
            </h1>
            <p className="text-muted-foreground">
              3rd Year, Computer Science Engineering
            </p>
          </div>

          {/* Quick Actions */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
            {quickActions.map((action) => {
              const Icon = action.icon;
              return (
                <Link key={action.title} to={action.link}>
                  <Card className="hover:shadow-elevated hover:-translate-y-1 transition-all duration-300 cursor-pointer h-full">
                    <CardContent className="p-6 flex items-start gap-4">
                      <div className={`w-12 h-12 rounded-xl ${colorStyles[action.color]} flex items-center justify-center flex-shrink-0`}>
                        <Icon className="h-6 w-6" />
                      </div>
                      <div className="flex-1">
                        <h3 className="font-heading font-semibold text-foreground mb-1">
                          {action.title}
                        </h3>
                        <p className="text-sm text-muted-foreground">
                          {action.description}
                        </p>
                      </div>
                      <ChevronRight className="h-5 w-5 text-muted-foreground" />
                    </CardContent>
                  </Card>
                </Link>
              );
            })}
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* My Items */}
            <div className="lg:col-span-2">
              <Card>
                <CardHeader className="flex flex-row items-center justify-between">
                  <CardTitle className="flex items-center gap-2">
                    <ShoppingBag className="h-5 w-5" />
                    My Posted Items
                  </CardTitle>
                  <Link to="/upload-item">
                    <Button variant="soft" size="sm" className="gap-2">
                      <Plus className="h-4 w-4" />
                      New Item
                    </Button>
                  </Link>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {myItems.map((item) => (
                      <div
                        key={item.id}
                        className="flex items-center justify-between p-4 rounded-xl bg-muted/50 hover:bg-muted transition-colors"
                      >
                        <div className="flex items-center gap-4">
                          <div className="w-12 h-12 rounded-lg bg-card border border-border flex items-center justify-center">
                            <ShoppingBag className="h-5 w-5 text-muted-foreground" />
                          </div>
                          <div>
                            <h4 className="font-medium text-foreground">{item.name}</h4>
                            {item.status === "rejected" && (
                              <p className="text-xs text-destructive">{item.reason}</p>
                            )}
                          </div>
                        </div>
                        <div className="flex items-center gap-4">
                          {item.status === "approved" && (
                            <span className="flex items-center gap-1 text-sm text-muted-foreground">
                              <Eye className="h-4 w-4" />
                              {item.views}
                            </span>
                          )}
                          <Badge
                            variant={
                              item.status === "approved"
                                ? "approved"
                                : item.status === "pending"
                                ? "pending"
                                : "rejected"
                            }
                            className="gap-1"
                          >
                            {item.status === "approved" && <CheckCircle2 className="h-3 w-3" />}
                            {item.status === "pending" && <Clock className="h-3 w-3" />}
                            {item.status === "rejected" && <XCircle className="h-3 w-3" />}
                            {item.status.charAt(0).toUpperCase() + item.status.slice(1)}
                          </Badge>
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Notifications */}
            <div>
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Bell className="h-5 w-5" />
                    Notifications
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {notifications.map((notif) => (
                      <div
                        key={notif.id}
                        className="flex gap-3 p-3 rounded-xl hover:bg-muted/50 transition-colors cursor-pointer"
                      >
                        <div
                          className={`w-2 h-2 rounded-full mt-2 flex-shrink-0 ${
                            notif.type === "approved"
                              ? "bg-success"
                              : notif.type === "pending"
                              ? "bg-warning"
                              : notif.type === "reply"
                              ? "bg-primary"
                              : "bg-accent"
                          }`}
                        />
                        <div>
                          <p className="text-sm text-foreground">{notif.message}</p>
                          <span className="text-xs text-muted-foreground">{notif.time}</span>
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
};

export default Dashboard;
