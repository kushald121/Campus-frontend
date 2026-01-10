import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Input } from "@/components/ui/input";
import {
  MessageCircle,
  Search,
  Plus,
  ThumbsUp,
  MessageSquare,
  Clock,
  User,
  Award
} from "lucide-react";
import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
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
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { useToast } from "@/hooks/use-toast";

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

const categories = [
  "All Topics",
  "Placements",
  "Academics",
  "Internships",
  "Projects",
  "General",
];

const Community = () => {
  const [askQuestionOpen, setAskQuestionOpen] = useState(false);
  const [formData, setFormData] = useState({
    title: "",
    content: "",
    topic: "",
    isAnonymous: false,
  });
  const [discussions, setDiscussions] = useState<Doubt[]>([]);
  const [loading, setLoading] = useState(true);
  const [selectedCategory, setSelectedCategory] = useState("All Topics");
  const { toast } = useToast();

  useEffect(() => {
    const fetchDiscussions = async () => {
      try {
        setLoading(true);
        // Fetch approved doubts only
        const response = await fetch('https://campusconnect-gdg-backend.onrender.com/api/doubts');
        if (response.ok) {
          const data = await response.json();
          // Filter to only show approved doubts
          const approvedDoubts = data.filter((doubt: Doubt) => doubt.status === 'approved');
          setDiscussions(approvedDoubts);
        }
      } catch (error) {
        console.error('Error fetching discussions:', error);
        toast({
          title: 'Error',
          description: 'Failed to fetch discussions.',
          variant: 'destructive',
        });
      } finally {
        setLoading(false);
      }
    };

    fetchDiscussions();
  }, []);

  const handleAskQuestion = async () => {
    try {
      const token = localStorage.getItem('token');
      if (!token) {
        toast({
          title: 'Error',
          description: 'Please login to ask a question.',
          variant: 'destructive',
        });
        return;
      }

      const response = await fetch('https://campusconnect-gdg-backend.onrender.com/api/doubts', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`,
        },
        body: JSON.stringify(formData),
      });

      if (response.ok) {
        toast({
          title: 'Success',
          description: 'Your question has been posted!',
        });
        setAskQuestionOpen(false);
        setFormData({ title: "", content: "", topic: "", isAnonymous: false });
      } else {
        const errorData = await response.json();
        toast({
          title: 'Error',
          description: errorData.error || 'Failed to post question.',
          variant: 'destructive',
        });
      }
    } catch (error) {
      console.error('Error posting question:', error);
      toast({
        title: 'Error',
        description: 'An error occurred while posting your question.',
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
                  Community
                </h1>
                <p className="text-muted-foreground mt-1">
                  Ask questions, share knowledge, and connect with seniors
                </p>
              </div>
              <Button variant="accent" size="lg" className="gap-2" onClick={() => setAskQuestionOpen(true)}>
                <Plus className="h-5 w-5" />
                Ask a Question
              </Button>
            </div>

            {/* Search */}
            <div className="relative mt-6 max-w-xl">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
              <Input
                placeholder="Search discussions..."
                className="pl-12"
              />
            </div>
          </div>
        </div>

        {/* Content */}
        <div className="container-main py-8">
          <Tabs defaultValue="discussions" className="space-y-6">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <TabsList className="bg-card border border-border/50">
                <TabsTrigger value="discussions" className="gap-2">
                  <MessageCircle className="h-4 w-4" />
                  Discussions
                </TabsTrigger>
                <TabsTrigger value="mentors" className="gap-2">
                  <Award className="h-4 w-4" />
                  Find Mentors
                </TabsTrigger>
              </TabsList>

              {/* Category Filter */}
              <div className="flex gap-2 overflow-x-auto pb-2 sm:pb-0">
                {categories.map((category) => (
                  <Button
                    key={category}
                    variant={category === "All Topics" ? "default" : "secondary"}
                    size="sm"
                    className="whitespace-nowrap"
                  >
                    {category}
                  </Button>
                ))}
              </div>
            </div>

            <TabsContent value="discussions" className="space-y-4">
              {loading ? (
                <div className="text-center py-12">
                  <p className="text-muted-foreground">Loading discussions...</p>
                </div>
              ) : discussions.length === 0 ? (
                <div className="text-center py-12">
                  <MessageCircle className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
                  <h3 className="text-xl font-heading font-semibold mb-2">No Discussions Yet</h3>
                  <p className="text-muted-foreground">Be the first to ask a question!</p>
                </div>
              ) : (
                discussions.map((discussion) => (
                  <Link to={`/community/${discussion.id}`} key={discussion.id} className="block">
                    <Card
                      className="hover:shadow-elevated hover:-translate-y-0.5 transition-all duration-300 cursor-pointer"
                    >
                      <CardHeader className="pb-3">
                        <div className="flex items-start justify-between gap-4">
                          <div className="flex-1">
                            <div className="flex items-center gap-2 mb-2">
                              <Badge variant="secondary">{discussion.topic}</Badge>
                            </div>
                            <h3 className="font-heading font-semibold text-lg text-foreground hover:text-primary transition-colors">
                              {discussion.title}
                            </h3>
                          </div>
                        </div>
                      </CardHeader>
                      <CardContent>
                        <p className="text-muted-foreground text-sm line-clamp-2 mb-4">
                          {discussion.content}
                        </p>
                        <div className="flex items-center justify-between">
                          <div className="flex items-center gap-3">
                            <div className="flex items-center gap-2">
                              <div className="w-8 h-8 rounded-full bg-muted flex items-center justify-center">
                                <User className="h-4 w-4 text-muted-foreground" />
                              </div>
                              <span className="text-sm font-medium">{discussion.is_anonymous ? 'Anonymous' : `User ${String(discussion.user_id).slice(0, 6)}`}</span>
                            </div>
                            <span className="text-xs text-muted-foreground flex items-center gap-1">
                              <Clock className="h-3 w-3" />
                              {new Date(discussion.created_at).toLocaleString()}
                            </span>
                          </div>
                          <div className="flex items-center gap-4 text-sm text-muted-foreground">
                            <span className="flex items-center gap-1">
                              <MessageSquare className="h-4 w-4" />
                              {discussion.replies?.length || 0}
                            </span>
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  </Link>
                ))
              )}
            </TabsContent>

            <TabsContent value="mentors">
              <div className="text-center py-12">
                <Award className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
                <h3 className="text-xl font-heading font-semibold mb-2">Find a Mentor</h3>
                <p className="text-muted-foreground max-w-md mx-auto">
                  Connect with experienced seniors who can guide you through academics, placements, and career decisions.
                </p>
                <Button variant="default" className="mt-6">
                  Coming Soon
                </Button>
              </div>
            </TabsContent>
          </Tabs>
        </div>
      </main>
      <Footer />
      
      {/* Ask Question Dialog */}
      <Dialog open={askQuestionOpen} onOpenChange={setAskQuestionOpen}>
        <DialogContent className="sm:max-w-[600px]">
          <DialogHeader>
            <DialogTitle>Ask a Question</DialogTitle>
            <DialogDescription>
              Post your doubt to get help from the community
            </DialogDescription>
          </DialogHeader>
          <div className="grid gap-4 py-4">
            <div className="grid grid-cols-4 items-center gap-4">
              <Label htmlFor="title" className="text-right">
                Title
              </Label>
              <Input
                id="title"
                value={formData.title}
                onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                className="col-span-3"
                placeholder="Enter a clear title for your question"
              />
            </div>
            <div className="grid grid-cols-4 items-center gap-4">
              <Label htmlFor="topic" className="text-right">
                Topic
              </Label>
              <Select
                value={formData.topic}
                onValueChange={(value) => setFormData({ ...formData, topic: value })}
              >
                <SelectTrigger className="col-span-3">
                  <SelectValue placeholder="Select a topic" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="Placements">Placements</SelectItem>
                  <SelectItem value="Academics">Academics</SelectItem>
                  <SelectItem value="Internships">Internships</SelectItem>
                  <SelectItem value="Projects">Projects</SelectItem>
                  <SelectItem value="General">General</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div className="grid grid-cols-4 items-start gap-4">
              <Label htmlFor="content" className="text-right pt-2">
                Content
              </Label>
              <Textarea
                id="content"
                value={formData.content}
                onChange={(e) => setFormData({ ...formData, content: e.target.value })}
                className="col-span-3 min-h-[120px]"
                placeholder="Describe your question in detail..."
              />
            </div>
            <div className="flex items-center space-x-2">
              <input
                type="checkbox"
                id="anonymous"
                checked={formData.isAnonymous}
                onChange={(e) => setFormData({ ...formData, isAnonymous: e.target.checked })}
                className="h-4 w-4"
              />
              <Label htmlFor="anonymous" className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70">
                Post anonymously
              </Label>
            </div>
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setAskQuestionOpen(false)}>
              Cancel
            </Button>
            <Button type="submit" onClick={handleAskQuestion}>
              Post Question
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
};

export default Community;
