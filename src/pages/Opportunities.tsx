import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Input } from "@/components/ui/input";
import { ChatbotIcon } from "@/components/ui/ChatbotIcon";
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
  Rocket,
  MessageCircle
} from "lucide-react";
import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { Upload } from "lucide-react";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogFooter,
} from "@/components/ui/dialog";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { useToast } from "@/hooks/use-toast";

interface Opportunity {
  id: string;
  title: string;
  type: string;
  mode: string;
  deadline: string;
  team_size: number;
  skills: string[];
  description: string;
  status: string;
  posted_by: string;
  created_at: string;
  image_path?: string;
  prize?: string;
  tags?: string[];
  icon?: any;
}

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
  const [postTeamRequestOpen, setPostTeamRequestOpen] = useState(false);
  const [teamRequestData, setTeamRequestData] = useState({
    name: "",
    lookingFor: "",
    competition: "",
    skills: "",
    message: "",
  });
  const [opportunities, setOpportunities] = useState<Opportunity[]>([]);
  const [loading, setLoading] = useState(true);
  const { toast } = useToast();

  useEffect(() => {
    const fetchOpportunities = async () => {
      try {
        setLoading(true);
        // Fetch approved opportunities only
        const response = await fetch('https://campusconnect-gdg-backend.onrender.com/api/opportunities');
        if (response.ok) {
          const data = await response.json();
          // Filter to only show approved opportunities
          const approvedOpportunities = data.filter((opp: Opportunity) => opp.status === 'approved');
          setOpportunities(approvedOpportunities);
        }
      } catch (error) {
        console.error('Error fetching opportunities:', error);
        toast({
          title: 'Error',
          description: 'Failed to fetch opportunities.',
          variant: 'destructive',
        });
      } finally {
        setLoading(false);
      }
    };

    fetchOpportunities();
  }, []);

  const handlePostTeamRequest = async () => {
    try {
      const token = localStorage.getItem('token');
      if (!token) {
        toast({
          title: 'Error',
          description: 'Please login to post a team request.',
          variant: 'destructive',
        });
        return;
      }

      // For now, just show success toast since we don't have a specific API endpoint
      toast({
        title: 'Success',
        description: 'Your team request has been posted!',
      });
      setPostTeamRequestOpen(false);
      setTeamRequestData({ name: "", lookingFor: "", competition: "", skills: "", message: "" });
    } catch (error) {
      console.error('Error posting team request:', error);
      toast({
        title: 'Error',
        description: 'An error occurred while posting your team request.',
        variant: 'destructive',
      });
    }
  };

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
              <div className="flex gap-3">
                <Link to="/post-opportunity">
                  <Button variant="default" size="lg" className="gap-2">
                    <Upload className="h-5 w-5" />
                    Post Opportunity
                  </Button>
                </Link>
                <Button variant="accent" size="lg" className="gap-2" onClick={() => setPostTeamRequestOpen(true)}>
                  <Users className="h-5 w-5" />
                  Post Team Request
                </Button>
              </div>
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
              {loading ? (
                <div className="text-center py-12">
                  <p className="text-muted-foreground">Loading opportunities...</p>
                </div>
              ) : opportunities.length === 0 ? (
                <div className="text-center py-12">
                  <Trophy className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
                  <h3 className="text-xl font-heading font-semibold mb-2">No Opportunities Yet</h3>
                  <p className="text-muted-foreground">Check back later for new opportunities!</p>
                </div>
              ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {opportunities.map((opp) => {
                    const Icon = opp.icon || Code; // Default icon
                    return (
                      <Card
                        key={opp.id}
                        className="hover:shadow-elevated hover:-translate-y-1 transition-all duration-300"
                      >
                        <CardHeader className="pb-3">
                          {opp.image_path ? (
                            <div className="mb-4">
                              <img
                                src={opp.image_path ? (opp.image_path.startsWith('http') ? opp.image_path : `https://campusconnect-gdg-backend.onrender.com${opp.image_path}`) : "/placeholder.svg"}
                                alt={opp.title}
                                className="w-full h-32 object-cover rounded-lg"
                              />
                            </div>
                          ) : (
                            <div className="mb-4">
                              <img
                                src="/placeholder.svg"
                                alt={opp.title}
                                className="w-full h-32 object-cover rounded-lg"
                              />
                            </div>
                          )}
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
                              <span className="text-foreground">Deadline: {new Date(opp.deadline).toLocaleDateString()}</span>
                            </div>
                            <div className="flex items-center gap-2 text-sm">
                              <Users className="h-4 w-4 text-muted-foreground" />
                              <span className="text-foreground">Team: {opp.team_size} members</span>
                            </div>
                            {opp.prize && (
                              <div className="flex items-center gap-2 text-sm">
                                <Trophy className="h-4 w-4 text-muted-foreground" />
                                <span className="text-foreground font-medium text-success">{opp.prize}</span>
                              </div>
                            )}
                          </div>

                          {opp.tags && opp.tags.length > 0 && (
                            <div className="flex flex-wrap gap-2 mb-4">
                              {opp.tags.map((tag) => (
                                <Badge key={tag} variant="outline" className="text-xs">
                                  {tag}
                                </Badge>
                              ))}
                            </div>
                          )}

                          <Link to={`/opportunities/${opp.id}`} className="block">
                            <Button variant="default" className="w-full gap-2">
                              View Details
                              <ExternalLink className="h-4 w-4" />
                            </Button>
                          </Link>
                        </CardContent>
                      </Card>
                    );
                  })}
                </div>
              )}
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
      <ChatbotIcon opportunities={opportunities} />
       
      {/* Post Team Request Dialog */}
      <Dialog open={postTeamRequestOpen} onOpenChange={setPostTeamRequestOpen}>
        <DialogContent className="sm:max-w-[600px]">
          <DialogHeader>
            <DialogTitle>Post Team Request</DialogTitle>
            <DialogDescription>
              Find teammates for your competition
            </DialogDescription>
          </DialogHeader>
          <div className="grid gap-4 py-4">
            <div className="grid grid-cols-4 items-center gap-4">
              <Label htmlFor="name" className="text-right">
                Your Name
              </Label>
              <Input
                id="name"
                value={teamRequestData.name}
                onChange={(e) => setTeamRequestData({ ...teamRequestData, name: e.target.value })}
                className="col-span-3"
                placeholder="Enter your name"
              />
            </div>
            <div className="grid grid-cols-4 items-center gap-4">
              <Label htmlFor="lookingFor" className="text-right">
                Looking For
              </Label>
              <Input
                id="lookingFor"
                value={teamRequestData.lookingFor}
                onChange={(e) => setTeamRequestData({ ...teamRequestData, lookingFor: e.target.value })}
                className="col-span-3"
                placeholder="e.g., Backend Developer, UI Designer"
              />
            </div>
            <div className="grid grid-cols-4 items-center gap-4">
              <Label htmlFor="competition" className="text-right">
                Competition
              </Label>
              <Input
                id="competition"
                value={teamRequestData.competition}
                onChange={(e) => setTeamRequestData({ ...teamRequestData, competition: e.target.value })}
                className="col-span-3"
                placeholder="e.g., HackMIT 2025"
              />
            </div>
            <div className="grid grid-cols-4 items-center gap-4">
              <Label htmlFor="skills" className="text-right">
                Your Skills
              </Label>
              <Input
                id="skills"
                value={teamRequestData.skills}
                onChange={(e) => setTeamRequestData({ ...teamRequestData, skills: e.target.value })}
                className="col-span-3"
                placeholder="e.g., React, Node.js, Figma"
              />
            </div>
            <div className="grid grid-cols-4 items-start gap-4">
              <Label htmlFor="message" className="text-right pt-2">
                Message
              </Label>
              <Textarea
                id="message"
                value={teamRequestData.message}
                onChange={(e) => setTeamRequestData({ ...teamRequestData, message: e.target.value })}
                className="col-span-3 min-h-[120px]"
                placeholder="Describe what you're looking for in teammates..."
              />
            </div>
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setPostTeamRequestOpen(false)}>
              Cancel
            </Button>
            <Button type="submit" onClick={handlePostTeamRequest}>
              Post Request
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
};

export default Opportunities;
