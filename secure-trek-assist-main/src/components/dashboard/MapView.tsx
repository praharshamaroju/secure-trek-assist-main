import { MapPin, Users, AlertTriangle, Zap } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";

interface MapViewProps {
  expanded?: boolean;
}

// Mock data for map visualization
const touristLocations = [
  { id: 1, name: "Sarah J.", lat: 1.3521, lng: 103.8198, status: "critical", lastSeen: "2m ago" },
  { id: 2, name: "Michael C.", lat: 13.7563, lng: 100.5018, status: "warning", lastSeen: "15m ago" },
  { id: 3, name: "Emma R.", lat: 50.0755, lng: 14.4378, status: "danger", lastSeen: "23m ago" },
  { id: 4, name: "David K.", lat: 40.7829, lng: -73.9654, status: "safe", lastSeen: "5m ago" },
  { id: 5, name: "Lisa W.", lat: 48.8566, lng: 2.3522, status: "safe", lastSeen: "1m ago" },
];

const getStatusColor = (status: string) => {
  switch (status) {
    case "critical":
      return "bg-critical";
    case "danger":
      return "bg-danger";
    case "warning":
      return "bg-warning";
    case "safe":
      return "bg-success";
    default:
      return "bg-muted";
  }
};

export const MapView = ({ expanded = false }: MapViewProps) => {
  return (
    <Card className={`bg-gradient-card border-dashboard-border ${expanded ? 'col-span-full' : ''}`}>
      <CardHeader>
        <CardTitle className="flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <MapPin className="w-5 h-5 text-primary" />
            <span>Live Tourist Map</span>
          </div>
          <div className="flex items-center space-x-2">
            <Badge className="bg-success/20 text-success">
              <Users className="w-3 h-3 mr-1" />
              2,847 Active
            </Badge>
            <Button size="sm" variant="outline" className="h-7">
              <Zap className="w-3 h-3 mr-1" />
              Refresh
            </Button>
          </div>
        </CardTitle>
      </CardHeader>
      <CardContent>
        {/* Mock Map Container */}
        <div className={`relative bg-accent/20 rounded-lg border-2 border-dashed border-dashboard-border ${expanded ? 'h-96' : 'h-80'} flex items-center justify-center overflow-hidden`}>
          {/* Map Background Pattern */}
          <div className="absolute inset-0 opacity-10">
            <div className="w-full h-full bg-gradient-to-br from-primary/20 to-accent/20"></div>
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_25%_25%,_var(--tw-gradient-from)_0%,_transparent_50%)] from-primary/30"></div>
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_75%_75%,_var(--tw-gradient-from)_0%,_transparent_50%)] from-accent/30"></div>
          </div>
          
          {/* Tourist Location Markers */}
          {touristLocations.map((tourist, index) => (
            <div
              key={tourist.id}
              className="absolute animate-pulse"
              style={{
                left: `${20 + (index * 15)}%`,
                top: `${30 + (index * 10)}%`,
              }}
            >
              <div className="relative group cursor-pointer">
                <div className={`w-4 h-4 rounded-full ${getStatusColor(tourist.status)} ring-2 ring-white shadow-lg`}></div>
                <div className="absolute -top-8 left-1/2 transform -translate-x-1/2 bg-card border border-dashboard-border rounded px-2 py-1 text-xs opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap">
                  <div className="text-foreground font-medium">{tourist.name}</div>
                  <div className="text-muted-foreground">{tourist.lastSeen}</div>
                </div>
              </div>
            </div>
          ))}
          
          {/* Center Content */}
          <div className="text-center z-10">
            <MapPin className="w-12 h-12 text-muted-foreground mx-auto mb-2 opacity-50" />
            <p className="text-muted-foreground">Interactive map loading...</p>
            <p className="text-sm text-muted-foreground mt-1">Real-time tourist locations & alerts</p>
          </div>
          
          {/* Alert Indicators */}
          <div className="absolute top-4 right-4 space-y-2">
            <div className="flex items-center space-x-2 bg-critical/20 border border-critical/30 rounded-lg px-3 py-1 backdrop-blur-sm">
              <AlertTriangle className="w-4 h-4 text-critical" />
              <span className="text-sm text-critical font-medium">1 Critical</span>
            </div>
            <div className="flex items-center space-x-2 bg-warning/20 border border-warning/30 rounded-lg px-3 py-1 backdrop-blur-sm">
              <AlertTriangle className="w-4 h-4 text-warning" />
              <span className="text-sm text-warning font-medium">2 Warnings</span>
            </div>
          </div>
        </div>
        
        {/* Map Controls */}
        <div className="mt-4 flex items-center justify-between">
          <div className="flex items-center space-x-4 text-xs text-muted-foreground">
            <div className="flex items-center space-x-1">
              <div className="w-2 h-2 bg-critical rounded-full"></div>
              <span>Critical</span>
            </div>
            <div className="flex items-center space-x-1">
              <div className="w-2 h-2 bg-danger rounded-full"></div>
              <span>Danger</span>
            </div>
            <div className="flex items-center space-x-1">
              <div className="w-2 h-2 bg-warning rounded-full"></div>
              <span>Warning</span>
            </div>
            <div className="flex items-center space-x-1">
              <div className="w-2 h-2 bg-success rounded-full"></div>
              <span>Safe</span>
            </div>
          </div>
          <Button size="sm" variant="outline" className="h-7">
            View Full Map
          </Button>
        </div>
      </CardContent>
    </Card>
  );
};