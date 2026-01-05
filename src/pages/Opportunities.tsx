import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Input } from "@/components/ui/input";
import { 
  Trophy, 
  Search, 
  Calendar, 
  Users, 
  MapPin, 
  ExternalLink,
  Code,
  Palette,
  Lightbulb,
  Rocket
} from "lucide-react";

const opportunities = [
  {
    id: "1",
    title: "HackMIT 2025",
    type: "Hackathon",
    mode: "Hybrid",
    deadline: "March 15, 2025",
    teamSize: "2-4 members",
    prize: "$10,000",
    description: "One of the largest collegiate hackathons. Build something amazing in 24 hours!",
    tags: ["Coding", "AI/ML", "Web Dev"],
    icon: Code,
  },
  {
    id: "2",
    title: "Adobe Design Challenge",
    type: "Design Contest",
    mode: "Online",
    deadline: "April 5, 2025",
    teamSize: "Individual",
    prize: "Internship + $5,000",
    description: "Showcase your design skills and win an internship opportunity at Adobe.",
    tags: ["UI/UX", "Graphic Design"],
    icon: Palette,
  },
  {
    id: "3",
    title: "Smart India Hackathon",
    type: "Hackathon",
    mode: "Offline",
    deadline: "February 28, 2025",
    teamSize: "6 members",
    prize: "₹1,00,000",
    description: "India's biggest hackathon to solve real-world problems for government and industry.",
    tags: ["Innovation", "Problem Solving"],
    icon: Lightbulb,
  },
  {
    id: "4",
    title: "Google Solution Challenge",
    type: "Competition",
    mode: "Online",
    deadline: "March 31, 2025",
    teamSize: "2-4 members",
    prize: "$3,000 + Mentorship",
    description: "Build solutions using Google technologies to address UN's SDGs.",
    tags: ["Google Tech", "Social Impact"],
    icon: Rocket,
  },
];

const teamRequests = [
  {
    id: "1",
    name: "Aditya R.",
    looking: "Looking for ML Engineer",
    competition: "HackMIT 2025",
    skills: ["Frontend Dev", "React"],
    message: "We have a frontend dev and designer. Need someone with ML experience for our project.",
  },
  {
    id: "2",
    name: "Sneha P.",
    looking: "Looking for Backend Dev",
    competition: "Smart India Hackathon",
    skills: ["UI/UX Design", "Figma"],
    message: "Forming a team for SIH. Have 3 members already. Need backend expertise!",
  },
];

