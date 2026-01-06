import { useState, useEffect } from "react";
import { useParams, Link } from "react-router-dom";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Skeleton } from "@/components/ui/skeleton";
import { ArrowLeft, MessageCircle, Eye, User, Clock } from "lucide-react";

interface MarketplaceItem {
  id: string;
  name: string;
  category: string;
  condition: "New" | "Good" | "Used";
  price: number | "Free" | "Rent";
  rentPrice?: number;
  description: string;
  image: string;
  seller: {
    name: string;
    year: string;
    department: string;
  };
  status: "pending" | "approved" | "rejected";
}

const MarketplaceItemPage = () => {
  const { id } = useParams<{ id: string }>();
  const [item, setItem] = useState<MarketplaceItem | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchItem = async () => {
      try {
        setLoading(true);
        setError(null);
        
        // Fetch the item from the API
        const response = await fetch(`https://campusconnect-gdg-backend.onrender.com/api/items/${id}`);
        
        if (response.ok) {
          const data = await response.json();
          
          // Transform the data to match the MarketplaceItem interface
          const transformedItem: MarketplaceItem = {
            id: data.id,
            name: data.title,
            category: data.category,
            condition: data.condition,
            price: data.price === "Free" ? "Free" : data.price.includes("Rent") ? "Rent" : parseInt(data.price),
            rentPrice: data.price.includes("Rent") ? parseInt(data.price.replace("Rent", "")) : undefined,
            description: data.description,
            image: data.image_path ? `https://campusconnect-gdg-backend.onrender.com${data.image_path}` : "https://images.unsplash.com/photo-1611532736597-de2d4265fba3?w=500&h=400&fit=crop",
            seller: { name: "Student", year: "", department: "" },
            status: data.status,
          };
          
          setItem(transformedItem);
        } else {
          setError("Item not found");
        }
      } catch (err) {
        setError("Failed to load item details");
        console.error("Error fetching item:", err);
      } finally {
        setLoading(false);
      }
    };

    fetchItem();
  }, [id]);

  const getPriceDisplay = () => {
    if (!item) return "";
    if (item.price === "Free") return "Free";
    if (item.price === "Rent") return `₹${item.rentPrice}/day`;
    return `₹${item.price}`;
  };

  const conditionColors: Record<string, "new" | "success" | "warning"> = {
    New: "new",
    Good: "success",
    Used: "warning",
  };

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
            <h2 className="text-2xl font-heading font-bold mb-4">Item Not Found</h2>
            <p className="text-muted-foreground mb-6">{error}</p>
            <Link to="/marketplace">
              <Button variant="default">
                <ArrowLeft className="h-4 w-4 mr-2" />
                Back to Marketplace
              </Button>
            </Link>
          </div>
        </main>
        <Footer />
      </div>
    );
  }

  if (!item) {
    return (
      <div className="min-h-screen flex flex-col">
        <Navbar />
        <main className="flex-1 bg-muted/30">
          <div className="container-main py-12 text-center">
            <h2 className="text-2xl font-heading font-bold mb-4">Item Not Found</h2>
            <p className="text-muted-foreground mb-6">The requested item does not exist.</p>
            <Link to="/marketplace">
              <Button variant="default">
                <ArrowLeft className="h-4 w-4 mr-2" />
                Back to Marketplace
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
          <Link to="/marketplace" className="inline-flex items-center gap-2 text-muted-foreground hover:text-foreground mb-6 transition-colors">
            <ArrowLeft className="h-4 w-4" />
            Back to Marketplace
          </Link>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {/* Item Image */}
            <div className="space-y-4">
              <Card className="overflow-hidden">
                <div className="relative aspect-[4/3] overflow-hidden bg-muted">
                  <img
                    src={item.image}
                    alt={item.name}
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute top-3 left-3 flex gap-2">
                    <Badge variant={conditionColors[item.condition]}>{item.condition}</Badge>
                  </div>
                  <div className="absolute top-3 right-3">
                    <Badge variant="default" className="text-sm font-semibold">
                      {getPriceDisplay()}
                    </Badge>
                  </div>
                </div>
              </Card>
            </div>

            {/* Item Details */}
            <div className="space-y-6">
              <div>
                <span className="text-xs font-medium text-muted-foreground uppercase tracking-wider">
                  {item.category}
                </span>
                <h1 className="text-3xl font-heading font-bold text-foreground mt-2">
                  {item.name}
                </h1>
              </div>

              <div className="space-y-4">
                <p className="text-muted-foreground text-base leading-relaxed">
                  {item.description}
                </p>

                <div className="pt-4 border-t border-border/50">
                  <h3 className="font-heading font-semibold text-lg mb-3">Item Details</h3>
                  <div className="grid grid-cols-2 gap-4 text-sm">
                    <div className="flex items-center gap-2">
                      <span className="text-muted-foreground">Condition:</span>
                      <Badge variant={conditionColors[item.condition]}>{item.condition}</Badge>
                    </div>
                    <div className="flex items-center gap-2">
                      <span className="text-muted-foreground">Price:</span>
                      <span className="font-medium text-foreground">{getPriceDisplay()}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <span className="text-muted-foreground">Category:</span>
                      <span className="font-medium text-foreground">{item.category}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <span className="text-muted-foreground">Status:</span>
                      <Badge variant={item.status === "approved" ? "approved" : item.status === "pending" ? "pending" : "rejected"}>
                        {item.status.charAt(0).toUpperCase() + item.status.slice(1)}
                      </Badge>
                    </div>
                  </div>
                </div>

                <div className="pt-4 border-t border-border/50">
                  <h3 className="font-heading font-semibold text-lg mb-3">Seller Information</h3>
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 rounded-full bg-muted flex items-center justify-center flex-shrink-0">
                      <User className="h-6 w-6 text-muted-foreground" />
                    </div>
                    <div>
                      <h4 className="font-medium text-foreground">{item.seller.name}</h4>
                      <p className="text-sm text-muted-foreground">
                        {item.seller.year} · {item.seller.department}
                      </p>
                    </div>
                  </div>
                </div>

                <div className="flex gap-3 pt-6">
                  <Button variant="default" size="lg" className="flex-1 gap-2">
                    <MessageCircle className="h-5 w-5" />
                    Contact Seller
                  </Button>
                  <Button variant="outline" size="lg" className="gap-2">
                    <Eye className="h-5 w-5" />
                    View Profile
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

export default MarketplaceItemPage;
