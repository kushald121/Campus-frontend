import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { Label } from "@/components/ui/label";
import { Slider } from "@/components/ui/slider";
import { X } from "lucide-react";

const categories = [
  "Lab Equipment",
  "Books & Notes",
  "Calculators",
  "Drawing Instruments",
  "Electronics",
  "Stationery",
  "Others",
];

const conditions = ["New", "Good", "Used"];
const priceTypes = ["For Sale", "Free", "For Rent"];

interface FilterSidebarProps {
  isOpen: boolean;
  onClose: () => void;
}

export function FilterSidebar({ isOpen, onClose }: FilterSidebarProps) {
  return (
    <>
      {/* Mobile Overlay */}
      {isOpen && (
        <div
          className="fixed inset-0 bg-foreground/20 backdrop-blur-sm z-40 lg:hidden"
          onClick={onClose}
        />
      )}

      {/* Sidebar */}
      <aside
        className={`
          fixed lg:sticky top-0 lg:top-20 left-0 h-full lg:h-auto w-80 lg:w-64
          bg-card border-r lg:border border-border/50 lg:rounded-2xl
          p-6 z-50 lg:z-0
          transform transition-transform duration-300 lg:transform-none
          ${isOpen ? "translate-x-0" : "-translate-x-full lg:translate-x-0"}
        `}
      >
        <div className="flex items-center justify-between mb-6 lg:hidden">
          <h3 className="font-heading font-semibold text-lg">Filters</h3>
          <button
            onClick={onClose}
            className="p-2 rounded-lg hover:bg-muted transition-colors"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Categories */}
        <div className="mb-8">
          <h4 className="font-heading font-semibold text-foreground mb-4">Category</h4>
          <div className="space-y-3">
            {categories.map((category) => (
              <div key={category} className="flex items-center gap-3">
                <Checkbox id={category} />
                <Label htmlFor={category} className="text-sm font-normal cursor-pointer">
                  {category}
                </Label>
              </div>
            ))}
          </div>
        </div>

        {/* Condition */}
        <div className="mb-8">
          <h4 className="font-heading font-semibold text-foreground mb-4">Condition</h4>
          <div className="space-y-3">
            {conditions.map((condition) => (
              <div key={condition} className="flex items-center gap-3">
                <Checkbox id={condition} />
                <Label htmlFor={condition} className="text-sm font-normal cursor-pointer">
                  {condition}
                </Label>
              </div>
            ))}
          </div>
        </div>

        {/* Price Type */}
        <div className="mb-8">
          <h4 className="font-heading font-semibold text-foreground mb-4">Price Type</h4>
          <div className="space-y-3">
            {priceTypes.map((type) => (
              <div key={type} className="flex items-center gap-3">
                <Checkbox id={type} />
                <Label htmlFor={type} className="text-sm font-normal cursor-pointer">
                  {type}
                </Label>
              </div>
            ))}
          </div>
        </div>

        {/* Price Range */}
        <div className="mb-8">
          <h4 className="font-heading font-semibold text-foreground mb-4">Price Range</h4>
          <Slider defaultValue={[0, 5000]} max={10000} step={100} className="mb-3" />
          <div className="flex justify-between text-sm text-muted-foreground">
            <span>₹0</span>
            <span>₹10,000</span>
          </div>
        </div>

        {/* Actions */}
        <div className="flex gap-3">
          <Button variant="outline" className="flex-1">
            Reset
          </Button>
          <Button variant="default" className="flex-1">
            Apply
          </Button>
        </div>
      </aside>
    </>
  );
}
