import { useState } from "react";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { ItemCard, MarketplaceItem } from "@/components/marketplace/ItemCard";
import { FilterSidebar } from "@/components/marketplace/FilterSidebar";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Search, SlidersHorizontal, Plus } from "lucide-react";
import { Link } from "react-router-dom";

// Sample data
const sampleItems: MarketplaceItem[] = [
  {
    id: "1",
    name: "Casio FX-991ES Plus Scientific Calculator",
    category: "Calculators",
    condition: "Good",
    price: 450,
    description: "Well-maintained scientific calculator, perfect for engineering students. All buttons working perfectly.",
    image: "https://images.unsplash.com/photo-1611532736597-de2d4265fba3?w=500&h=400&fit=crop",
    seller: { name: "Rahul M.", year: "3rd Year", department: "CSE" },
    status: "approved",
  },
  {
    id: "2",
    name: "Engineering Drawing Kit Complete Set",
    category: "Drawing Instruments",
    condition: "New",
    price: 800,
    description: "Brand new Rotring drawing kit with compass, divider, set squares, and carrying case. Never used.",
    image: "https://images.unsplash.com/photo-1503676260728-1c00da094a0b?w=500&h=400&fit=crop",
    seller: { name: "Priya S.", year: "4th Year", department: "Mech" },
    status: "approved",
  },
  {
    id: "3",
    name: "White Lab Coat - Chemistry Lab",
    category: "Lab Equipment",
    condition: "Good",
    price: "Free",
    description: "Clean white lab coat, size M. Used for one semester in chemistry lab. Giving away for free to juniors.",
    image: "https://images.unsplash.com/photo-1581056771107-24ca5f033842?w=500&h=400&fit=crop",
    seller: { name: "Amit K.", year: "4th Year", department: "Chem" },
    status: "approved",
  },
  {
    id: "4",
    name: "Data Structures & Algorithms Textbook",
    category: "Books & Notes",
    condition: "Used",
    price: 200,
    description: "Cormen CLRS book with some highlights and notes. Great for DSA preparation and placements.",
    image: "https://images.unsplash.com/photo-1544716278-ca5e3f4abd8c?w=500&h=400&fit=crop",
    seller: { name: "Sneha R.", year: "3rd Year", department: "CSE" },
    status: "approved",
  },
  {
    id: "5",
    name: "Arduino Uno R3 Starter Kit",
    category: "Electronics",
    condition: "Good",
    price: "Rent",
    rentPrice: 50,
    description: "Complete Arduino kit with sensors, LEDs, and breadboard. Available for rent for projects.",
    image: "https://images.unsplash.com/photo-1518770660439-4636190af475?w=500&h=400&fit=crop",
    seller: { name: "Vikram P.", year: "2nd Year", department: "ECE" },
    status: "approved",
  },
  {
    id: "6",
    name: "Safety Goggles - Workshop",
    category: "Lab Equipment",
    condition: "New",
    price: 150,
    description: "Brand new safety goggles for workshop. Mandatory for first-year students. UV protection.",
    image: "https://images.unsplash.com/photo-1585314062604-1a357de8b000?w=500&h=400&fit=crop",
    seller: { name: "Deepa L.", year: "2nd Year", department: "Civil" },
    status: "approved",
  },
];

const Marketplace = () => {
  const [filterOpen, setFilterOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");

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
                  Showing <span className="font-medium text-foreground">{sampleItems.length}</span> items
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-6">
                {sampleItems.map((item) => (
                  <ItemCard key={item.id} item={item} />
                ))}
              </div>
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
};

export default Marketplace;
