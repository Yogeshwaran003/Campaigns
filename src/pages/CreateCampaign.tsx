import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { useToast } from "@/hooks/use-toast";
import { useNavigate } from "react-router-dom";
import { 
  Save, 
  Send, 
  Eye, 
  Calendar,
  Users,
  Mail,
  FileText,
  ArrowLeft
} from "lucide-react";

export default function CreateCampaign() {
  const { toast } = useToast();
  const navigate = useNavigate();
  
  const [formData, setFormData] = useState({
    name: "",
    subject: "",
    content: "",
    template: "",
    recipients: "",
    scheduleType: "now",
    scheduledDate: "",
    scheduledTime: ""
  });

  const handleInputChange = (field: string, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const handleSaveDraft = () => {
    toast({
      title: "Campaign saved",
      description: "Your campaign has been saved as draft.",
    });
  };

  const handleSendCampaign = () => {
    if (!formData.name || !formData.subject || !formData.content) {
      toast({
        title: "Missing required fields",
        description: "Please fill in all required fields before sending.",
        variant: "destructive"
      });
      return;
    }

    toast({
      title: "Campaign sent",
      description: `Campaign "${formData.name}" has been sent successfully.`,
    });
    
    navigate("/campaigns");
  };

  const handlePreview = () => {
    toast({
      title: "Preview opened",
      description: "Campaign preview will open in a new window.",
    });
  };

  return (
    <div className="space-y-6 max-w-4xl">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-4">
          <Button 
            variant="ghost" 
            size="icon"
            onClick={() => navigate("/campaigns")}
          >
            <ArrowLeft className="w-4 h-4" />
          </Button>
          <div>
            <h1 className="text-3xl font-bold text-foreground">Create Campaign</h1>
            <p className="text-muted-foreground mt-1">
              Design and send your email campaign to subscribers.
            </p>
          </div>
        </div>
        
        <div className="flex items-center gap-2">
          <Button variant="outline" onClick={handlePreview}>
            <Eye className="w-4 h-4 mr-2" />
            Preview
          </Button>
          <Button variant="outline" onClick={handleSaveDraft}>
            <Save className="w-4 h-4 mr-2" />
            Save Draft
          </Button>
          <Button 
            className="bg-gradient-primary hover:opacity-90"
            onClick={handleSendCampaign}
          >
            <Send className="w-4 h-4 mr-2" />
            Send Campaign
          </Button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Main Form */}
        <div className="lg:col-span-2 space-y-6">
          {/* Campaign Details */}
          <Card className="shadow-soft">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Mail className="w-5 h-5" />
                Campaign Details
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="campaignName">Campaign Name *</Label>
                <Input 
                  id="campaignName"
                  placeholder="Enter campaign name"
                  value={formData.name}
                  onChange={(e) => handleInputChange("name", e.target.value)}
                />
              </div>
              
              <div className="space-y-2">
                <Label htmlFor="subject">Email Subject *</Label>
                <Input 
                  id="subject"
                  placeholder="Enter email subject line"
                  value={formData.subject}
                  onChange={(e) => handleInputChange("subject", e.target.value)}
                />
              </div>
              
              <div className="space-y-2">
                <Label htmlFor="template">Email Template</Label>
                <Select value={formData.template} onValueChange={(value) => handleInputChange("template", value)}>
                  <SelectTrigger>
                    <SelectValue placeholder="Choose a template" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="newsletter">Newsletter Template</SelectItem>
                    <SelectItem value="promotional">Promotional Template</SelectItem>
                    <SelectItem value="welcome">Welcome Template</SelectItem>
                    <SelectItem value="announcement">Announcement Template</SelectItem>
                    <SelectItem value="custom">Custom Template</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </CardContent>
          </Card>

          {/* Email Content */}
          <Card className="shadow-soft">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <FileText className="w-5 h-5" />
                Email Content
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="content">Email Content *</Label>
                <Textarea 
                  id="content"
                  placeholder="Enter your email content here..."
                  rows={10}
                  value={formData.content}
                  onChange={(e) => handleInputChange("content", e.target.value)}
                />
              </div>
            </CardContent>
          </Card>

          {/* Recipients */}
          <Card className="shadow-soft">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Users className="w-5 h-5" />
                Recipients
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="recipients">Contact List</Label>
                <Select value={formData.recipients} onValueChange={(value) => handleInputChange("recipients", value)}>
                  <SelectTrigger>
                    <SelectValue placeholder="Select contact list" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All Subscribers (10,234)</SelectItem>
                    <SelectItem value="newsletter">Newsletter Subscribers (5,432)</SelectItem>
                    <SelectItem value="customers">Customers (2,156)</SelectItem>
                    <SelectItem value="prospects">Prospects (1,876)</SelectItem>
                    <SelectItem value="vip">VIP Members (770)</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Sidebar */}
        <div className="space-y-6">
          {/* Schedule */}
          <Card className="shadow-soft">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Calendar className="w-5 h-5" />
                Schedule
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-2">
                <Label>Send Time</Label>
                <Select value={formData.scheduleType} onValueChange={(value) => handleInputChange("scheduleType", value)}>
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="now">Send Now</SelectItem>
                    <SelectItem value="schedule">Schedule for Later</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              
              {formData.scheduleType === "schedule" && (
                <>
                  <div className="space-y-2">
                    <Label htmlFor="scheduledDate">Date</Label>
                    <Input 
                      id="scheduledDate"
                      type="date"
                      value={formData.scheduledDate}
                      onChange={(e) => handleInputChange("scheduledDate", e.target.value)}
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="scheduledTime">Time</Label>
                    <Input 
                      id="scheduledTime"
                      type="time"
                      value={formData.scheduledTime}
                      onChange={(e) => handleInputChange("scheduledTime", e.target.value)}
                    />
                  </div>
                </>
              )}
            </CardContent>
          </Card>

          {/* Campaign Summary */}
          <Card className="shadow-soft">
            <CardHeader>
              <CardTitle>Campaign Summary</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-3">
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Status:</span>
                  <Badge variant="secondary">Draft</Badge>
                </div>
                <Separator />
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Recipients:</span>
                  <span className="font-medium">
                    {formData.recipients ? formData.recipients === "all" ? "10,234" : "Selected" : "Not selected"}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Send Time:</span>
                  <span className="font-medium">
                    {formData.scheduleType === "now" ? "Immediately" : "Scheduled"}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Template:</span>
                  <span className="font-medium">
                    {formData.template || "Not selected"}
                  </span>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}