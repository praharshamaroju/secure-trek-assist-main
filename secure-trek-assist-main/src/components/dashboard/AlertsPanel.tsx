import { AlertTriangle, Clock, MapPin, Phone } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { ScrollArea } from "@/components/ui/scroll-area";

interface AlertsPanelProps {
  expanded?: boolean;
}

const alerts = [
  {
    id: "ALT-001",
    type: "SOS",
    severity: "critical",
    tourist: "Sarah Johnson",
    location: "Marina Bay, Singapore",
    time: "2 min ago",
    description: "Emergency SOS button activated"
  },
  {
    id: "ALT-002", 
    type: "Geofence",
    severity: "warning",
    tourist: "Michael Chen",
    location: "Temple District, Bangkok",
    time: "15 min ago",
    description: "Left designated safe zone"
  },
  {
    id: "ALT-003",
    type: "Inactivity", 
    severity: "danger",
    tourist: "Emma Rodriguez",
    location: "Old Town, Prague",
    time: "23 min ago",
    description: "No movement detected for 4 hours"
  },
  {
    id: "ALT-004",
    type: "Medical",
    severity: "warning", 
    tourist: "David Kim",
    location: "Central Park, NY",
    time: "1 hr ago",
    description: "Medical condition alert from wearable"
  }
];

const getSeverityColor = (severity: string) => {
  switch (severity) {
    case "critical":
      return "bg-critical text-critical-foreground";
    case "danger":
      return "bg-danger text-danger-foreground";
    case "warning":
      return "bg-warning text-warning-foreground";
    default:
      return "bg-muted text-muted-foreground";
  }
};

export const AlertsPanel = ({ expanded = false }: AlertsPanelProps) => {
  return (
    <Card className={`bg-gradient-card border-dashboard-border ${expanded ? 'col-span-full' : ''}`}>
      <CardHeader>
        <CardTitle className="flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <AlertTriangle className="w-5 h-5 text-warning" />
            <span>Active Alerts</span>
          </div>
          <Badge className="bg-danger text-danger-foreground">
            {alerts.filter(a => a.severity === 'critical' || a.severity === 'danger').length} Urgent
          </Badge>
        </CardTitle>
      </CardHeader>
      <CardContent>
        <ScrollArea className={expanded ? "h-96" : "h-80"}>
          <div className="space-y-4">
            {alerts.map((alert) => (
              <div 
                key={alert.id}
                className="p-4 bg-accent/30 rounded-lg border border-dashboard-border hover:bg-accent/50 transition-colors"
              >
                <div className="flex items-start justify-between mb-2">
                  <div className="flex items-center space-x-2">
                    <Badge className={getSeverityColor(alert.severity)}>
                      {alert.type}
                    </Badge>
                    <span className="font-medium text-foreground">{alert.tourist}</span>
                  </div>
                  <div className="flex items-center text-sm text-muted-foreground">
                    <Clock className="w-3 h-3 mr-1" />
                    {alert.time}
                  </div>
                </div>
                
                <p className="text-sm text-muted-foreground mb-2">{alert.description}</p>
                
                <div className="flex items-center justify-between">
                  <div className="flex items-center text-sm text-muted-foreground">
                    <MapPin className="w-3 h-3 mr-1" />
                    {alert.location}
                  </div>
                  <div className="flex space-x-2">
                    <Button size="sm" variant="outline" className="h-7 px-2">
                      <Phone className="w-3 h-3 mr-1" />
                      Call
                    </Button>
                    <Button size="sm" className="h-7 px-2 bg-gradient-primary">
                      Respond
                    </Button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </ScrollArea>
      </CardContent>
    </Card>
  );
};