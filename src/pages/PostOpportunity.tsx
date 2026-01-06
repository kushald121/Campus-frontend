import { useState, useRef } from "react";
import { Link } from "react-router-dom";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { 
  Upload, 
  Image as ImageIcon, 
  ArrowLeft,
  Info,
  CheckCircle2,
  Calendar as CalendarIcon,
  Users as UsersIcon,
  Tag as TagIcon
} from "lucide-react";
import { useToast } from "@/hooks/use-toast";

const opportunityTypes = [
  "Hackathon",
  "Coding Competition",
  "Design Contest",
  "Business Case Competition",
  "Research Competition",
  "Innovation Challenge",
  "Other"
];

const opportunityModes = [
  "Online",
  "Offline",
  "Hybrid"
];

const PostOpportunity = () => {
  const { toast } = useToast();
  const [formData, setFormData] = useState({
    title: "",
    type: "",
    mode: "Online",
    deadline: "",
    teamSize: "",
    prize: "",
    description: "",
    skills: "",
    location: "",
  });
  const [submitted, setSubmitted] = useState(false);
  const [image, setImage] = useState<File | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleImageUpload = (files: FileList) => {
    if (files.length > 0) {
      const file = files[0];
      if (file.size <= 5 * 1024 * 1024 && (file.type === 'image/png' || file.type === 'image/jpeg')) {
        setImage(file);
      } else {
        toast({
          title: 'Invalid File',
          description: `File ${file.name} is invalid. Only PNG/JPG up to 5MB allowed.`,
          variant: 'destructive',
        });
      }
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    try {
      const token = localStorage.getItem('token');
      if (!token) {
        throw new Error('No authentication token found');
      }

      // Upload image first if available
      let imagePath = "";
      if (image) {
        const formData = new FormData();
        formData.append('image', image);

        const uploadResponse = await fetch('https://campusconnect-gdg-backend.onrender.com/api/upload', {
          method: 'POST',
          headers: {
            'Authorization': `Bearer ${token}`,
          },
          body: formData,
        });

        if (!uploadResponse.ok) {
          throw new Error('Image upload failed');
        }

        const uploadData = await uploadResponse.json();
        imagePath = uploadData.path;
      }

      // Prepare opportunity data
      const opportunityData = {
        title: formData.title,
        type: formData.type,
        mode: formData.mode,
        deadline: formData.deadline,
        teamSize: parseInt(formData.teamSize) || 1,
        skills: formData.skills.split(',').map(skill => skill.trim()),
        description: formData.description,
        prize: formData.prize,
        location: formData.location,
        image_path: imagePath
      };

      const response = await fetch('https://campusconnect-gdg-backend.onrender.com/api/opportunities', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`,
        },
        body: JSON.stringify(opportunityData),
      });

      if (response.ok) {
        setSubmitted(true);
        toast({
          title: "Opportunity posted successfully!",
          description: "Your competition/hackathon has been listed.",
        });
      } else {
        const errorData = await response.json();
        toast({
          title: 'Error',
          description: errorData.error || 'Failed to post opportunity.',
          variant: 'destructive',
        });
      }
    } catch (error) {
      console.error('Error posting opportunity:', error);
      toast({
        title: 'Error',
        description: 'An error occurred while posting your opportunity.',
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
                  Opportunity Posted Successfully!
                </h2>
                <p className="text-muted-foreground mb-6 max-w-md mx-auto">
                  Your competition/hackathon has been listed and is now visible to all students.
                </p>
                <div className="flex gap-4 justify-center">
                  <Link to="/opportunities">
                    <Button variant="default">
                      View Opportunities
                    </Button>
                  </Link>
                  <Button variant="outline" onClick={() => setSubmitted(false)}>
                    Post Another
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
          <Link to="/opportunities" className="inline-flex items-center gap-2 text-muted-foreground hover:text-foreground mb-6 transition-colors">
            <ArrowLeft className="h-4 w-4" />
            Back to Opportunities
          </Link>

          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Upload className="h-5 w-5" />
                Post New Opportunity
              </CardTitle>
              <CardDescription>
                Share hackathons, competitions, and events with the campus community
              </CardDescription>
            </CardHeader>
            <CardContent>
              <form onSubmit={handleSubmit} className="space-y-6">
                {/* Opportunity Title */}
                <div className="space-y-2">
                  <Label htmlFor="title">Title *</Label>
                  <Input
                    id="title"
                    placeholder="e.g., HackMIT 2025"
                    value={formData.title}
                    onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                    required
                  />
                </div>

                {/* Type and Mode */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label>Type *</Label>
                    <Select
                      value={formData.type}
                      onValueChange={(value) => setFormData({ ...formData, type: value })}
                      required
                    >
                      <SelectTrigger>
                        <SelectValue placeholder="Select type" />
                      </SelectTrigger>
                      <SelectContent>
                        {opportunityTypes.map((type) => (
                          <SelectItem key={type} value={type}>
                            {type}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>

                  <div className="space-y-2">
                    <Label>Mode *</Label>
                    <Select
                      value={formData.mode}
                      onValueChange={(value) => setFormData({ ...formData, mode: value })}
                      required
                    >
                      <SelectTrigger>
                        <SelectValue placeholder="Select mode" />
                      </SelectTrigger>
                      <SelectContent>
                        {opportunityModes.map((mode) => (
                          <SelectItem key={mode} value={mode}>
                            {mode}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>
                </div>

                {/* Deadline and Team Size */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="deadline">Deadline *</Label>
                    <div className="relative">
                      <CalendarIcon className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
                      <Input
                        id="deadline"
                        type="date"
                        value={formData.deadline}
                        onChange={(e) => setFormData({ ...formData, deadline: e.target.value })}
                        className="pl-10"
                        required
                      />
                    </div>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="teamSize">Team Size *</Label>
                    <div className="relative">
                      <UsersIcon className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
                      <Input
                        id="teamSize"
                        type="number"
                        placeholder="e.g., 4"
                        value={formData.teamSize}
                        onChange={(e) => setFormData({ ...formData, teamSize: e.target.value })}
                        className="pl-10"
                        min="1"
                        required
                      />
                    </div>
                  </div>
                </div>

                {/* Prize */}
                <div className="space-y-2">
                  <Label htmlFor="prize">Prize/Motivation</Label>
                  <Input
                    id="prize"
                    placeholder="e.g., $10,000 cash prize, Internship opportunities"
                    value={formData.prize}
                    onChange={(e) => setFormData({ ...formData, prize: e.target.value })}
                  />
                </div>

                {/* Location */}
                <div className="space-y-2">
                  <Label htmlFor="location">Location/Platform</Label>
                  <Input
                    id="location"
                    placeholder="e.g., MIT Campus, Boston or https://hackmit.com"
                    value={formData.location}
                    onChange={(e) => setFormData({ ...formData, location: e.target.value })}
                  />
                </div>

                {/* Skills */}
                <div className="space-y-2">
                  <Label htmlFor="skills">Required Skills (comma separated)</Label>
                  <div className="relative">
                    <TagIcon className="absolute left-3 top-4 h-5 w-5 text-muted-foreground" />
                    <Textarea
                      id="skills"
                      placeholder="e.g., React, Node.js, Python, UI/UX Design"
                      value={formData.skills}
                      onChange={(e) => setFormData({ ...formData, skills: e.target.value })}
                      className="pl-10 min-h-[80px]"
                    />
                  </div>
                </div>

                {/* Description */}
                <div className="space-y-2">
                  <Label htmlFor="description">Description *</Label>
                  <Textarea
                    id="description"
                    placeholder="Describe the competition, rules, evaluation criteria, and any other important details..."
                    value={formData.description}
                    onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                    rows={5}
                    required
                  />
                </div>

                {/* Image Upload */}
                <div className="space-y-2">
                  <Label>Upload Featured Image (Optional)</Label>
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
                      onChange={(e) => e.target.files && handleImageUpload(e.target.files)}
                      className="hidden"
                    />
                    <ImageIcon className="h-10 w-10 text-muted-foreground mx-auto mb-3" />
                    <p className="text-sm font-medium text-foreground mb-1">
                      Click to upload or drag and drop
                    </p>
                    <p className="text-xs text-muted-foreground">
                      PNG, JPG up to 5MB
                    </p>
                  </div>
                  {image && (
                    <div className="flex gap-2 flex-wrap mt-2">
                      <div className="relative w-20 h-20 rounded-lg overflow-hidden border border-border">
                        <img
                          src={URL.createObjectURL(image)}
                          alt="Preview"
                          className="w-full h-full object-cover"
                        />
                      </div>
                    </div>
                  )}
                </div>

                {/* Info Notice */}
                <div className="flex gap-3 p-4 rounded-xl bg-info/10 border border-info/20">
                  <Info className="h-5 w-5 text-info flex-shrink-0 mt-0.5" />
                  <div className="text-sm">
                    <p className="font-medium text-foreground mb-1">Posting Guidelines</p>
                    <p className="text-muted-foreground">
                      Only seniors and admins can post opportunities. Your posting will be visible immediately to all students.
                    </p>
                  </div>
                </div>

                {/* Submit Button */}
                <Button type="submit" variant="hero" size="lg" className="w-full">
                  Post Opportunity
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

export default PostOpportunity;
