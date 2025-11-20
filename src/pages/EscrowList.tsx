import { ShieldCheck, Clock, CheckCircle, AlertCircle } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { formatCurrency } from "@/lib/utils";

const escrows = {
  buying: [
    { id: "ESC-001", seller: "John Doe", amount: 1200.00, status: "Pending", item: "MacBook Pro 2023" },
    { id: "ESC-004", seller: "Jane Smith", amount: 450.00, status: "Active", item: "iPhone 14" },
  ],
  selling: [
    { id: "ESC-002", buyer: "Mike Johnson", amount: 3400.00, status: "Active", item: "Gaming PC Setup" },
    { id: "ESC-005", buyer: "Sarah Wilson", amount: 680.00, status: "Pending", item: "iPad Air" },
  ],
  closed: [
    { id: "ESC-003", party: "Alice Brown", amount: 850.00, status: "Completed", item: "Samsung TV" },
  ],
  disputed: [
    { id: "ESC-006", party: "Bob Taylor", amount: 1500.00, status: "Disputed", item: "Laptop" },
  ],
};

const statusIcons = {
  Pending: Clock,
  Active: ShieldCheck,
  Completed: CheckCircle,
  Disputed: AlertCircle,
};

export default function EscrowList() {
  const renderEscrowCard = (escrow: any, type: string) => {
    const StatusIcon = statusIcons[escrow.status as keyof typeof statusIcons];
    const partyLabel = type === "buying" ? "Seller" : type === "selling" ? "Buyer" : "Party";
    const partyName = escrow.seller || escrow.buyer || escrow.party;

    return (
      <Card key={escrow.id} className="hover:shadow-lg transition-shadow">
        <CardHeader>
          <div className="flex items-start justify-between">
            <div>
              <CardTitle className="text-lg">{escrow.id}</CardTitle>
              <p className="text-sm text-muted-foreground mt-1">{escrow.item}</p>
            </div>
            <StatusIcon className="h-5 w-5 text-cyan" />
          </div>
        </CardHeader>
        <CardContent>
          <div className="space-y-3">
            <div className="flex justify-between items-center">
              <span className="text-sm text-muted-foreground">{partyLabel}:</span>
              <span className="font-medium">{partyName}</span>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-sm text-muted-foreground">Amount:</span>
              <span className="font-semibold">{formatCurrency(escrow.amount)}</span>
            </div>
            <Badge variant={
              escrow.status === "Active" ? "cyan" : 
              escrow.status === "Completed" ? "default" : 
              escrow.status === "Disputed" ? "destructive" : 
              "yellow"
            } className="w-full justify-center">
              {escrow.status}
            </Badge>
          </div>
        </CardContent>
      </Card>
    );
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold mb-2">My Escrows</h1>
        <p className="text-muted-foreground">Manage all your escrow transactions</p>
      </div>

      <Tabs defaultValue="buying" className="w-full">
        <TabsList className="grid w-full grid-cols-2 lg:grid-cols-4">
          <TabsTrigger value="buying">Buying</TabsTrigger>
          <TabsTrigger value="selling">Selling</TabsTrigger>
          <TabsTrigger value="closed">Closed</TabsTrigger>
          <TabsTrigger value="disputed">Disputed</TabsTrigger>
        </TabsList>

        <TabsContent value="buying" className="mt-6">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {escrows.buying.map((escrow) => renderEscrowCard(escrow, "buying"))}
          </div>
        </TabsContent>

        <TabsContent value="selling" className="mt-6">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {escrows.selling.map((escrow) => renderEscrowCard(escrow, "selling"))}
          </div>
        </TabsContent>

        <TabsContent value="closed" className="mt-6">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {escrows.closed.map((escrow) => renderEscrowCard(escrow, "closed"))}
          </div>
        </TabsContent>

        <TabsContent value="disputed" className="mt-6">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {escrows.disputed.map((escrow) => renderEscrowCard(escrow, "disputed"))}
          </div>
        </TabsContent>
      </Tabs>
    </div>
  );
}
