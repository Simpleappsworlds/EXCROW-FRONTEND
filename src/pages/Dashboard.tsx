import { ArrowUpRight, ArrowDownRight, ShieldCheck, Plus, CheckCircle, Wallet as WalletIcon, TrendingUp, Clock, Package } from "lucide-react";
import { Link } from "react-router-dom";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { formatCurrency, cn } from "@/lib/utils";

const stats = [
  { title: "Cash Balance", amount: 5250.00, icon: WalletIcon, color: "text-green-500" },
  { title: "Outbound Escrow", amount: 1200.00, icon: ArrowUpRight, color: "text-orange-500" },
  { title: "Inbound Escrow", amount: 3400.00, icon: ArrowDownRight, color: "text-cyan" },
];

const quickActions = [
  { title: "New Escrow", description: "Start a new secure transaction", icon: Plus, path: "/new-escrow", color: "bg-cyan" },
  { title: "My Escrows", description: "Track your active deals", icon: ShieldCheck, path: "/escrow", color: "bg-deep-blue" },
  { title: "Confirm Receipt", description: "Complete transactions safely", icon: CheckCircle, path: "/confirm", color: "bg-cyan" },
  { title: "My Wallet", description: "Manage your funds", icon: WalletIcon, path: "/wallet", color: "bg-deep-blue" },
];

const activityFeed = [
  { id: "ESC-001", type: "Buying", service: "Web Development", amount: 1200.00, status: "Pending", date: "2024-01-15", statusColor: "bg-yellow text-yellow-foreground" },
  { id: "ESC-002", type: "Selling", service: "Graphic Design", amount: 3400.00, status: "Active", date: "2024-01-14", statusColor: "bg-cyan text-cyan-foreground" },
  { id: "ESC-003", type: "Buying", service: "Digital Marketing", amount: 850.00, status: "Completed", date: "2024-01-12", statusColor: "bg-green-500 text-white" },
  { id: "ESC-004", type: "Selling", service: "SEO Services", amount: 1500.00, status: "Active", date: "2024-01-10", statusColor: "bg-cyan text-cyan-foreground" },
];

const featuredServices = [
  { id: "1", name: "Mobile App Development", price: 8000.00, provider: "John Doe", category: "Technology" },
  { id: "2", name: "UI/UX Design", price: 3500.00, provider: "Sarah Smith", category: "Design" },
  { id: "3", name: "Business Consulting", price: 4000.00, provider: "Emma Wilson", category: "Consulting" },
];

const quickStats = [
  { title: "Total Escrows", value: "47", icon: ShieldCheck, color: "text-cyan" },
  { title: "Completed This Month", value: "12", icon: CheckCircle, color: "text-green-500" },
  { title: "Active Escrows", value: "5", icon: Clock, color: "text-yellow" },
  { title: "Services Listed", value: "3", icon: Package, color: "text-deep-blue" },
];

export default function Dashboard() {
  return (
    <div className="space-y-6">
      {/* Welcome Banner */}
      <div className="bg-gradient-to-r from-deep-blue to-cyan/30 rounded-lg p-6 text-deep-blue-foreground">
        <h1 className="text-3xl font-bold mb-2">Welcome back, User!</h1>
        <p className="text-deep-blue-foreground/90">
          Your secure escrow platform for worry-free transactions
        </p>
      </div>

      {/* Quick Stats Cards */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {quickStats.map((stat) => {
          const Icon = stat.icon;
          return (
            <Card key={stat.title} className="hover:shadow-md transition-shadow">
              <CardContent className="pt-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-muted-foreground mb-1">{stat.title}</p>
                    <p className="text-2xl font-bold">{stat.value}</p>
                  </div>
                  <Icon className={`h-8 w-8 ${stat.color}`} />
                </div>
              </CardContent>
            </Card>
          );
        })}
      </div>

      {/* Account Overview - Single Card */}
      <Card>
        <CardHeader>
          <CardTitle>Account Overview</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {stats.map((stat, index) => {
              const Icon = stat.icon;
              return (
                <div 
                  key={stat.title} 
                  className={cn(
                    "flex items-center gap-4",
                    index < stats.length - 1 && "md:border-r md:border-border md:pr-6"
                  )}
                >
                  <Icon className={`h-8 w-8 ${stat.color}`} />
                  <div>
                    <p className="text-sm text-muted-foreground">{stat.title}</p>
                    <p className="text-2xl font-bold">{formatCurrency(stat.amount)}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </CardContent>
      </Card>

      {/* Quick Actions Grid */}
      <div>
        <h2 className="text-xl font-semibold mb-4">Quick Actions</h2>
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          {quickActions.map((action) => {
            const Icon = action.icon;
            return (
              <Link key={action.title} to={action.path}>
                <Card className="hover:shadow-lg transition-shadow cursor-pointer h-full">
                  <CardContent className="pt-6">
                    <div className={`w-12 h-12 ${action.color} rounded-lg flex items-center justify-center mb-4`}>
                      <Icon className="h-6 w-6 text-white" />
                    </div>
                    <h3 className="font-semibold mb-1">{action.title}</h3>
                    <p className="text-sm text-muted-foreground">{action.description}</p>
                  </CardContent>
                </Card>
              </Link>
            );
          })}
        </div>
      </div>

      {/* Activity Feed */}
      <Card>
        <CardHeader className="flex flex-row items-center justify-between">
          <CardTitle>Recent Activity</CardTitle>
          <Link to="/escrow">
            <Button variant="ghost" size="sm">View All</Button>
          </Link>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {activityFeed.map((activity) => (
              <div key={activity.id} className="flex items-center justify-between py-3 border-b last:border-0">
                <div className="flex items-center gap-4">
                  <div className={`w-2 h-2 rounded-full ${activity.statusColor}`} />
                  <div>
                    <p className="font-semibold">{activity.id}</p>
                    <p className="text-sm text-muted-foreground">{activity.service}</p>
                  </div>
                </div>
                <div className="text-right">
                  <p className="font-semibold">{formatCurrency(activity.amount)}</p>
                  <Badge variant="outline" className="text-xs mt-1">
                    {activity.status}
                  </Badge>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Featured Services */}
      <Card>
        <CardHeader className="flex flex-row items-center justify-between">
          <div>
            <CardTitle>Services You Might Need</CardTitle>
            <p className="text-sm text-muted-foreground mt-1">Protected by EXSURE escrow</p>
          </div>
          <Link to="/services">
            <Button variant="ghost" size="sm" className="text-cyan hover:text-cyan">
              Browse All
              <TrendingUp className="ml-2 h-4 w-4" />
            </Button>
          </Link>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {featuredServices.map((service) => (
              <Card key={service.id} className="hover:shadow-md transition-shadow">
                <CardContent className="pt-6">
                  <Badge variant="outline" className="mb-3 text-xs">{service.category}</Badge>
                  <h4 className="font-semibold mb-2">{service.name}</h4>
                  <p className="text-sm text-muted-foreground mb-3">by {service.provider}</p>
                  <div className="flex items-center justify-between">
                    <p className="text-lg font-bold text-cyan">{formatCurrency(service.price)}</p>
                    <Link to="/services">
                      <Button size="sm" variant="outline">View</Button>
                    </Link>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
