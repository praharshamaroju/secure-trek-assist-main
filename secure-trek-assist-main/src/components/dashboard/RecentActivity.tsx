import { Activity, Shield, AlertTriangle, CheckCircle, Clock, MapPin } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { ScrollArea } from "@/components/ui/scroll-area";

const activities = [
  {
    id: 1,
    type: "id_issued",
    icon: Shield,
    title: "Tourist ID Issued",
    description: "Blockchain ID issued to Maria Santos (Spain)",
    time: "2 minutes ago",
    status: "success",
    location: "Airport Terminal 3"
  },
  {
    id: 2,
    type: "alert_resolved",
    icon: CheckCircle,
    title: "Alert Resolved",
    description: "SOS alert for John Smith resolved by emergency services",
    time: "8 minutes ago", 
    status: "success",
    location: "Times Square, NYC"
  },
  {
    id: 3,
    type: "geofence_violation",
    icon: AlertTriangle,
    title: "Geofence Alert",
    description: "Tourist left designated safe zone",
    time: "15 minutes ago",
    status: "warning",
    location: "Old City, Jerusalem"
  },
  {
    id: 4,
    type: "emergency_contact",
    icon: AlertTriangle,
    title: "Emergency Contact Notified",
    description: "Family notified of medical alert for Emma Johnson",
    time: "23 minutes ago",
    status: "warning", 
    location: "Central Hospital, Bangkok"
  },
  {
    id: 5,
    type: "checkin",
    icon: MapPin,
    title: "Safe Check-in",
    description: "David Lee checked in at hotel safely",
    time: "1 hour ago",
    status: "success",
    location: "Marina Bay Hotel"
  },
  {
    id: 6,
    type: "id_issued",
    icon: Shield,
    title: "Tourist ID Issued",
    description: "Blockchain ID issued to Lisa Chen (Canada)",
    time: "1 hour ago",
    status: "success", 
    location: "Border Control"
  }
];

const getActivityStyle = (status: string) => {
  switch (status) {
    case "success":
      return {
        bg: "bg-success/10",
        border: "border-success/20",
        text: "text-success"
      };
    case "warning":
      return {
        bg: "bg-warning/10", 
        border: "border-warning/20",
        text: "text-warning"
      };
    case "danger":
      return {
        bg: "bg-danger/10",
        border: "border-danger/20", 
        text: "text-danger"
      };
    default:
      return {
        bg: "bg-muted/10",
        border: "border-muted/20",
        text: "text-muted-foreground"
      };
  }
};

export const RecentActivity = () => {
  return (
    <Card className="bg-gradient-card border-dashboard-border">
      <CardHeader>
        <CardTitle className="flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <Activity className="w-5 h-5 text-primary" />
            <span>Recent Activity</span>
          </div>
          <Badge className="bg-primary/20 text-primary">
            Live Feed
          </Badge>
        </CardTitle>
      </CardHeader>
      <CardContent>
        <ScrollArea className="h-80">
          <div className="space-y-4">
            {activities.map((activity) => {
              const Icon = activity.icon;
              const style = getActivityStyle(activity.status);
              
              return (
                <div 
                  key={activity.id}
                  className={`flex items-start space-x-4 p-3 rounded-lg border ${style.bg} ${style.border} hover:bg-opacity-80 transition-colors`}
                >
                  <div className={`p-2 rounded-lg ${style.bg} ${style.border}`}>
                    <Icon className={`w-4 h-4 ${style.text}`} />
                  </div>
                  
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center justify-between mb-1">
                      <h4 className="text-sm font-medium text-foreground">
                        {activity.title}
                      </h4>
                      <div className="flex items-center text-xs text-muted-foreground">
                        <Clock className="w-3 h-3 mr-1" />
                        {activity.time}
                      </div>
                    </div>
                    
                    <p className="text-sm text-muted-foreground mb-2">
                      {activity.description}
                    </p>
                    
                    <div className="flex items-center text-xs text-muted-foreground">
                      <MapPin className="w-3 h-3 mr-1" />
                      {activity.location}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </ScrollArea>
      </CardContent>
    </Card>
  );
};