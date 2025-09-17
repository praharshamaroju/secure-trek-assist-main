import { Users, AlertTriangle, CheckCircle, TrendingUp } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

const stats = [
  {
    title: "Active Tourists",
    value: "2,847",
    icon: Users,
    trend: "+12.5%",
    trendUp: true,
    color: "text-primary",
    bg: "bg-primary/10"
  },
  {
    title: "Active Alerts",
    value: "23",
    icon: AlertTriangle,
    trend: "-8.2%",
    trendUp: false,
    color: "text-warning",
    bg: "bg-warning/10"
  },
  {
    title: "Resolved Today",
    value: "156",
    icon: CheckCircle,
    trend: "+23.1%",
    trendUp: true,
    color: "text-success",
    bg: "bg-success/10"
  },
  {
    title: "Response Time",
    value: "4.2m",
    icon: TrendingUp,
    trend: "-15.3%",
    trendUp: true,
    color: "text-primary",
    bg: "bg-primary/10"
  }
];

export const StatsCards = () => {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
      {stats.map((stat) => {
        const Icon = stat.icon;
        return (
          <Card key={stat.title} className="bg-gradient-card border-dashboard-border hover:shadow-glow transition-all duration-300">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium text-muted-foreground">
                {stat.title}
              </CardTitle>
              <div className={`w-10 h-10 rounded-xl ${stat.bg} flex items-center justify-center`}>
                <Icon className={`w-5 h-5 ${stat.color}`} />
              </div>
            </CardHeader>
            <CardContent>
              <div className="flex items-center justify-between">
                <div className="text-2xl font-bold text-foreground">
                  {stat.value}
                </div>
                <div className={`text-sm font-medium ${
                  stat.trendUp ? 'text-success' : 'text-danger'
                }`}>
                  {stat.trend}
                </div>
              </div>
            </CardContent>
          </Card>
        );
      })}
    </div>
  );
};