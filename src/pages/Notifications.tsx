    import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { 
  Bell, 
  Mail, 
  TrendingUp, 
  AlertTriangle, 
  CheckCircle, 
  Clock,
  Trash2,
  CheckCheck
} from "lucide-react";

const notifications = [
  {
    id: 1,
    type: "success",
    title: "Campaign 'Black Friday Sale' completed successfully",
    message: "Your campaign reached 15,234 subscribers with a 24.5% open rate.",
    time: "2 hours ago",
    isRead: false,
    icon: CheckCircle,
    color: "text-success"
  },
  {
    id: 2,
    type: "warning",
    title: "High bounce rate detected",
    message: "Campaign 'Product Update' has a bounce rate of 8.2%, which is above the recommended threshold.",
    time: "4 hours ago",
    isRead: false,
    icon: AlertTriangle,
    color: "text-warning"
  },
  {
    id: 3,
    type: "info",
    title: "Weekly performance report ready",
    message: "Your weekly analytics report is now available for download.",
    time: "1 day ago",
    isRead: true,
    icon: TrendingUp,
    color: "text-primary"
  },
  {
    id: 4,
    type: "info",
    title: "New subscriber milestone reached",
    message: "Congratulations! You've reached 10,000 subscribers.",
    time: "2 days ago",
    isRead: true,
    icon: Mail,
    color: "text-primary"
  },
  {
    id: 5,
    type: "warning",
    title: "API rate limit warning",
    message: "You're approaching your monthly API rate limit. Consider upgrading your plan.",
    time: "3 days ago",
    isRead: true,
    icon: AlertTriangle,
    color: "text-warning"
  }
];

export default function Notifications() {
  const unreadCount = notifications.filter(n => !n.isRead).length;

  return (
    <div className="space-y-6 max-w-4xl">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-foreground">Notifications</h1>
          <p className="text-muted-foreground mt-1">
            Stay updated with your campaign performance and account activities.
          </p>
        </div>
        <div className="flex items-center gap-2">
          <Badge variant="outline" className="flex items-center gap-1">
            <Bell className="w-3 h-3" />
            {unreadCount} unread
          </Badge>
          <Button variant="outline" size="sm">
            <CheckCheck className="w-4 h-4 mr-2" />
            Mark all read
          </Button>
        </div>
      </div>

      {/* Notification Settings */}
      <Card className="shadow-soft">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Bell className="w-5 h-5" />
            Notification Preferences
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="flex items-center justify-between">
            <div>
              <p className="font-medium">Push Notifications</p>
              <p className="text-sm text-muted-foreground">
                Receive real-time notifications in your browser
              </p>
            </div>
            <Button variant="outline" size="sm">
              Configure
            </Button>
          </div>
        </CardContent>
      </Card>

      {/* Notifications List */}
      <Card className="shadow-soft">
        <CardHeader>
          <CardTitle>Recent Notifications</CardTitle>
        </CardHeader>
        <CardContent className="p-0">
          <div className="divide-y divide-border">
            {notifications.map((notification, index) => {
              const IconComponent = notification.icon;
              return (
                <div
                  key={notification.id}
                  className={`p-4 hover:bg-muted/50 transition-colors ${
                    !notification.isRead ? "bg-primary/5 border-l-4 border-l-primary" : ""
                  }`}
                >
                  <div className="flex items-start gap-3">
                    <div className={`mt-1 ${notification.color}`}>
                      <IconComponent className="w-5 h-5" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-start justify-between gap-2">
                        <div className="flex-1">
                          <h3 className={`font-medium text-sm ${
                            !notification.isRead ? "text-foreground" : "text-muted-foreground"
                          }`}>
                            {notification.title}
                          </h3>
                          <p className="text-sm text-muted-foreground mt-1">
                            {notification.message}
                          </p>
                          <div className="flex items-center gap-2 mt-2">
                            <div className="flex items-center gap-1 text-xs text-muted-foreground">
                              <Clock className="w-3 h-3" />
                              {notification.time}
                            </div>
                            {!notification.isRead && (
                              <Badge variant="secondary" className="text-xs">
                                New
                              </Badge>
                            )}
                          </div>
                        </div>
                        <div className="flex items-center gap-1">
                          <Button 
                            variant="ghost" 
                            size="sm" 
                            className="h-8 w-8 p-0 text-muted-foreground hover:text-foreground"
                          >
                            <CheckCheck className="w-4 h-4" />
                          </Button>
                          <Button 
                            variant="ghost" 
                            size="sm" 
                            className="h-8 w-8 p-0 text-muted-foreground hover:text-destructive"
                          >
                            <Trash2 className="w-4 h-4" />
                          </Button>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
          <div className="p-4 text-center border-t">
            <Button variant="outline" size="sm">
              Load more notifications
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}