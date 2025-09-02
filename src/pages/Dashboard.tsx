import { StatCard } from "@/components/ui/stat-card";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { 
  Mail, 
  Users, 
  TrendingUp, 
  MousePointer,
  Plus,
  Calendar,
  Eye,
  Send,
  AlertCircle
} from "lucide-react";
import { mockAnalytics, mockCampaigns } from "@/lib/mockData";
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, BarChart, Bar } from "recharts";

export default function Dashboard() {
  const { overview, campaignPerformance } = mockAnalytics;
  const recentCampaigns = mockCampaigns.slice(0, 3);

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

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold text-foreground">Dashboard</h1>
          <p className="text-muted-foreground mt-1">
            Welcome back! Here's what's happening with your campaigns.
          </p>
        </div>
        <Button className="bg-gradient-primary hover:opacity-90 shadow-medium">
          <Plus className="w-4 h-4 mr-2" />
          New Campaign
        </Button>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatCard
          title="Total Campaigns"
          value={overview.totalCampaigns}
          change="+12%"
          changeType="positive"
          icon={Mail}
        />
        <StatCard
          title="Total Contacts"
          value={overview.totalContacts.toLocaleString()}
          change="+8%"
          changeType="positive"
          icon={Users}
        />
        <StatCard
          title="Avg. Open Rate"
          value={`${overview.avgOpenRate}%`}
          change="+2.1%"
          changeType="positive"
          icon={Eye}
        />
        <StatCard
          title="Avg. Click Rate"
          value={`${overview.avgClickRate}%`}
          change="-0.3%"
          changeType="negative"
          icon={MousePointer}
        />
      </div>

      {/* Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card className="shadow-soft">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <TrendingUp className="w-5 h-5" />
              Campaign Performance
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="h-80">
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={campaignPerformance}>
                  <CartesianGrid strokeDasharray="3 3" className="opacity-30" />
                  <XAxis dataKey="name" />
                  <YAxis />
                  <Tooltip />
                  <Line 
                    type="monotone" 
                    dataKey="opened" 
                    stroke="hsl(var(--primary))" 
                    strokeWidth={3}
                    name="Opened"
                  />
                  <Line 
                    type="monotone" 
                    dataKey="clicked" 
                    stroke="hsl(var(--accent))" 
                    strokeWidth={3}
                    name="Clicked"
                  />
                </LineChart>
              </ResponsiveContainer>
            </div>
          </CardContent>
        </Card>

        <Card className="shadow-soft">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <BarChart className="w-5 h-5" />
              Monthly Emails Sent
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="h-80">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={campaignPerformance}>
                  <CartesianGrid strokeDasharray="3 3" className="opacity-30" />
                  <XAxis dataKey="name" />
                  <YAxis />
                  <Tooltip />
                  <Bar 
                    dataKey="sent" 
                    fill="url(#gradient)" 
                    radius={[4, 4, 0, 0]}
                  />
                  <defs>
                    <linearGradient id="gradient" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="0%" stopColor="hsl(var(--primary))" />
                      <stop offset="100%" stopColor="hsl(var(--accent))" />
                    </linearGradient>
                  </defs>
                </BarChart>
              </ResponsiveContainer>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Recent Campaigns */}
      <Card className="shadow-soft">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Send className="w-5 h-5" />
            Recent Campaigns
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {recentCampaigns.map((campaign) => (
              <div key={campaign.id} className="flex items-center justify-between p-4 bg-gradient-secondary rounded-lg border border-border/50">
                <div className="flex-1">
                  <div className="flex items-center gap-3 mb-2">
                    <h3 className="font-semibold text-foreground">{campaign.name}</h3>
                    <Badge className={getStatusColor(campaign.status)}>
                      {campaign.status}
                    </Badge>
                  </div>
                  <p className="text-sm text-muted-foreground mb-1">{campaign.subject}</p>
                  <p className="text-xs text-muted-foreground">
                    {campaign.recipients.toLocaleString()} recipients
                  </p>
                </div>
                <div className="text-right">
                  {campaign.openRate && (
                    <div className="text-sm">
                      <span className="text-muted-foreground">Open: </span>
                      <span className="font-medium text-success">{campaign.openRate}%</span>
                    </div>
                  )}
                  {campaign.clickRate && (
                    <div className="text-sm">
                      <span className="text-muted-foreground">Click: </span>
                      <span className="font-medium text-primary">{campaign.clickRate}%</span>
                    </div>
                  )}
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}