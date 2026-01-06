import { useState } from "react";
import { Link } from "react-router-dom";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { 
  Upload, 
  Image as ImageIcon, 
  ArrowLeft,
  Info,
  CheckCircle2
} from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import { useRef } from "react";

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

const UploadItem = () => {
  const { toast } = useToast();
  const [formData, setFormData] = useState({
    name: "",
    category: "",
    condition: "Good",
    priceType: "sale",
    price: "",
    description: "",
  });
  const [submitted, setSubmitted] = useState(false);
  const [images, setImages] = useState<File[]>([]);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleImageUpload = (files: FileList) => {
    const validFiles: File[] = [];
    
    for (let i = 0; i < Math.min(files.length, 4); i++) {
      const file = files[i];
      if (file.size <= 5 * 1024 * 1024 && (file.type === 'image/png' || file.type === 'image/jpeg')) {
        validFiles.push(file);
      } else {
        toast({
          title: 'Invalid File',
          description: `File ${file.name} is invalid. Only PNG/JPG up to 5MB allowed.`,
          variant: 'destructive',
        });
      }
    }

    setImages(prev => [...prev, ...validFiles].slice(0, 4));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (images.length === 0) {
      toast({
        title: 'Error',
        description: 'Please upload at least one image.',
        variant: 'destructive',
      });
      return;
    }

    try {
      const token = localStorage.getItem('token');
      if (!token) {
        throw new Error('No authentication token found');
      }

      // Upload images first
      const imageUrls = await Promise.all(
        images.map(async (image) => {
          const formData = new FormData();
          formData.append('image', image);

          const response = await fetch('https://campusconnect-gdg-backend.onrender.com/api/upload', {
            method: 'POST',
            headers: {
              'Authorization': `Bearer ${token}`,
            },
            body: formData,
          });

          if (!response.ok) {
            const errorData = await response.json();
            console.error('Image upload error:', errorData);
            throw new Error(errorData.error || 'Image upload failed');
          }

          const data = await response.json();
          return data.path;
        })
      );

      // Submit item data with image URLs - map frontend field names to backend expectations
      const itemData = {
        title: formData.name, // Map name to title
        description: formData.description,
        category: formData.category,
        condition: formData.condition,
        price: formData.priceType === 'free' ? '0' : formData.price,
        image_path: imageUrls[0], // Use first image as primary
      };

      console.log('Submitting item data:', itemData);

      const itemResponse = await fetch('https://campusconnect-gdg-backend.onrender.com/api/items', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`,
        },
        body: JSON.stringify(itemData),
      });

      if (itemResponse.ok) {
        setSubmitted(true);
        toast({
          title: "Item submitted for approval!",
          description: "You'll be notified once an admin reviews your listing.",
        });
      } else {
        const errorData = await itemResponse.json();
        toast({
          title: 'Error',
          description: errorData.error || 'Failed to submit item.',
          variant: 'destructive',
        });
      }
    } catch (error) {
      console.error('Error submitting item:', error);
      toast({
        title: 'Error',
        description: 'An error occurred while submitting your item.',
        variant: 'destructive',
      });
    }
  };

  if (submitted) {
    return (
      <div className="min-h-screen flex flex-col">
        <Navbar />
        <main className="flex-1 bg-muted/30 py-12">
          <div className="container-main max-w-2xl">
            <Card className="text-center py-12">
              <CardContent>
                <div className="w-16 h-16 rounded-full bg-success/10 flex items-center justify-center mx-auto mb-6">
                  <CheckCircle2 className="h-8 w-8 text-success" />
                </div>
                <h2 className="text-2xl font-heading font-bold text-foreground mb-3">
                  Item Submitted Successfully!
                </h2>
                <p className="text-muted-foreground mb-6 max-w-md mx-auto">
                  Your item has been sent for admin approval. You'll receive a notification once it's reviewed.
                </p>
                <div className="flex gap-4 justify-center">
                  <Link to="/dashboard">
                    <Button variant="default">Go to Dashboard</Button>
                  </Link>
                  <Button variant="outline" onClick={() => setSubmitted(false)}>
                    Upload Another
                  </Button>
                </div>
              </CardContent>
            </Card>
          </div>
        </main>
        <Footer />
      </div>
    );
  }

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <main className="flex-1 bg-muted/30 py-8">
        <div className="container-main max-w-2xl">
          {/* Back Button */}
          <Link to="/marketplace" className="inline-flex items-center gap-2 text-muted-foreground hover:text-foreground mb-6 transition-colors">
            <ArrowLeft className="h-4 w-4" />
            Back to Marketplace
          </Link>

          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Upload className="h-5 w-5" />
                Upload Item
              </CardTitle>
              <CardDescription>
                List your academic essentials for sale, rent, or give away free
              </CardDescription>
            </CardHeader>
            <CardContent>
              <form onSubmit={handleSubmit} className="space-y-6">
                {/* Item Name */}
                <div className="space-y-2">
                  <Label htmlFor="name">Item Name *</Label>
                  <Input
                    id="name"
                    placeholder="e.g., Casio Scientific Calculator"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    required
                  />
                </div>

                {/* Category */}
                <div className="space-y-2">
                  <Label>Category *</Label>
                  <Select
                    value={formData.category}
                    onValueChange={(value) => setFormData({ ...formData, category: value })}
                    required
                  >
                    <SelectTrigger>
                      <SelectValue placeholder="Select a category" />
                    </SelectTrigger>
                    <SelectContent>
                      {categories.map((cat) => (
                        <SelectItem key={cat} value={cat}>
                          {cat}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>

                {/* Condition */}
                <div className="space-y-3">
                  <Label>Condition *</Label>
                  <RadioGroup
                    value={formData.condition}
                    onValueChange={(value) => setFormData({ ...formData, condition: value })}
                    className="flex gap-4"
                  >
                    {conditions.map((condition) => (
                      <div key={condition} className="flex-1">
                        <RadioGroupItem
                          value={condition}
                          id={condition}
                          className="peer sr-only"
                        />
                        <Label
                          htmlFor={condition}
                          className="flex items-center justify-center p-3 rounded-xl border-2 border-border cursor-pointer hover:bg-muted/50 peer-data-[state=checked]:border-primary peer-data-[state=checked]:bg-primary/5 transition-all text-center"
                        >
                          {condition}
                        </Label>
                      </div>
                    ))}
                  </RadioGroup>
                </div>

                {/* Price Type */}
                <div className="space-y-3">
                  <Label>Listing Type *</Label>
                  <RadioGroup
                    value={formData.priceType}
                    onValueChange={(value) => setFormData({ ...formData, priceType: value })}
                    className="flex gap-4"
                  >
                    <div className="flex-1">
                      <RadioGroupItem value="sale" id="sale" className="peer sr-only" />
                      <Label
                        htmlFor="sale"
                        className="flex flex-col items-center p-4 rounded-xl border-2 border-border cursor-pointer hover:bg-muted/50 peer-data-[state=checked]:border-primary peer-data-[state=checked]:bg-primary/5 transition-all"
                      >
                        <span className="font-medium">For Sale</span>
                        <span className="text-xs text-muted-foreground">Set a price</span>
                      </Label>
                    </div>
                    <div className="flex-1">
                      <RadioGroupItem value="free" id="free" className="peer sr-only" />
                      <Label
                        htmlFor="free"
                        className="flex flex-col items-center p-4 rounded-xl border-2 border-border cursor-pointer hover:bg-muted/50 peer-data-[state=checked]:border-success peer-data-[state=checked]:bg-success/5 transition-all"
                      >
                        <span className="font-medium">Free</span>
                        <span className="text-xs text-muted-foreground">Give it away</span>
                      </Label>
                    </div>
                    <div className="flex-1">
                      <RadioGroupItem value="rent" id="rent" className="peer sr-only" />
                      <Label
                        htmlFor="rent"
                        className="flex flex-col items-center p-4 rounded-xl border-2 border-border cursor-pointer hover:bg-muted/50 peer-data-[state=checked]:border-info peer-data-[state=checked]:bg-info/5 transition-all"
                      >
                        <span className="font-medium">For Rent</span>
                        <span className="text-xs text-muted-foreground">Daily rate</span>
                      </Label>
                    </div>
                  </RadioGroup>
                </div>

                {/* Price Input */}
                {formData.priceType !== "free" && (
                  <div className="space-y-2">
                    <Label htmlFor="price">
                      {formData.priceType === "rent" ? "Daily Rent (₹)" : "Price (₹)"} *
                    </Label>
                    <Input
                      id="price"
                      type="number"
                      placeholder="Enter amount"
                      value={formData.price}
                      onChange={(e) => setFormData({ ...formData, price: e.target.value })}
                      required={formData.priceType !== "free"}
                    />
                  </div>
                )}

                {/* Description */}
                <div className="space-y-2">
                  <Label htmlFor="description">Description *</Label>
                  <Textarea
                    id="description"
                    placeholder="Describe your item's condition, features, and any important details..."
                    value={formData.description}
                    onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                    rows={4}
                    required
                  />
                </div>

                {/* Image Upload */}
                <div className="space-y-2">
                  <Label>Upload Images *</Label>
                  <div
                    className="border-2 border-dashed border-border rounded-xl p-8 text-center hover:border-primary/50 transition-colors cursor-pointer"
                    onClick={() => fileInputRef.current?.click()}
                    onDragOver={(e) => e.preventDefault()}
                    onDrop={(e) => {
                      e.preventDefault();
                      if (e.dataTransfer.files.length > 0) {
                        handleImageUpload(e.dataTransfer.files);
                      }
                    }}
                  >
                    <input
                      type="file"
                      ref={fileInputRef}
                      accept="image/png, image/jpeg"
                      multiple
                      onChange={(e) => e.target.files && handleImageUpload(e.target.files)}
                      className="hidden"
                    />
                    <ImageIcon className="h-10 w-10 text-muted-foreground mx-auto mb-3" />
                    <p className="text-sm font-medium text-foreground mb-1">
                      Click to upload or drag and drop
                    </p>
                    <p className="text-xs text-muted-foreground">
                      PNG, JPG up to 5MB (max 4 images)
                    </p>
                  </div>
                  {images.length > 0 && (
                    <div className="flex gap-2 flex-wrap mt-2">
                      {images.map((image, index) => (
                        <div key={index} className="relative w-20 h-20 rounded-lg overflow-hidden border border-border">
                          <img
                            src={URL.createObjectURL(image)}
                            alt={`Preview ${index + 1}`}
                            className="w-full h-full object-cover"
                          />
                        </div>
                      ))}
                    </div>
                  )}
                </div>

                {/* Info Notice */}
                <div className="flex gap-3 p-4 rounded-xl bg-info/10 border border-info/20">
                  <Info className="h-5 w-5 text-info flex-shrink-0 mt-0.5" />
                  <div className="text-sm">
                    <p className="font-medium text-foreground mb-1">Admin Approval Required</p>
                    <p className="text-muted-foreground">
                      Your listing will be reviewed by an admin before it appears in the marketplace. This usually takes 24-48 hours.
                    </p>
                  </div>
                </div>

                {/* Submit Button */}
                <Button type="submit" variant="hero" size="lg" className="w-full">
                  Submit for Approval
                </Button>
              </form>
            </CardContent>
          </Card>
        </div>
      </main>
      <Footer />
    </div>
  );
};

export default UploadItem;
