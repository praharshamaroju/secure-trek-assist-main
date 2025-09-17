import { useState } from "react";
import { DashboardSidebar } from "@/components/dashboard/DashboardSidebar";
import { DashboardHeader } from "@/components/dashboard/DashboardHeader";
import { StatsCards } from "@/components/dashboard/StatsCards";
import { AlertsPanel } from "@/components/dashboard/AlertsPanel";
import { MapView } from "@/components/dashboard/MapView";
import { TouristList } from "@/components/dashboard/TouristList";
import { RecentActivity } from "@/components/dashboard/RecentActivity";

const Dashboard = () => {
  const [selectedView, setSelectedView] = useState("overview");

  const renderMainContent = () => {
    switch (selectedView) {
      case "overview":
        return (
          <div className="space-y-6">
            <StatsCards />
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <MapView />
              <AlertsPanel />
            </div>
            <RecentActivity />
          </div>
        );
      case "tourists":
        return <TouristList />;
      case "alerts":
        return <AlertsPanel expanded />;
      case "map":
        return <MapView expanded />;
      default:
        return (
          <div className="space-y-6">
            <StatsCards />
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <MapView />
              <AlertsPanel />
            </div>
            <RecentActivity />
          </div>
        );
    }
  };

  return (
    <div className="flex min-h-screen bg-dashboard-bg">
      <DashboardSidebar 
        selectedView={selectedView} 
        onViewChange={setSelectedView} 
      />
      
      <div className="flex-1 flex flex-col">
        <DashboardHeader />
        
        <main className="flex-1 p-6 overflow-auto">
          {renderMainContent()}
        </main>
      </div>
    </div>
  );
};

export default Dashboard;