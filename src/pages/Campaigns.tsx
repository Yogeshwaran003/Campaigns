import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { 
  Plus, 
  Search, 
  Filter, 
  MoreHorizontal,
  Edit,
  Copy,
  Trash2,
  Play,
  Pause,
  Eye
} from "lucide-react";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { mockCampaigns } from "@/lib/mockData";

export default function Campaigns() {
  const getStatusColor = (status: string) => {
    const colors = {
      sent: "bg-success text-success-foreground",
      scheduled: "bg-warning text-warning-foreground", 
      draft: "bg-muted text-muted-foreground",
      sending: "bg-primary text-primary-foreground",
      paused: "bg-destructive text-destructive-foreground"
    };
    return colors[status as keyof typeof colors] || "bg-muted text-muted-foreground";
  };

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold text-foreground">Campaigns</h1>
          <p className="text-muted-foreground mt-1">
            Create, manage, and track your email campaigns.
          </p>
        </div>
        <Button 
          className="bg-gradient-primary hover:opacity-90 shadow-medium"
          onClick={() => window.location.href = '/campaigns/create'}
        >
          <Plus className="w-4 h-4 mr-2" />
          Create Campaign
        </Button>
      </div>

      {/* Filters & Search */}
      <Card className="shadow-soft">
        <CardContent className="p-6">
          <div className="flex gap-4">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-muted-foreground" />
              <Input 
                placeholder="Search campaigns..." 
                className="pl-10"
              />
            </div>
            <Button variant="outline" className="flex items-center gap-2">
              <Filter className="w-4 h-4" />
              Filter
            </Button>
          </div>
        </CardContent>
      </Card>

      {/* Campaigns List */}
      <div className="space-y-4">
        {mockCampaigns.map((campaign) => (
          <Card key={campaign.id} className="shadow-soft hover:shadow-medium transition-smooth">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div className="flex-1">
                  <div className="flex items-center gap-3 mb-2">
                    <h3 className="text-lg font-semibold text-foreground">{campaign.name}</h3>
                    <Badge className={getStatusColor(campaign.status)}>
                      {campaign.status}
                    </Badge>
                  </div>
                  
                  <p className="text-muted-foreground mb-3">{campaign.subject}</p>
                  
                  <div className="flex items-center gap-6 text-sm text-muted-foreground">
                    <span>{campaign.recipients.toLocaleString()} recipients</span>
                    {campaign.sentAt && (
                      <span>Sent: {formatDate(campaign.sentAt)}</span>
                    )}
                    {campaign.scheduledAt && (
                      <span>Scheduled: {formatDate(campaign.scheduledAt)}</span>
                    )}
                    <span>Template: {campaign.template}</span>
                  </div>
                </div>

                {/* Performance Metrics */}
                {campaign.openRate !== undefined && (
                  <div className="flex items-center gap-6 mr-6">
                    <div className="text-center">
                      <div className="text-lg font-bold text-success">{campaign.openRate}%</div>
                      <div className="text-xs text-muted-foreground">Open Rate</div>
                    </div>
                    <div className="text-center">
                      <div className="text-lg font-bold text-primary">{campaign.clickRate}%</div>
                      <div className="text-xs text-muted-foreground">Click Rate</div>
                    </div>
                  </div>
                )}

                {/* Actions */}
                <DropdownMenu>
                  <DropdownMenuTrigger asChild>
                    <Button variant="ghost" size="icon">
                      <MoreHorizontal className="w-4 h-4" />
                    </Button>
                  </DropdownMenuTrigger>
                  <DropdownMenuContent align="end">
                    <DropdownMenuItem>
                      <Eye className="w-4 h-4 mr-2" />
                      View Details
                    </DropdownMenuItem>
                    <DropdownMenuItem>
                      <Edit className="w-4 h-4 mr-2" />
                      Edit
                    </DropdownMenuItem>
                    <DropdownMenuItem>
                      <Copy className="w-4 h-4 mr-2" />
                      Duplicate
                    </DropdownMenuItem>
                    {campaign.status === "draft" && (
                      <DropdownMenuItem>
                        <Play className="w-4 h-4 mr-2" />
                        Send Now
                      </DropdownMenuItem>
                    )}
                    {campaign.status === "sending" && (
                      <DropdownMenuItem>
                        <Pause className="w-4 h-4 mr-2" />
                        Pause
                      </DropdownMenuItem>
                    )}
                    <DropdownMenuItem className="text-destructive">
                      <Trash2 className="w-4 h-4 mr-2" />
                      Delete
                    </DropdownMenuItem>
                  </DropdownMenuContent>
                </DropdownMenu>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}