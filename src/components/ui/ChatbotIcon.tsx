import { useState } from "react";
import { MessageCircle } from "lucide-react";
import { Button } from "./button";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from "./dialog";
import { Card, CardContent, CardHeader } from "./card";
import { Badge } from "./badge";

interface ChatbotIconProps {
  opportunities: {
    id: string;
    title: string;
    type: string;
    mode: string;
    deadline: string;
    team_size: number;
    skills: string[];
    description: string;
    status: string;
    posted_by: string;
    created_at: string;
    image_path?: string;
    prize?: string;
    tags?: string[];
    icon?: any;
  }[];
}

export const ChatbotIcon = ({ opportunities }: ChatbotIconProps) => {
  const [isOpen, setIsOpen] = useState(false);
  const [selectedOpportunity, setSelectedOpportunity] = useState(null);

  const handleOpenChat = () => {
    setIsOpen(true);
  };

  const handleCloseChat = () => {
    setIsOpen(false);
  };

  const handleSelectOpportunity = (opp) => {
    setSelectedOpportunity(opp);
  };

  const getOpportunitySummary = () => {
    if (opportunities.length === 0) {
      return "No opportunities available at the moment.";
    }

    const summary = opportunities.map((opp) => {
      return `• ${opp.title}: ${opp.type} (${opp.mode}) - Deadline: ${new Date(opp.deadline).toLocaleDateString()}`;
    }).join("\n");

    return `Here are the available opportunities:\n\n${summary}`;
  };

  return (
    <div className="fixed bottom-6 right-6 z-50">
      <Button
        onClick={handleOpenChat}
        className="w-14 h-14 rounded-full shadow-lg hover:shadow-xl transition-shadow"
        variant="default"
        size="icon"
      >
        <MessageCircle className="h-6 w-6" />
      </Button>

      <Dialog open={isOpen} onOpenChange={setIsOpen}>
        <DialogContent className="sm:max-w-[600px]">
          <DialogHeader>
            <DialogTitle>Opportunity Chatbot</DialogTitle>
            <DialogDescription>
              Here are the details and summary of available opportunities.
            </DialogDescription>
          </DialogHeader>
          <div className="py-4">
            {selectedOpportunity ? (
              <div className="space-y-4">
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => setSelectedOpportunity(null)}
                >
                  Back to Summary
                </Button>
                <Card>
                  <CardHeader>
                    <h3 className="font-heading font-semibold text-lg">{selectedOpportunity.title}</h3>
                    <div className="flex items-center gap-2 mb-1">
                      <Badge variant="secondary">{selectedOpportunity.type}</Badge>
                      <Badge variant={selectedOpportunity.mode === "Online" ? "info" : selectedOpportunity.mode === "Offline" ? "warning" : "success"}>
                        {selectedOpportunity.mode}
                      </Badge>
                    </div>
                  </CardHeader>
                  <CardContent>
                    <p className="text-muted-foreground text-sm mb-4">
                      {selectedOpportunity.description}
                    </p>
                    <div className="space-y-2 mb-4">
                      <div className="flex items-center gap-2 text-sm">
                        <span className="text-foreground">Deadline: {new Date(selectedOpportunity.deadline).toLocaleDateString()}</span>
                      </div>
                      <div className="flex items-center gap-2 text-sm">
                        <span className="text-foreground">Team: {selectedOpportunity.team_size} members</span>
                      </div>
                      {selectedOpportunity.prize && (
                        <div className="flex items-center gap-2 text-sm">
                          <span className="text-foreground font-medium text-success">{selectedOpportunity.prize}</span>
                        </div>
                      )}
                    </div>
                    {selectedOpportunity.skills && selectedOpportunity.skills.length > 0 && (
                      <div className="flex flex-wrap gap-2 mb-4">
                        {selectedOpportunity.skills.map((skill) => (
                          <Badge key={skill} variant="outline" className="text-xs">
                            {skill}
                          </Badge>
                        ))}
                      </div>
                    )}
                  </CardContent>
                </Card>
              </div>
            ) : (
              <div className="space-y-4">
                <pre className="whitespace-pre-wrap text-sm text-muted-foreground">
                  {getOpportunitySummary()}
                </pre>
                {opportunities.length > 0 && (
                  <div className="space-y-2">
                    <p className="text-sm font-medium">Select an opportunity for more details:</p>
                    {opportunities.map((opp) => (
                      <Button
                        key={opp.id}
                        variant="ghost"
                        size="sm"
                        className="w-full justify-start"
                        onClick={() => handleSelectOpportunity(opp)}
                      >
                        {opp.title}
                      </Button>
                    ))}
                  </div>
                )}
              </div>
            )}
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
};
