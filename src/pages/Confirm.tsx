import { Package, AlertTriangle } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { toast } from "sonner";
import { formatCurrency } from "@/lib/utils";

const toReceive = [
  { id: "ESC-001", seller: "John Doe", amount: 1200.00, item: "MacBook Pro 2023", status: "Shipped" },
  { id: "ESC-004", seller: "Jane Smith", amount: 450.00, item: "iPhone 14", status: "Processing" },
];

const toDeliver = [
  { id: "ESC-002", buyer: "Mike Johnson", amount: 3400.00, item: "Gaming PC Setup", status: "Paid" },
  { id: "ESC-005", buyer: "Sarah Wilson", amount: 680.00, item: "iPad Air", status: "Paid" },
];

export default function Confirm() {
  const handleConfirm = (id: string) => {
    toast.success(`Confirmed receipt for ${id}`);
  };

  const handleIssue = (id: string) => {
    toast.warning(`Issue raised for ${id}`);
  };

  const renderCard = (item: any, type: "receive" | "deliver") => (
    <Card key={item.id}>
      <CardHeader>
        <div className="flex items-start justify-between">
          <div>
            <CardTitle className="text-lg">{item.id}</CardTitle>
            <p className="text-sm text-muted-foreground mt-1">{item.item}</p>
          </div>
          <Package className="h-5 w-5 text-cyan" />
        </div>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="space-y-2">
          <div className="flex justify-between">
            <span className="text-sm text-muted-foreground">
              {type === "receive" ? "Seller" : "Buyer"}:
            </span>
            <span className="font-medium">
              {type === "receive" ? item.seller : item.buyer}
            </span>
          </div>
          <div className="flex justify-between">
            <span className="text-sm text-muted-foreground">Amount:</span>
            <span className="font-semibold">{formatCurrency(item.amount)}</span>
          </div>
          <Badge variant="yellow" className="w-full justify-center">
            {item.status}
          </Badge>
        </div>

        {type === "receive" ? (
          <div className="flex gap-2">
            <Button
              onClick={() => handleConfirm(item.id)}
              className="flex-1"
            >
              Confirm Receipt
            </Button>
            <Button
              onClick={() => handleIssue(item.id)}
              variant="outline"
              className="flex-1"
            >
              <AlertTriangle className="h-4 w-4 mr-2" />
              Raise Issue
            </Button>
          </div>
        ) : (
          <Button
            onClick={() => toast.info("Buyer must confirm receipt")}
            variant="outline"
            className="w-full"
          >
            Awaiting Confirmation
          </Button>
        )}
      </CardContent>
    </Card>
  );

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold mb-2">Confirm Transactions</h1>
        <p className="text-muted-foreground">Confirm received items or track deliveries</p>
      </div>

      <Tabs defaultValue="receive" className="w-full">
        <TabsList className="grid w-full grid-cols-2">
          <TabsTrigger value="receive">To Receive (Buyer)</TabsTrigger>
          <TabsTrigger value="deliver">To Deliver (Seller)</TabsTrigger>
        </TabsList>

        <TabsContent value="receive" className="mt-6">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {toReceive.map((item) => renderCard(item, "receive"))}
          </div>
        </TabsContent>

        <TabsContent value="deliver" className="mt-6">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {toDeliver.map((item) => renderCard(item, "deliver"))}
          </div>
        </TabsContent>
      </Tabs>
    </div>
  );
}
