import { useState, useEffect } from "react";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Input } from "@/components/ui/input";
import { Skeleton } from "@/components/ui/skeleton";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { CheckCircle2, XCircle, Clock, Search, Eye, MessageCircle } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

interface PendingItem {
  id: string;
  title: string;
  description: string;
  category: string;
  condition: string;
  price: string;
  image_path: string;
  status: string;
  user_id: string;
  created_at: string;
}

interface PendingDoubt {
  id: string;
  title: string;
  content: string;
  topic: string;
  is_anonymous: boolean;
  status: string;
  user_id: string;
  created_at: string;
}

interface PendingOpportunity {
  id: string;
  title: string;
  type: string;
  mode: string;
  deadline: string;
  team_size: number;
  skills: string[];
  description: string;
  image_path?: string;
  status: string;
  posted_by: string;
  created_at: string;
}

const AdminApproval = () => {
  const [activeTab, setActiveTab] = useState("items");
  const [pendingItems, setPendingItems] = useState<PendingItem[]>([]);
  const [pendingDoubts, setPendingDoubts] = useState<PendingDoubt[]>([]);
  const [pendingOpportunities, setPendingOpportunities] = useState<PendingOpportunity[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState("");
  const [adminRemark, setAdminRemark] = useState("");
  const [selectedItemId, setSelectedItemId] = useState<string | null>(null);
  const [selectedDoubtId, setSelectedDoubtId] = useState<string | null>(null);
  const [selectedOpportunityId, setSelectedOpportunityId] = useState<string | null>(null);
  const { toast } = useToast();

  // Check if user is admin
  const isAdmin = () => {
    const userEmail = localStorage.getItem('user');
    return userEmail && userEmail.includes('admin');
  };

  useEffect(() => {
    if (!isAdmin()) {
      toast({
        title: 'Access Denied',
        description: 'Only admins can access this page.',
        variant: 'destructive',
      });
      // In a real app, you would redirect to home page
      return;
    }

    const fetchPendingItems = async () => {
      try {
        setLoading(true);
        const token = localStorage.getItem('token');
         
        if (!token) {
          throw new Error('No authentication token found');
        }

        // Fetch pending items
        const itemsResponse = await fetch('https://campusconnect-gdg-backend.onrender.com/api/admin/items/pending', {
          method: 'GET',
          headers: {
            'Content-Type': 'application/json',
            'Authorization': `Bearer ${token}`,
          },
        });

        if (itemsResponse.ok) {
          const itemsData = await itemsResponse.json();
          setPendingItems(itemsData);
        }

        // Fetch pending doubts
        const doubtsResponse = await fetch('https://campusconnect-gdg-backend.onrender.com/api/admin/doubts/pending', {
          method: 'GET',
          headers: {
            'Content-Type': 'application/json',
            'Authorization': `Bearer ${token}`,
          },
        });

        if (doubtsResponse.ok) {
          const doubtsData = await doubtsResponse.json();
          setPendingDoubts(doubtsData);
        }

        // Fetch pending opportunities
        const opportunitiesResponse = await fetch('https://campusconnect-gdg-backend.onrender.com/api/admin/opportunities/pending', {
          method: 'GET',
          headers: {
            'Content-Type': 'application/json',
            'Authorization': `Bearer ${token}`,
          },
        });

        if (opportunitiesResponse.ok) {
          const opportunitiesData = await opportunitiesResponse.json();
          setPendingOpportunities(opportunitiesData);
        }

      } catch (error) {
        console.error('Error fetching pending items:', error);
        toast({
          title: 'Error',
          description: 'Failed to fetch pending items.',
          variant: 'destructive',
        });
      } finally {
        setLoading(false);
      }
    };

    fetchPendingItems();
  }, []);

  const handleApproveItem = async (itemId: string) => {
    try {
      const token = localStorage.getItem('token');
      if (!token) {
        throw new Error('No authentication token found');
      }

      const response = await fetch(`https://campusconnect-gdg-backend.onrender.com/api/admin/items/${itemId}/approve`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`,
        },
        body: JSON.stringify({ adminRemark }),
      });

      if (response.ok) {
        toast({
          title: 'Success',
          description: 'Item approved successfully!',
        });
        // Refresh the list
        setPendingItems(pendingItems.filter(item => item.id !== itemId));
        setAdminRemark("");
        setSelectedItemId(null);
      } else {
        const errorData = await response.json();
        toast({
          title: 'Error',
          description: errorData.error || 'Failed to approve item.',
          variant: 'destructive',
        });
      }
    } catch (error) {
      console.error('Error approving item:', error);
      toast({
        title: 'Error',
        description: 'An error occurred while approving the item.',
        variant: 'destructive',
      });
    }
  };

  const handleRejectItem = async (itemId: string) => {
    try {
      const token = localStorage.getItem('token');
      if (!token) {
        throw new Error('No authentication token found');
      }

      const response = await fetch(`https://campusconnect-gdg-backend.onrender.com/api/admin/items/${itemId}/reject`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`,
        },
        body: JSON.stringify({ adminRemark }),
      });

      if (response.ok) {
        toast({
          title: 'Success',
          description: 'Item rejected successfully!',
        });
        // Refresh the list
        setPendingItems(pendingItems.filter(item => item.id !== itemId));
        setAdminRemark("");
        setSelectedItemId(null);
      } else {
        const errorData = await response.json();
        toast({
          title: 'Error',
          description: errorData.error || 'Failed to reject item.',
          variant: 'destructive',
        });
      }
    } catch (error) {
      console.error('Error rejecting item:', error);
      toast({
        title: 'Error',
        description: 'An error occurred while rejecting the item.',
        variant: 'destructive',
      });
    }
  };

  const handleApproveDoubt = async (doubtId: string) => {
    try {
      const token = localStorage.getItem('token');
      if (!token) {
        throw new Error('No authentication token found');
      }

      const response = await fetch(`https://campusconnect-gdg-backend.onrender.com/api/admin/doubts/${doubtId}/approve`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`,
        },
        body: JSON.stringify({ adminRemark }),
      });

      if (response.ok) {
        toast({
          title: 'Success',
          description: 'Doubt approved successfully!',
        });
        // Refresh the list
        setPendingDoubts(pendingDoubts.filter(doubt => doubt.id !== doubtId));
        setAdminRemark("");
        setSelectedDoubtId(null);
      } else {
        const errorData = await response.json();
        toast({
          title: 'Error',
          description: errorData.error || 'Failed to approve doubt.',
          variant: 'destructive',
        });
      }
    } catch (error) {
      console.error('Error approving doubt:', error);
      toast({
        title: 'Error',
        description: 'An error occurred while approving the doubt.',
        variant: 'destructive',
      });
    }
  };

  const handleRejectDoubt = async (doubtId: string) => {
    try {
      const token = localStorage.getItem('token');
      if (!token) {
        throw new Error('No authentication token found');
      }

      const response = await fetch(`https://campusconnect-gdg-backend.onrender.com/api/admin/doubts/${doubtId}/reject`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`,
        },
        body: JSON.stringify({ adminRemark }),
      });

      if (response.ok) {
        toast({
          title: 'Success',
          description: 'Doubt rejected successfully!',
        });
        // Refresh the list
        setPendingDoubts(pendingDoubts.filter(doubt => doubt.id !== doubtId));
        setAdminRemark("");
        setSelectedDoubtId(null);
      } else {
        const errorData = await response.json();
        toast({
          title: 'Error',
          description: errorData.error || 'Failed to reject doubt.',
          variant: 'destructive',
        });
      }
    } catch (error) {
      console.error('Error rejecting doubt:', error);
      toast({
        title: 'Error',
        description: 'An error occurred while rejecting the doubt.',
        variant: 'destructive',
      });
    }
  };

  const handleApproveOpportunity = async (opportunityId: string) => {
    try {
      const token = localStorage.getItem('token');
      if (!token) {
        throw new Error('No authentication token found');
      }

      const response = await fetch(`https://campusconnect-gdg-backend.onrender.com/api/admin/opportunities/${opportunityId}/approve`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`,
        },
        body: JSON.stringify({ adminRemark }),
      });

      if (response.ok) {
        toast({
          title: 'Success',
          description: 'Opportunity approved successfully!',
        });
        // Refresh the list
        setPendingOpportunities(pendingOpportunities.filter(opp => opp.id !== opportunityId));
        setAdminRemark("");
        setSelectedOpportunityId(null);
      } else {
        const errorData = await response.json();
        toast({
          title: 'Error',
          description: errorData.error || 'Failed to approve opportunity.',
          variant: 'destructive',
        });
      }
    } catch (error) {
      console.error('Error approving opportunity:', error);
      toast({
        title: 'Error',
        description: 'An error occurred while approving the opportunity.',
        variant: 'destructive',
      });
    }
  };

  const handleRejectOpportunity = async (opportunityId: string) => {
    try {
      const token = localStorage.getItem('token');
      if (!token) {
        throw new Error('No authentication token found');
      }

      const response = await fetch(`https://campusconnect-gdg-backend.onrender.com/api/admin/opportunities/${opportunityId}/reject`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`,
        },
        body: JSON.stringify({ adminRemark }),
      });

      if (response.ok) {
        toast({
          title: 'Success',
          description: 'Opportunity rejected successfully!',
        });
        // Refresh the list
        setPendingOpportunities(pendingOpportunities.filter(opp => opp.id !== opportunityId));
        setAdminRemark("");
        setSelectedOpportunityId(null);
      } else {
        const errorData = await response.json();
        toast({
          title: 'Error',
          description: errorData.error || 'Failed to reject opportunity.',
          variant: 'destructive',
        });
      }
    } catch (error) {
      console.error('Error rejecting opportunity:', error);
      toast({
        title: 'Error',
        description: 'An error occurred while rejecting the opportunity.',
        variant: 'destructive',
      });
    }
  };

  const filteredItems = pendingItems.filter(item =>
    item.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
    item.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
    item.category.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const filteredDoubts = pendingDoubts.filter(doubt =>
    doubt.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
    doubt.content.toLowerCase().includes(searchQuery.toLowerCase()) ||
    doubt.topic.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const filteredOpportunities = pendingOpportunities.filter(opp =>
    opp.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
    opp.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
    opp.type.toLowerCase().includes(searchQuery.toLowerCase())
  );

  if (!isAdmin()) {
    return (
      <div className="min-h-screen flex flex-col">
        <Navbar />
        <main className="flex-1 bg-muted/30">
          <div className="container-main py-12 text-center">
            <h2 className="text-2xl font-heading font-bold mb-4">Access Denied</h2>
            <p className="text-muted-foreground mb-6">Only administrators can access this page.</p>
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
          {/* Header */}
          <div className="mb-8">
            <h1 className="text-3xl font-heading font-bold text-foreground mb-2">
              Admin Approval Dashboard
            </h1>
            <p className="text-muted-foreground">
              Review and approve user-submitted items and opportunities
            </p>
          </div>

          {/* Search */}
          <div className="relative mb-6 max-w-xl">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
            <Input
              placeholder="Search pending submissions..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-12"
            />
          </div>

          {/* Tabs */}
          <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-6">
            <TabsList className="bg-card border border-border/50">
              <TabsTrigger value="items" className="gap-2">
                <Eye className="h-4 w-4" />
                Pending Items <Badge variant="pending" className="ml-2">{filteredItems.length}</Badge>
              </TabsTrigger>
              <TabsTrigger value="doubts" className="gap-2">
                <MessageCircle className="h-4 w-4" />
                Pending Doubts <Badge variant="pending" className="ml-2">{filteredDoubts.length}</Badge>
              </TabsTrigger>
              <TabsTrigger value="opportunities" className="gap-2">
                <MessageCircle className="h-4 w-4" />
                Pending Opportunities <Badge variant="pending" className="ml-2">{filteredOpportunities.length}</Badge>
              </TabsTrigger>
            </TabsList>

            <TabsContent value="items">
              {loading ? (
                <div className="space-y-4">
                  {[1, 2, 3].map((i) => (
                    <Card key={i}>
                      <CardContent className="p-6">
                        <div className="flex items-center justify-between mb-4">
                          <Skeleton className="h-6 w-1/3" />
                          <div className="flex gap-2">
                            <Skeleton className="h-8 w-20" />
                            <Skeleton className="h-8 w-20" />
                          </div>
                        </div>
                        <Skeleton className="h-4 w-full mb-2" />
                        <Skeleton className="h-4 w-2/3" />
                      </CardContent>
                    </Card>
                  ))}
                </div>
              ) : filteredItems.length === 0 ? (
                <Card className="text-center py-12">
                  <CardContent>
                    <CheckCircle2 className="h-12 w-12 text-success mx-auto mb-4" />
                    <h3 className="text-xl font-heading font-semibold mb-2">No Pending Items</h3>
                    <p className="text-muted-foreground">All items have been reviewed.</p>
                  </CardContent>
                </Card>
              ) : (
                <div className="space-y-6">
                  {filteredItems.map((item) => (
                    <Card key={item.id} className="hover:shadow-elevated transition-all duration-300">
                      <CardHeader>
                        <div className="flex items-start justify-between gap-4">
                          <div className="flex-1">
                            <div className="flex items-center gap-3 mb-2">
                              <h3 className="font-heading font-semibold text-lg text-foreground">
                                {item.title}
                              </h3>
                              <Badge variant="pending" className="gap-1">
                                <Clock className="h-3 w-3" />
                                Pending
                              </Badge>
                            </div>
                            <p className="text-muted-foreground text-sm mb-3 line-clamp-2">
                              {item.description}
                            </p>
                            <div className="flex flex-wrap gap-2 text-sm">
                              <Badge variant="secondary">{item.category}</Badge>
                              <Badge variant="outline">{item.condition}</Badge>
                              <Badge variant="default">₹{item.price}</Badge>
                            </div>
                          </div>
                          {item.image_path && (
                            <div className="w-20 h-20 rounded-lg overflow-hidden border border-border flex-shrink-0">
                              <img
                                src={`https://campusconnect-gdg-backend.onrender.com${item.image_path}`}
                                alt={item.title}
                                className="w-full h-full object-cover"
                              />
                            </div>
                          )}
                        </div>
                      </CardHeader>
                      <CardContent>
                        {selectedItemId === item.id && (
                          <div className="mb-4">
                            <Label htmlFor="adminRemark">Admin Remark (optional)</Label>
                            <Textarea
                              id="adminRemark"
                              value={adminRemark}
                              onChange={(e) => setAdminRemark(e.target.value)}
                              placeholder="Add a remark for the user..."
                              className="min-h-[80px] mt-2"
                            />
                          </div>
                        )}
                        <div className="flex gap-2 justify-end">
                          <Button
                            variant="outline"
                            size="sm"
                            className="gap-2"
                            onClick={() => {
                              setSelectedItemId(item.id);
                              setAdminRemark("");
                            }}
                          >
                            <Eye className="h-4 w-4" />
                            Review
                          </Button>
                          <Button
                            variant="destructive"
                            size="sm"
                            className="gap-2"
                            onClick={() => handleRejectItem(item.id)}
                          >
                            <XCircle className="h-4 w-4" />
                            Reject
                          </Button>
                          <Button
                            variant="success"
                            size="sm"
                            className="gap-2"
                            onClick={() => handleApproveItem(item.id)}
                          >
                            <CheckCircle2 className="h-4 w-4" />
                            Approve
                          </Button>
                        </div>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              )}
            </TabsContent>

            <TabsContent value="doubts">
              {loading ? (
                <div className="space-y-4">
                  {[1, 2].map((i) => (
                    <Card key={i}>
                      <CardContent className="p-6">
                        <div className="flex items-center justify-between mb-4">
                          <Skeleton className="h-6 w-1/3" />
                          <div className="flex gap-2">
                            <Skeleton className="h-8 w-20" />
                            <Skeleton className="h-8 w-20" />
                          </div>
                        </div>
                        <Skeleton className="h-4 w-full mb-2" />
                        <Skeleton className="h-4 w-2/3" />
                      </CardContent>
                    </Card>
                  ))}
                </div>
              ) : filteredDoubts.length === 0 ? (
                <Card className="text-center py-12">
                  <CardContent>
                    <CheckCircle2 className="h-12 w-12 text-success mx-auto mb-4" />
                    <h3 className="text-xl font-heading font-semibold mb-2">No Pending Doubts</h3>
                    <p className="text-muted-foreground">All doubts have been reviewed.</p>
                  </CardContent>
                </Card>
              ) : (
                <div className="space-y-6">
                  {filteredDoubts.map((doubt) => (
                    <Card key={doubt.id} className="hover:shadow-elevated transition-all duration-300">
                      <CardHeader>
                        <div className="flex items-start justify-between gap-4">
                          <div className="flex-1">
                            <div className="flex items-center gap-3 mb-2">
                              <h3 className="font-heading font-semibold text-lg text-foreground">
                                {doubt.title}
                              </h3>
                              <Badge variant="pending" className="gap-1">
                                <Clock className="h-3 w-3" />
                                Pending
                              </Badge>
                            </div>
                            <p className="text-muted-foreground text-sm mb-3 line-clamp-2">
                              {doubt.content}
                            </p>
                            <div className="flex flex-wrap gap-2 text-sm">
                              <Badge variant="secondary">{doubt.topic}</Badge>
                              <Badge variant="outline">{doubt.is_anonymous ? 'Anonymous' : 'Public'}</Badge>
                            </div>
                          </div>
                        </div>
                      </CardHeader>
                      <CardContent>
                        {selectedDoubtId === doubt.id && (
                          <div className="mb-4">
                            <Label htmlFor="adminRemark">Admin Remark (optional)</Label>
                            <Textarea
                              id="adminRemark"
                              value={adminRemark}
                              onChange={(e) => setAdminRemark(e.target.value)}
                              placeholder="Add a remark for the user..."
                              className="min-h-[80px] mt-2"
                            />
                          </div>
                        )}
                        <div className="flex gap-2 justify-end">
                          <Button
                            variant="outline"
                            size="sm"
                            className="gap-2"
                            onClick={() => {
                              setSelectedDoubtId(doubt.id);
                              setAdminRemark("");
                            }}
                          >
                            <Eye className="h-4 w-4" />
                            Review
                          </Button>
                          <Button
                            variant="destructive"
                            size="sm"
                            className="gap-2"
                            onClick={() => handleRejectDoubt(doubt.id)}
                          >
                            <XCircle className="h-4 w-4" />
                            Reject
                          </Button>
                          <Button
                            variant="success"
                            size="sm"
                            className="gap-2"
                            onClick={() => handleApproveDoubt(doubt.id)}
                          >
                            <CheckCircle2 className="h-4 w-4" />
                            Approve
                          </Button>
                        </div>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              )}
            </TabsContent>

            <TabsContent value="opportunities">
              {loading ? (
                <div className="space-y-4">
                  {[1, 2].map((i) => (
                    <Card key={i}>
                      <CardContent className="p-6">
                        <div className="flex items-center justify-between mb-4">
                          <Skeleton className="h-6 w-1/3" />
                          <div className="flex gap-2">
                            <Skeleton className="h-8 w-20" />
                            <Skeleton className="h-8 w-20" />
                          </div>
                        </div>
                        <Skeleton className="h-4 w-full mb-2" />
                        <Skeleton className="h-4 w-2/3" />
                      </CardContent>
                    </Card>
                  ))}
                </div>
              ) : filteredOpportunities.length === 0 ? (
                <Card className="text-center py-12">
                  <CardContent>
                    <CheckCircle2 className="h-12 w-12 text-success mx-auto mb-4" />
                    <h3 className="text-xl font-heading font-semibold mb-2">No Pending Opportunities</h3>
                    <p className="text-muted-foreground">All opportunities have been reviewed.</p>
                  </CardContent>
                </Card>
              ) : (
                <div className="space-y-6">
                  {filteredOpportunities.map((opp) => (
                    <Card key={opp.id} className="hover:shadow-elevated transition-all duration-300">
                      <CardHeader>
                        <div className="flex items-start justify-between gap-4">
                          <div className="flex-1">
                            <div className="flex items-center gap-3 mb-2">
                              <h3 className="font-heading font-semibold text-lg text-foreground">
                                {opp.title}
                              </h3>
                              <Badge variant="pending" className="gap-1">
                                <Clock className="h-3 w-3" />
                                Pending
                              </Badge>
                            </div>
                            <p className="text-muted-foreground text-sm mb-3 line-clamp-2">
                              {opp.description}
                            </p>
                            <div className="flex flex-wrap gap-2 text-sm">
                              <Badge variant="secondary">{opp.type}</Badge>
                              <Badge variant={opp.mode === "Online" ? "info" : opp.mode === "Offline" ? "warning" : "success"}>{opp.mode}</Badge>
                              <Badge variant="outline">Team: {opp.team_size}</Badge>
                            </div>
                          </div>
                          {opp.image_path && (
                            <div className="w-20 h-20 rounded-lg overflow-hidden border border-border flex-shrink-0">
                              <img
                                src={`https://campusconnect-gdg-backend.onrender.com${opp.image_path}`}
                                alt={opp.title}
                                className="w-full h-full object-cover"
                              />
                            </div>
                          )}
                        </div>
                      </CardHeader>
                      <CardContent>
                        {selectedOpportunityId === opp.id && (
                          <div className="mb-4">
                            <Label htmlFor="adminRemark">Admin Remark (optional)</Label>
                            <Textarea
                              id="adminRemark"
                              value={adminRemark}
                              onChange={(e) => setAdminRemark(e.target.value)}
                              placeholder="Add a remark for the user..."
                              className="min-h-[80px] mt-2"
                            />
                          </div>
                        )}
                        <div className="flex gap-2 justify-end">
                          <Button
                            variant="outline"
                            size="sm"
                            className="gap-2"
                            onClick={() => {
                              setSelectedOpportunityId(opp.id);
                              setAdminRemark("");
                            }}
                          >
                            <Eye className="h-4 w-4" />
                            Review
                          </Button>
                          <Button
                            variant="destructive"
                            size="sm"
                            className="gap-2"
                            onClick={() => handleRejectOpportunity(opp.id)}
                          >
                            <XCircle className="h-4 w-4" />
                            Reject
                          </Button>
                          <Button
                            variant="success"
                            size="sm"
                            className="gap-2"
                            onClick={() => handleApproveOpportunity(opp.id)}
                          >
                            <CheckCircle2 className="h-4 w-4" />
                            Approve
                          </Button>
                        </div>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              )}
            </TabsContent>
          </Tabs>
        </div>
      </main>
      <Footer />
    </div>
  );
};

export default AdminApproval;
