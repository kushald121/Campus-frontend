import { useState, useEffect } from "react";
import { useParams, Link } from "react-router-dom";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Skeleton } from "@/components/ui/skeleton";
import { ArrowLeft, User, Clock, MessageSquare, ThumbsUp } from "lucide-react";

interface Doubt {
  id: string;
  title: string;
  content: string;
  topic: string;
  is_anonymous: boolean;
  status: string;
  user_id: string;
  created_at: string;
  user_name?: string;
  user_role?: string;
  replies?: any[];
}

const DoubtDetail = () => {
  const { id } = useParams<{ id: string }>();
  const [doubt, setDoubt] = useState<Doubt | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchDoubt = async () => {
      try {
        setLoading(true);
        setError(null);
        
        // Fetch the doubt from the API
        const response = await fetch(`https://campusconnect-gdg-backend.onrender.com/api/doubts/${id}`);
        
        if (response.ok) {
          const data = await response.json();
          setDoubt(data);
        } else {
          setError("Doubt not found");
        }
      } catch (err) {
        setError("Failed to load doubt details");
        console.error("Error fetching doubt:", err);
      } finally {
        setLoading(false);
      }
    };

    fetchDoubt();
  }, [id]);

  if (loading) {
    return (
      <div className="min-h-screen flex flex-col">
        <Navbar />
        <main className="flex-1 bg-muted/30">
          <div className="container-main py-8">
            <div className="max-w-3xl mx-auto space-y-6">
              <Skeleton className="h-8 w-1/4" />
              <Skeleton className="h-6 w-3/4" />
              <div className="space-y-4">
                <Skeleton className="h-4 w-full" />
                <Skeleton className="h-4 w-full" />
                <Skeleton className="h-4 w-3/4" />
              </div>
              <div className="space-y-3">
                <Skeleton className="h-6 w-1/3" />
                <Skeleton className="h-4 w-1/2" />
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
            <h2 className="text-2xl font-heading font-bold mb-4">Doubt Not Found</h2>
            <p className="text-muted-foreground mb-6">{error}</p>
            <Link to="/community">
              <Button variant="default">
                <ArrowLeft className="h-4 w-4 mr-2" />
                Back to Community
              </Button>
            </Link>
          </div>
        </main>
        <Footer />
      </div>
    );
  }

  if (!doubt) {
    return (
      <div className="min-h-screen flex flex-col">
        <Navbar />
        <main className="flex-1 bg-muted/30">
          <div className="container-main py-12 text-center">
            <h2 className="text-2xl font-heading font-bold mb-4">Doubt Not Found</h2>
            <p className="text-muted-foreground mb-6">The requested doubt does not exist.</p>
            <Link to="/community">
              <Button variant="default">
                <ArrowLeft className="h-4 w-4 mr-2" />
                Back to Community
              </Button>
            </Link>
          </div>
        </main>
        <Footer />
      </div>
    );
  }

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <main className="flex-1 bg-muted/30">
        <div className="container-main py-8">
          {/* Back Button */}
          <Link to="/community" className="inline-flex items-center gap-2 text-muted-foreground hover:text-foreground mb-6 transition-colors">
            <ArrowLeft className="h-4 w-4" />
            Back to Community
          </Link>

          <div className="max-w-3xl mx-auto">
            <Card className="overflow-hidden">
              <CardHeader className="pb-3">
                <div className="flex items-start justify-between gap-4 mb-4">
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-3">
                      <Badge variant="secondary">{doubt.topic}</Badge>
                    </div>
                    <h1 className="text-2xl font-heading font-bold text-foreground">
                      {doubt.title}
                    </h1>
                  </div>
                </div>

                <div className="flex items-center gap-4 text-sm text-muted-foreground">
                  <div className="flex items-center gap-2">
                    <div className="w-8 h-8 rounded-full bg-muted flex items-center justify-center">
                      <User className="h-4 w-4 text-muted-foreground" />
                    </div>
                    <span className="font-medium">{doubt.is_anonymous ? 'Anonymous' : (doubt.user_name || `User ${String(doubt.user_id).slice(0, 6)}`)}</span>
                  </div>
                  <span className="flex items-center gap-1">
                    <Clock className="h-3 w-3" />
                    {new Date(doubt.created_at).toLocaleString()}
                  </span>
                </div>
              </CardHeader>

              <CardContent>
                <div className="prose max-w-none mb-6">
                  <p className="text-muted-foreground text-base leading-relaxed whitespace-pre-wrap">
                    {doubt.content}
                  </p>
                </div>

                {/* Actions */}
                <div className="flex gap-3 mb-6">
                  <Button variant="outline" size="sm" className="gap-2">
                    <ThumbsUp className="h-4 w-4" />
                    Upvote
                  </Button>
                  <Button variant="default" size="sm" className="gap-2">
                    <MessageSquare className="h-4 w-4" />
                    Reply
                  </Button>
                </div>

                {/* Replies Section */}
                <div className="border-t border-border/50 pt-6">
                  <h3 className="font-heading font-semibold text-lg mb-4">
                    {doubt.replies?.length || 0} Replies
                  </h3>

                  {doubt.replies && doubt.replies.length > 0 ? (
                    <div className="space-y-6">
                      {doubt.replies.map((reply, index) => (
                        <div key={index} className="flex gap-3">
                          <div className="w-8 h-8 rounded-full bg-muted flex items-center justify-center flex-shrink-0 mt-1">
                            <User className="h-4 w-4 text-muted-foreground" />
                          </div>
                          <div className="flex-1">
                            <div className="flex items-center gap-2 mb-1">
                              <span className="font-medium text-sm">{reply.user_name || 'Anonymous'}</span>
                              <span className="text-xs text-muted-foreground">
                                {new Date(reply.created_at).toLocaleString()}
                              </span>
                            </div>
                            <p className="text-sm text-muted-foreground">
                              {reply.content}
                            </p>
                          </div>
                        </div>
                      ))}
                    </div>
                  ) : (
                    <p className="text-muted-foreground text-center py-4">
                      No replies yet. Be the first to respond!
                    </p>
                  )}
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
};

export default DoubtDetail;