import { ArrowUpRight, ArrowDownLeft, Wallet as WalletIcon } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { formatCurrency } from "@/lib/utils";

const balances = [
  { title: "Available Balance", amount: 5250.00, icon: WalletIcon },
  { title: "Pending Deposits", amount: 1200.00, icon: ArrowDownLeft },
  { title: "Pending Withdrawals", amount: 0, icon: ArrowUpRight },
];

const recentActivity = [
  { id: "TXN-001", type: "Deposit", amount: 2000.00, date: "2024-01-15 14:30", status: "Completed" },
  { id: "TXN-002", type: "Escrow Payment", amount: -1200.00, date: "2024-01-15 10:15", status: "Completed" },
  { id: "TXN-003", type: "Received", amount: 3400.00, date: "2024-01-14 16:45", status: "Completed" },
  { id: "TXN-004", type: "Withdrawal", amount: -500.00, date: "2024-01-13 09:20", status: "Processing" },
];

export default function Wallet() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold mb-2">My Wallet</h1>
        <p className="text-muted-foreground">Manage your funds and transactions</p>
      </div>

      {/* Balance Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {balances.map((balance) => {
          const Icon = balance.icon;
          return (
            <Card key={balance.title}>
              <CardHeader className="flex flex-row items-center justify-between pb-2">
                <CardTitle className="text-sm font-medium text-muted-foreground">
                  {balance.title}
                </CardTitle>
                <Icon className="h-5 w-5 text-cyan" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">{formatCurrency(balance.amount)}</div>
              </CardContent>
            </Card>
          );
        })}
      </div>

      {/* Action Buttons */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <Button size="lg" className="w-full">
          <ArrowDownLeft className="mr-2 h-5 w-5" />
          Top Up Wallet
        </Button>
        <Button size="lg" variant="secondary" className="w-full">
          <ArrowUpRight className="mr-2 h-5 w-5" />
          Withdraw Funds
        </Button>
      </div>

      {/* Recent Activity */}
      <Card>
        <CardHeader>
          <CardTitle>Recent Activity</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {recentActivity.map((activity) => (
              <div key={activity.id} className="flex items-center justify-between p-4 border rounded-lg">
                <div className="flex-1">
                  <div className="flex items-center gap-2 mb-1">
                    <span className="font-semibold">{activity.type}</span>
                    <Badge variant={activity.status === "Completed" ? "default" : "yellow"}>
                      {activity.status}
                    </Badge>
                  </div>
                  <p className="text-sm text-muted-foreground">{activity.id} • {activity.date}</p>
                </div>
                <div className="text-right">
                  <p className={`font-semibold ${activity.amount > 0 ? 'text-green-500' : 'text-red-500'}`}>
                    {activity.amount > 0 ? '+' : ''}{formatCurrency(Math.abs(activity.amount))}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
