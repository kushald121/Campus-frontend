import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Eye, MessageCircle } from "lucide-react";
import { Link } from "react-router-dom";

export interface MarketplaceItem {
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

interface ItemCardProps {
  item: MarketplaceItem;
}

const conditionColors: Record<string, "new" | "success" | "warning"> = {
  New: "new",
  Good: "success",
  Used: "warning",
};

export function ItemCard({ item }: ItemCardProps) {
  const getPriceDisplay = () => {
    if (item.price === "Free") return "Free";
    if (item.price === "Rent") return `₹${item.rentPrice}/day`;
    return `₹${item.price}`;
  };

  const getPriceBadgeVariant = (): "free" | "rent" | "default" => {
    if (item.price === "Free") return "free";
    if (item.price === "Rent") return "rent";
    return "default";
  };

  return (
    <Link to={`/marketplace/${item.id}`} className="block">
      <Card className="group overflow-hidden hover:shadow-elevated hover:-translate-y-1 transition-all duration-300">
      {/* Image */}
      <div className="relative aspect-[4/3] overflow-hidden bg-muted">
        <img
          src={item.image}
          alt={item.name}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
        />
        <div className="absolute top-3 left-3 flex gap-2">
          <Badge variant={conditionColors[item.condition]}>{item.condition}</Badge>
        </div>
        <div className="absolute top-3 right-3">
          <Badge variant={getPriceBadgeVariant()} className="text-sm font-semibold">
            {getPriceDisplay()}
          </Badge>
        </div>
      </div>

      {/* Content */}
      <div className="p-5">
        <div className="mb-3">
          <span className="text-xs font-medium text-muted-foreground uppercase tracking-wider">
            {item.category}
          </span>
          <h3 className="font-heading font-semibold text-lg text-foreground mt-1 line-clamp-1">
            {item.name}
          </h3>
        </div>

        <p className="text-sm text-muted-foreground line-clamp-2 mb-4">
          {item.description}
        </p>

        {/* Seller Info */}
        <div className="flex items-center justify-between pt-4 border-t border-border/50">
          <div className="text-sm">
            <span className="text-muted-foreground">by </span>
            <span className="font-medium text-foreground">{item.seller.name}</span>
            <span className="text-muted-foreground"> · {item.seller.year} {item.seller.department}</span>
          </div>
        </div>

        {/* Actions */}
        <div className="flex gap-2 mt-4">
          <Button variant="default" size="sm" className="flex-1 gap-2">
            <Eye className="h-4 w-4" />
            View Details
          </Button>
          <Button variant="outline" size="sm" className="gap-2">
            <MessageCircle className="h-4 w-4" />
          </Button>
        </div>
      </div>
    </Card>
    </Link>
  );
}