const Opportunities = () => {
  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <main className="flex-1 bg-muted/30">
        {/* Header */}
        <div className="bg-card border-b border-border/50 py-8">
          <div className="container-main">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
              <div>
                <h1 className="text-3xl font-heading font-bold text-foreground">
                  Opportunities
                </h1>
                <p className="text-muted-foreground mt-1">
                  Discover competitions, hackathons, and find teammates
                </p>
              </div>
              <Button variant="accent" size="lg" className="gap-2">
                <Users className="h-5 w-5" />
                Post Team Request
              </Button>
            </div>

            {/* Search */}
            <div className="relative mt-6 max-w-xl">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
              <Input
                placeholder="Search opportunities..."
                className="pl-12"
              />
            </div>
          </div>
        </div>

        {/* Content */}
        <div className="container-main py-8">
          <Tabs defaultValue="opportunities" className="space-y-6">
            <TabsList className="bg-card border border-border/50">
              <TabsTrigger value="opportunities" className="gap-2">
                <Trophy className="h-4 w-4" />
                Competitions
              </TabsTrigger>
              <TabsTrigger value="teams" className="gap-2">
                <Users className="h-4 w-4" />
                Find Teammates
              </TabsTrigger>
            </TabsList>

            <TabsContent value="opportunities" className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {opportunities.map((opp) => {
                  const Icon = opp.icon;
                  return (
                    <Card
                      key={opp.id}
                      className="hover:shadow-elevated hover:-translate-y-1 transition-all duration-300"
                    >
                      <CardHeader className="pb-3">
                        <div className="flex items-start gap-4">
                          <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center flex-shrink-0">
                            <Icon className="h-6 w-6 text-primary" />
                          </div>
                          <div className="flex-1">
                            <div className="flex items-center gap-2 mb-1">
                              <Badge variant="secondary">{opp.type}</Badge>
                              <Badge variant={opp.mode === "Online" ? "info" : opp.mode === "Offline" ? "warning" : "success"}>
                                {opp.mode}
                              </Badge>
                            </div>
                            <h3 className="font-heading font-semibold text-lg text-foreground">
                              {opp.title}
                            </h3>
                          </div>
                        </div>
                      </CardHeader>
                      <CardContent>
                        <p className="text-muted-foreground text-sm mb-4">
                          {opp.description}
                        </p>

                        <div className="space-y-2 mb-4">
                          <div className="flex items-center gap-2 text-sm">
                            <Calendar className="h-4 w-4 text-muted-foreground" />
                            <span className="text-foreground">Deadline: {opp.deadline}</span>
                          </div>
                          <div className="flex items-center gap-2 text-sm">
                            <Users className="h-4 w-4 text-muted-foreground" />
                            <span className="text-foreground">{opp.teamSize}</span>
                          </div>
                          <div className="flex items-center gap-2 text-sm">
                            <Trophy className="h-4 w-4 text-muted-foreground" />
                            <span className="text-foreground font-medium text-success">{opp.prize}</span>
                          </div>
                        </div>

                        <div className="flex flex-wrap gap-2 mb-4">
                          {opp.tags.map((tag) => (
                            <Badge key={tag} variant="outline" className="text-xs">
                              {tag}
                            </Badge>
                          ))}
                        </div>

                        <Button variant="default" className="w-full gap-2">
                          View Details
                          <ExternalLink className="h-4 w-4" />
                        </Button>
                      </CardContent>
                    </Card>
                  );
                })}
              </div>
            </TabsContent>

            <TabsContent value="teams" className="space-y-4">
              {teamRequests.map((request) => (
                <Card key={request.id} className="hover:shadow-elevated transition-all duration-300">
                  <CardContent className="pt-6">
                    <div className="flex items-start justify-between gap-4">
                      <div className="flex-1">
                        <div className="flex items-center gap-3 mb-2">
                          <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center">
                            <Users className="h-5 w-5 text-primary" />
                          </div>
                          <div>
                            <h3 className="font-heading font-semibold text-foreground">
                              {request.name}
                            </h3>
                            <span className="text-sm text-accent font-medium">
                              {request.looking}
                            </span>
                          </div>
                        </div>

                        <div className="flex items-center gap-2 mb-3">
                          <Badge variant="secondary">{request.competition}</Badge>
                        </div>

                        <p className="text-muted-foreground text-sm mb-3">
                          {request.message}
                        </p>

                        <div className="flex flex-wrap gap-2">
                          <span className="text-xs text-muted-foreground">Has skills:</span>
                          {request.skills.map((skill) => (
                            <Badge key={skill} variant="outline" className="text-xs">
                              {skill}
                            </Badge>
                          ))}
                        </div>
                      </div>

                      <Button variant="soft" size="sm">
                        Connect
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              ))}

              <Card className="border-dashed border-2 bg-transparent">
                <CardContent className="py-8 text-center">
                  <Users className="h-10 w-10 text-muted-foreground mx-auto mb-3" />
                  <h3 className="font-heading font-semibold mb-2">Looking for teammates?</h3>
                  <p className="text-sm text-muted-foreground mb-4">
                    Post your skills and the competition you're targeting
                  </p>
                  <Button variant="accent">Post Team Request</Button>
                </CardContent>
              </Card>
            </TabsContent>
          </Tabs>
        </div>
      </main>
      <Footer />
    </div>
  );
};

export default Opportunities;
