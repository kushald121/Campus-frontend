import { useState, useEffect } from "react";
import { useParams, Link } from "react-router-dom";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Skeleton } from "@/components/ui/skeleton";
import { ArrowLeft, Calendar, Users, Trophy, MapPin, ExternalLink, Code } from "lucide-react";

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
  location?: string;
  icon?: any;
}

const OpportunityDetail = () => {
  const { id } = useParams<{ id: string }>();
  const [opportunity, setOpportunity] = useState<Opportunity | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchOpportunity = async () => {
      try {
        setLoading(true);
        setError(null);
        
        // Fetch the opportunity from the API
        const response = await fetch(`https://campusconnect-gdg-backend.onrender.com/api/opportunities/${id}`);
        
        if (response.ok) {
          const data = await response.json();
          
          // Transform the data to match the Opportunity interface
          const transformedOpportunity: Opportunity = {
            id: data.id,
            title: data.title,
            type: data.type,
            mode: data.mode,
            deadline: data.deadline,
            team_size: data.team_size,
            skills: data.skills || [],
            description: data.description,
            status: data.status,
            posted_by: data.posted_by,
            created_at: data.created_at,
            image_path: data.image_path ? `https://campusconnect-gdg-backend.onrender.com${data.image_path}` : undefined,
            prize: data.prize,
            tags: data.tags || [],
            location: data.location,
            icon: data.icon || Code,
          };
          
          setOpportunity(transformedOpportunity);
        } else {
          setError("Opportunity not found");
        }
      } catch (err) {
        setError("Failed to load opportunity details");
        console.error("Error fetching opportunity:", err);
      } finally {
        setLoading(false);
      }
    };

    fetchOpportunity();
  }, [id]);

  if (loading) {
    return (
      <div className="min-h-screen flex flex-col">
        <Navbar />
        <main className="flex-1 bg-muted/30">
          <div className="container-main py-8">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              <div className="space-y-4">
                <Skeleton className="aspect-[4/3] w-full" />
                <div className="space-y-2">
                  <Skeleton className="h-6 w-3/4" />
                  <Skeleton className="h-4 w-1/2" />
                </div>
              </div>
              <div className="space-y-4">
                <Skeleton className="h-8 w-1/3" />
                <Skeleton className="h-4 w-full" />
                <Skeleton className="h-4 w-full" />
                <Skeleton className="h-4 w-3/4" />
                <div className="space-y-2">
                  <Skeleton className="h-6 w-1/4" />
                  <Skeleton className="h-4 w-1/2" />
                </div>
              </div>
            </div>
          </div>
        </main>
        <Footer />
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-screen flex flex-col">
        <Navbar />
        <main className="flex-1 bg-muted/30">
          <div className="container-main py-12 text-center">
            <h2 className="text-2xl font-heading font-bold mb-4">Opportunity Not Found</h2>
            <p className="text-muted-foreground mb-6">{error}</p>
            <Link to="/opportunities">
              <Button variant="default">
                <ArrowLeft className="h-4 w-4 mr-2" />
                Back to Opportunities
              </Button>
            </Link>
          </div>
        </main>
        <Footer />
      </div>
    );
  }

  if (!opportunity) {
    return (
      <div className="min-h-screen flex flex-col">
        <Navbar />
        <main className="flex-1 bg-muted/30">
          <div className="container-main py-12 text-center">
            <h2 className="text-2xl font-heading font-bold mb-4">Opportunity Not Found</h2>
            <p className="text-muted-foreground mb-6">The requested opportunity does not exist.</p>
            <Link to="/opportunities">
              <Button variant="default">
                <ArrowLeft className="h-4 w-4 mr-2" />
                Back to Opportunities
              </Button>
            </Link>
          </div>
        </main>
        <Footer />
      </div>
    );
  }

  const Icon = opportunity.icon || Code;

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <main className="flex-1 bg-muted/30">
        <div className="container-main py-8">
          {/* Back Button */}
          <Link to="/opportunities" className="inline-flex items-center gap-2 text-muted-foreground hover:text-foreground mb-6 transition-colors">
            <ArrowLeft className="h-4 w-4" />
            Back to Opportunities
          </Link>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {/* Opportunity Image */}
            <div className="space-y-4">
              <Card className="overflow-hidden">
                <div className="relative aspect-[4/3] overflow-hidden bg-muted">
                  {opportunity.image_path ? (
                    <img
                      src={opportunity.image_path}
                      alt={opportunity.title}
                      className="w-full h-full object-cover"
                    />
                  ) : (
                    <img
                      src="/placeholder.svg"
                      alt={opportunity.title}
                      className="w-full h-full object-cover"
                    />
                  )}
                  <div className="absolute top-3 left-3 flex gap-2">
                    <Badge variant="secondary">{opportunity.type}</Badge>
                    <Badge variant={opportunity.mode === "Online" ? "info" : opportunity.mode === "Offline" ? "warning" : "success"}>
                      {opportunity.mode}
                    </Badge>
                  </div>
                </div>
              </Card>
            </div>

            {/* Opportunity Details */}
            <div className="space-y-6">
              <div>
                <h1 className="text-3xl font-heading font-bold text-foreground mt-2">
                  {opportunity.title}
                </h1>
              </div>

              <div className="space-y-4">
                <p className="text-muted-foreground text-base leading-relaxed">
                  {opportunity.description}
                </p>

                <div className="pt-4 border-t border-border/50">
                  <h3 className="font-heading font-semibold text-lg mb-3">Opportunity Details</h3>
                  <div className="grid grid-cols-2 gap-4 text-sm">
                    <div className="flex items-center gap-2">
                      <Calendar className="h-4 w-4 text-muted-foreground" />
                      <span className="text-foreground">Deadline: {new Date(opportunity.deadline).toLocaleDateString()}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Users className="h-4 w-4 text-muted-foreground" />
                      <span className="text-foreground">Team: {opportunity.team_size} members</span>
                    </div>
                    {opportunity.prize && (
                      <div className="flex items-center gap-2">
                        <Trophy className="h-4 w-4 text-muted-foreground" />
                        <span className="text-foreground font-medium text-success">{opportunity.prize}</span>
                      </div>
                    )}
                    {opportunity.location && (
                      <div className="flex items-center gap-2">
                        <MapPin className="h-4 w-4 text-muted-foreground" />
                        <span className="text-foreground">{opportunity.location}</span>
                      </div>
                    )}
                  </div>
                </div>

                {opportunity.skills && opportunity.skills.length > 0 && (
                  <div className="pt-4 border-t border-border/50">
                    <h3 className="font-heading font-semibold text-lg mb-3">Required Skills</h3>
                    <div className="flex flex-wrap gap-2">
                      {opportunity.skills.map((skill) => (
                        <Badge key={skill} variant="outline" className="text-sm">
                          {skill}
                        </Badge>
                      ))}
                    </div>
                  </div>
                )}

                {opportunity.tags && opportunity.tags.length > 0 && (
                  <div className="pt-4 border-t border-border/50">
                    <h3 className="font-heading font-semibold text-lg mb-3">Tags</h3>
                    <div className="flex flex-wrap gap-2">
                      {opportunity.tags.map((tag) => (
                        <Badge key={tag} variant="secondary" className="text-sm">
                          {tag}
                        </Badge>
                      ))}
                    </div>
                  </div>
                )}

                <div className="flex gap-3 pt-6">
                  <Button variant="default" size="lg" className="flex-1 gap-2">
                    <ExternalLink className="h-5 w-5" />
                    Visit Opportunity
                  </Button>
                  <Button variant="outline" size="lg" className="gap-2">
                    <Users className="h-5 w-5" />
                    Join Team
                  </Button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
};

export default OpportunityDetail;
