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

const discussions = [
  {
    id: "1",
    title: "How to prepare for DSA interviews in 3rd year?",
    author: "Priya M.",
    authorRole: "junior" as const,
    category: "Placements",
    replies: 12,
    likes: 24,
    timeAgo: "2 hours ago",
    preview: "I'm in my 3rd year CSE and placements are coming up. What's the best way to prepare for DSA rounds?",
  },
  {
    id: "2",
    title: "Best resources for Machine Learning beginners",
    author: "Vikram S.",
    authorRole: "senior" as const,
    category: "Academics",
    replies: 8,
    likes: 31,
    timeAgo: "5 hours ago",
    preview: "Here's a compiled list of ML resources I used during my internship preparation. Hope it helps!",
  },
  {
    id: "3",
    title: "Tips for managing project + academics balance?",
    author: "Anonymous",
    authorRole: "junior" as const,
    category: "General",
    replies: 15,
    likes: 42,
    timeAgo: "1 day ago",
    preview: "I've taken up multiple projects but struggling to keep up with academics. Any advice?",
  },
  {
    id: "4",
    title: "Internship experience at Google - AMA",
    author: "Rahul K.",
    authorRole: "senior" as const,
    category: "Internships",
    replies: 28,
    likes: 67,
    timeAgo: "2 days ago",
    preview: "Just completed my summer internship at Google. Ask me anything about the process and experience!",
  },
];

const categories = [
  "All Topics",
  "Placements",
  "Academics",
  "Internships",
  "Projects",
  "General",
];

const Community = () => {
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
              <Button variant="accent" size="lg" className="gap-2">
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
              {discussions.map((discussion) => (
                <Card
                  key={discussion.id}
                  className="hover:shadow-elevated hover:-translate-y-0.5 transition-all duration-300 cursor-pointer"
                >
                  <CardHeader className="pb-3">
                    <div className="flex items-start justify-between gap-4">
                      <div className="flex-1">
                        <div className="flex items-center gap-2 mb-2">
                          <Badge variant="secondary">{discussion.category}</Badge>
                        </div>
                        <h3 className="font-heading font-semibold text-lg text-foreground hover:text-primary transition-colors">
                          {discussion.title}
                        </h3>
                      </div>
                    </div>
                  </CardHeader>
                  <CardContent>
                    <p className="text-muted-foreground text-sm line-clamp-2 mb-4">
                      {discussion.preview}
                    </p>
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-3">
                        <div className="flex items-center gap-2">
                          <div className="w-8 h-8 rounded-full bg-muted flex items-center justify-center">
                            <User className="h-4 w-4 text-muted-foreground" />
                          </div>
                          <span className="text-sm font-medium">{discussion.author}</span>
                          {discussion.authorRole === "senior" && (
                            <Badge variant="senior" className="text-xs">Senior</Badge>
                          )}
                        </div>
                        <span className="text-xs text-muted-foreground flex items-center gap-1">
                          <Clock className="h-3 w-3" />
                          {discussion.timeAgo}
                        </span>
                      </div>
                      <div className="flex items-center gap-4 text-sm text-muted-foreground">
                        <span className="flex items-center gap-1">
                          <ThumbsUp className="h-4 w-4" />
                          {discussion.likes}
                        </span>
                        <span className="flex items-center gap-1">
                          <MessageSquare className="h-4 w-4" />
                          {discussion.replies}
                        </span>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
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
    </div>
  );
};

export default Community;
