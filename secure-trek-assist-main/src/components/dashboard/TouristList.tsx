import { useState } from "react";
import { Search, Filter, MoreVertical, MapPin, Phone, Shield, Clock } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";

const tourists = [
  {
    id: "T001",
    name: "Sarah Johnson",
    email: "sarah.j@email.com",
    country: "USA",
    status: "critical",
    location: "Marina Bay, Singapore",
    lastSeen: "2 min ago",
    blockchainId: "0x1a2b...3c4d",
    checkIn: "2024-01-15",
    checkOut: "2024-01-20",
    emergencyContact: "+1-555-0123"
  },
  {
    id: "T002",
    name: "Michael Chen",
    email: "m.chen@email.com",
    country: "Canada",
    status: "warning",
    location: "Temple District, Bangkok",
    lastSeen: "15 min ago",
    blockchainId: "0x2b3c...4d5e",
    checkIn: "2024-01-14",
    checkOut: "2024-01-21",
    emergencyContact: "+1-604-555-0124"
  },
  {
    id: "T003",
    name: "Emma Rodriguez",
    email: "emma.r@email.com",
    country: "Spain",
    status: "danger",
    location: "Old Town, Prague",
    lastSeen: "23 min ago",
    blockchainId: "0x3c4d...5e6f",
    checkIn: "2024-01-16",
    checkOut: "2024-01-22",
    emergencyContact: "+34-600-123-456"
  },
  {
    id: "T004",
    name: "David Kim",
    email: "david.k@email.com",
    country: "South Korea",
    status: "safe",
    location: "Central Park, NY",
    lastSeen: "5 min ago",
    blockchainId: "0x4d5e...6f7g",
    checkIn: "2024-01-13",
    checkOut: "2024-01-19",
    emergencyContact: "+82-10-1234-5678"
  },
  {
    id: "T005",
    name: "Lisa Wang",
    email: "lisa.w@email.com",
    country: "Australia",
    status: "safe",
    location: "Eiffel Tower, Paris",
    lastSeen: "1 min ago",
    blockchainId: "0x5e6f...7g8h",
    checkIn: "2024-01-17",
    checkOut: "2024-01-24",
    emergencyContact: "+61-400-123-456"
  }
];

const getStatusBadge = (status: string) => {
  const styles = {
    critical: "bg-critical text-critical-foreground",
    danger: "bg-danger text-danger-foreground", 
    warning: "bg-warning text-warning-foreground",
    safe: "bg-success text-success-foreground"
  };
  return styles[status as keyof typeof styles] || "bg-muted text-muted-foreground";
};

