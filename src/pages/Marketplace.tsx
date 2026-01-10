import { useState, useEffect } from "react";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { ItemCard, MarketplaceItem } from "@/components/marketplace/ItemCard";
import { FilterSidebar } from "@/components/marketplace/FilterSidebar";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Search, SlidersHorizontal, Plus } from "lucide-react";
import { Link } from "react-router-dom";
import { useToast } from "@/hooks/use-toast";

const Marketplace = () => {
  const [filterOpen, setFilterOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [items, setItems] = useState<MarketplaceItem[]>([]);
  const [loading, setLoading] = useState(true);
  const { toast } = useToast();

  // Fetch approved items from the backend
  useEffect(() => {
    const fetchApprovedItems = async () => {
      try {
        const response = await fetch('https://campusconnect-gdg-backend.onrender.com/api/items');
        
        if (response.ok) {
          const data = await response.json();
          
          // Transform the data to match the MarketplaceItem interface
          const transformedItems = data.map((item: any) => ({
            id: item.id,
            name: item.title,
            category: item.category,
            condition: item.condition,
            price: item.price === "Free" ? "Free" : item.price.includes("Rent") ? "Rent" : parseInt(item.price),
            rentPrice: item.price.includes("Rent") ? parseInt(item.price.replace("Rent", "")) : undefined,
            description: item.description,
            image: item.image_path ? (item.image_path.startsWith('http') ? item.image_path : `https://campusconnect-gdg-backend.onrender.com${item.image_path}`) : "https://images.unsplash.com/photo-1611532736597-de2d4265fba3?w=500&h=400&fit=crop",
            seller: { name: "Student", year: "", department: "" },
            status: item.status,
          }));
          
          setItems(transformedItems);
        } else {
          toast({
            title: 'Error',
            description: 'Failed to fetch marketplace items.',
            variant: 'destructive',
          });
        }
      } catch (error) {
        console.error('Error fetching approved items:', error);
        toast({
          title: 'Error',
          description: 'An error occurred while fetching marketplace items.',
          variant: 'destructive',
        });
      } finally {
        setLoading(false);
      }
    };

    fetchApprovedItems();
  }, [toast]);

  // Filter items based on search query
  const filteredItems = items.filter(item =>
    item.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    item.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
    item.category.toLowerCase().includes(searchQuery.toLowerCase())
  );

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
                  Marketplace
                </h1>
                <p className="text-muted-foreground mt-1">
                  Buy, sell, or rent academic essentials from verified students
                </p>
              </div>
              <Link to="/upload-item">
                <Button variant="accent" size="lg" className="gap-2">
                  <Plus className="h-5 w-5" />
                  Upload Item
                </Button>
              </Link>
            </div>

            {/* Search & Filter Bar */}
            <div className="flex gap-3 mt-6">
              <div className="relative flex-1">
                <Search className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
                <Input
                  placeholder="Search for items..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="pl-12"
                />
              </div>
              <Button
                variant="outline"
                className="gap-2 lg:hidden"
                onClick={() => setFilterOpen(true)}
              >
                <SlidersHorizontal className="h-5 w-5" />
                Filters
              </Button>
            </div>
          </div>
        </div>

        {/* Content */}
        <div className="container-main py-8">
          <div className="flex gap-8">
            {/* Sidebar */}
            <FilterSidebar isOpen={filterOpen} onClose={() => setFilterOpen(false)} />

            {/* Items Grid */}
            <div className="flex-1">
              <div className="flex items-center justify-between mb-6">
                <p className="text-muted-foreground">
                  Showing <span className="font-medium text-foreground">{filteredItems.length}</span> items
                </p>
              </div>

              {loading ? (
                <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-6">
                  {[1, 2, 3, 4, 5, 6].map((i) => (
                    <div key={i} className="flex flex-col space-y-3">
                      <div className="h-[180px] w-full rounded-xl bg-muted animate-pulse"></div>
                      <div className="space-y-2">
                        <div className="h-4 w-3/4 rounded bg-muted animate-pulse"></div>
                        <div className="h-4 w-1/2 rounded bg-muted animate-pulse"></div>
                      </div>
                    </div>
                  ))}
                </div>
              ) : filteredItems.length === 0 ? (
                <div className="text-center py-12">
                  <h3 className="text-xl font-heading font-semibold mb-2">No Items Found</h3>
                  <p className="text-muted-foreground">There are no approved items in the marketplace yet.</p>
                </div>
              ) : (
                <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-6">
                  {filteredItems.map((item) => (
                    <ItemCard key={item.id} item={item} />
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
};

export default Marketplace;
