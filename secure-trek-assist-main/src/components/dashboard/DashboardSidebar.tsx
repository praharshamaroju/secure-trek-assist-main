import { Shield, Users, AlertTriangle, Map, Activity, Settings, LogOut } from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

interface DashboardSidebarProps {
  selectedView: string;
  onViewChange: (view: string) => void;
}

const navigation = [
  { id: "overview", name: "Overview", icon: Activity },
  { id: "tourists", name: "Tourists", icon: Users },
  { id: "alerts", name: "Alerts", icon: AlertTriangle },
  { id: "map", name: "Live Map", icon: Map },
];

export const DashboardSidebar = ({ selectedView, onViewChange }: DashboardSidebarProps) => {
  return (
    <div className="w-64 bg-card border-r border-dashboard-border flex flex-col">
      {/* Logo */}
      <div className="p-6 border-b border-dashboard-border">
        <div className="flex items-center space-x-3">
          <div className="w-10 h-10 bg-gradient-primary rounded-xl flex items-center justify-center">
            <Shield className="w-6 h-6 text-white" />
          </div>
          <div>
            <h1 className="text-xl font-bold text-foreground">STSR</h1>
            <p className="text-sm text-muted-foreground">Safety Response</p>
          </div>
        </div>
      </div>

      {/* Navigation */}
      <nav className="flex-1 p-4 space-y-2">
        {navigation.map((item) => {
          const Icon = item.icon;
          return (
            <Button
              key={item.id}
              variant={selectedView === item.id ? "default" : "ghost"}
              className={cn(
                "w-full justify-start h-12 text-left font-medium transition-all",
                selectedView === item.id
                  ? "bg-gradient-primary text-white shadow-glow"
                  : "text-muted-foreground hover:text-foreground hover:bg-accent"
              )}
              onClick={() => onViewChange(item.id)}
            >
              <Icon className="w-5 h-5 mr-3" />
              {item.name}
            </Button>
          );
        })}
      </nav>

      {/* Bottom Actions */}
      <div className="p-4 space-y-2 border-t border-dashboard-border">
        <Button variant="ghost" className="w-full justify-start h-12 text-muted-foreground hover:text-foreground">
          <Settings className="w-5 h-5 mr-3" />
          Settings
        </Button>
        <Button variant="ghost" className="w-full justify-start h-12 text-muted-foreground hover:text-foreground">
          <LogOut className="w-5 h-5 mr-3" />
          Logout
        </Button>
      </div>
    </div>
  );
};