export const TouristList = () => {
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedStatus, setSelectedStatus] = useState("all");
  const [selectedTourist, setSelectedTourist] = useState<any | null>(null);

  const filteredTourists = tourists.filter(tourist => {
    const matchesSearch = tourist.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         tourist.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         tourist.location.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesStatus = selectedStatus === "all" || tourist.status === selectedStatus;
    return matchesSearch && matchesStatus;
  });

  return (
    <div className="space-y-6">
      <Card className="bg-gradient-card border-dashboard-border">
        <CardHeader>
          <CardTitle className="flex items-center justify-between">
            <div className="flex items-center space-x-2">
              <Shield className="w-5 h-5 text-primary" />
              <span>Tourist Registry</span>
            </div>
            <Badge className="bg-primary/20 text-primary">
              {filteredTourists.length} of {tourists.length}
            </Badge>
          </CardTitle>
        </CardHeader>
        <CardContent>
          {/* Search and Filter */}
          <div className="flex items-center space-x-4 mb-6">
            <div className="flex-1 relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-muted-foreground" />
              <Input
                placeholder="Search tourists..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10 bg-accent border-dashboard-border"
              />
            </div>
            <Button variant="outline" size="sm">
              <Filter className="w-4 h-4 mr-2" />
              Filter
            </Button>
          </div>

          {/* Tourist List */}
          <div className="space-y-4">
            {filteredTourists.map((tourist) => (
              <div 
                key={tourist.id}
                className="p-4 bg-accent/30 rounded-lg border border-dashboard-border hover:bg-accent/50 transition-colors"
              >
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-4">
                    <Avatar className="h-12 w-12">
                      <AvatarFallback className="bg-primary/20 text-primary font-semibold">
                        {tourist.name.split(' ').map(n => n[0]).join('')}
                      </AvatarFallback>
                    </Avatar>
                    
                    <div className="space-y-1">
                      <div className="flex items-center space-x-2">
                        <h3 className="font-semibold text-foreground">{tourist.name}</h3>
                        <Badge className={getStatusBadge(tourist.status)}>
                          {tourist.status}
                        </Badge>
                      </div>
                      <p className="text-sm text-muted-foreground">{tourist.email}</p>
                      <div className="flex items-center space-x-4 text-sm text-muted-foreground">
                        <div className="flex items-center space-x-1">
                          <MapPin className="w-3 h-3" />
                          <span>{tourist.location}</span>
                        </div>
                        <div className="flex items-center space-x-1">
                          <Clock className="w-3 h-3" />
                          <span>{tourist.lastSeen}</span>
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="flex items-center space-x-2">
                    <a
                      href={`tel:${tourist.emergencyContact}`}
                      className="
                        flex items-center justify-center
                        px-3 sm:px-4 py-1.5
                        text-xs sm:text-sm lg:text-base
                        font-medium
                        rounded-md
                        border border-dashboard-border
                        text-foreground
                        hover:bg-accent
                        transition
                        h-8
                        w-full sm:w-auto
                      "
                    >
                      <Phone className="w-3 h-3 sm:mr-1" />
                      <span className="hidden sm:inline">Call</span>
                    </a>

                    <Button
                      size="sm"
                      className="h-8 bg-gradient-primary w-full sm:w-auto"
                      onClick={() => setSelectedTourist(tourist)}
                    >
                      Track
                    </Button>

                    <DropdownMenu>
                      <DropdownMenuTrigger asChild>
                        <Button variant="ghost" size="sm" className="h-8 w-8 p-0">
                          <MoreVertical className="w-4 h-4" />
                        </Button>
                      </DropdownMenuTrigger>
                      <DropdownMenuContent align="end">
                        <DropdownMenuItem>View Details</DropdownMenuItem>
                        <DropdownMenuItem>Contact Emergency</DropdownMenuItem>
                        <DropdownMenuItem>View Blockchain ID</DropdownMenuItem>
                        <DropdownMenuItem className="text-danger">Flag Alert</DropdownMenuItem>
                      </DropdownMenuContent>
                    </DropdownMenu>
                  </div>
                </div>

                {/* Additional Info */}
                <div className="mt-3 pt-3 border-t border-dashboard-border">
                  <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-xs text-muted-foreground">
                    <div>
                      <span className="font-medium">Country:</span> {tourist.country}
                    </div>
                    <div>
                      <span className="font-medium">Check-in:</span> {tourist.checkIn}
                    </div>
                    <div>
                      <span className="font-medium">Check-out:</span> {tourist.checkOut}
                    </div>
                    <div>
                      <span className="font-medium">Blockchain ID:</span> {tourist.blockchainId}
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Modal for Tracking */}
      <Dialog open={!!selectedTourist} onOpenChange={() => setSelectedTourist(null)}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Tracking Tourist</DialogTitle>
          </DialogHeader>
          {selectedTourist && (
            <div className="space-y-2 text-sm">
              <p><strong>Name:</strong> {selectedTourist.name}</p>
              <p><strong>Email:</strong> {selectedTourist.email}</p>
              <p><strong>Location:</strong> {selectedTourist.location}</p>
              <p><strong>Last Seen:</strong> {selectedTourist.lastSeen}</p>
              <p><strong>Status:</strong> {selectedTourist.status}</p>
              <p><strong>Emergency Contact:</strong> {selectedTourist.emergencyContact}</p>
              <p><strong>Blockchain ID:</strong> {selectedTourist.blockchainId}</p>
              <p><strong>Check-in:</strong> {selectedTourist.checkIn}</p>
              <p><strong>Check-out:</strong> {selectedTourist.checkOut}</p>
            </div>
          )}
        </DialogContent>
      </Dialog>
    </div>
  );
};
