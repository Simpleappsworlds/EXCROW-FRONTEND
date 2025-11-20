import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { toast } from "sonner";
import { formatCurrency } from "@/lib/utils";

export default function NewEscrow() {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    itemName: "",
    amount: "",
    recipientId: "",
    recipientName: "",
    description: "",
  });

  const serviceFee = formData.amount ? parseFloat(formData.amount) * 0.025 : 0;
  const totalAmount = formData.amount ? parseFloat(formData.amount) + serviceFee : 0;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!formData.itemName || !formData.amount || !formData.recipientId) {
      toast.error("Please fill in all required fields");
      return;
    }

    toast.success("Escrow created successfully!");
    navigate("/escrow");
  };

  return (
    <div className="max-w-2xl mx-auto space-y-6">
      <div>
        <h1 className="text-3xl font-bold mb-2">Create New Escrow</h1>
        <p className="text-muted-foreground">Set up a secure escrow transaction</p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-6">
        {/* Transaction Details */}
        <Card>
          <CardHeader>
            <CardTitle>Transaction Details</CardTitle>
            <CardDescription>Enter the details of the item or service</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-2">
                <label htmlFor="itemName" className="text-sm font-medium">
                  Item/Service Name *
                </label>
                <Input
                  id="itemName"
                  placeholder="e.g., MacBook Pro 2023"
                  value={formData.itemName}
                  onChange={(e) => setFormData({ ...formData, itemName: e.target.value })}
                />
              </div>

              <div className="space-y-2">
                <label htmlFor="amount" className="text-sm font-medium">
                  Amount (GHS) *
                </label>
                <Input
                  id="amount"
                  type="number"
                  placeholder="0.00"
                  value={formData.amount}
                  onChange={(e) => setFormData({ ...formData, amount: e.target.value })}
                />
              </div>
            </div>

            <div className="space-y-2">
              <label htmlFor="description" className="text-sm font-medium">
                Description
              </label>
              <Input
                id="description"
                placeholder="Additional details about the transaction"
                value={formData.description}
                onChange={(e) => setFormData({ ...formData, description: e.target.value })}
              />
            </div>
          </CardContent>
        </Card>

        {/* Recipient Details */}
        <Card>
          <CardHeader>
            <CardTitle>Recipient Details</CardTitle>
            <CardDescription>Who will receive this escrow?</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-2">
              <label htmlFor="recipientId" className="text-sm font-medium">
                EXSURE ID *
              </label>
              <Input
                id="recipientId"
                placeholder="Enter recipient's EXSURE ID"
                value={formData.recipientId}
                onChange={(e) => setFormData({ ...formData, recipientId: e.target.value })}
              />
            </div>

            <div className="space-y-2">
              <label htmlFor="recipientName" className="text-sm font-medium">
                Recipient Name
              </label>
              <Input
                id="recipientName"
                placeholder="Auto-filled from EXSURE ID"
                value={formData.recipientName}
                onChange={(e) => setFormData({ ...formData, recipientName: e.target.value })}
              />
            </div>
          </CardContent>
        </Card>

        {/* Cost Summary */}
        <Card>
          <CardHeader>
            <CardTitle>Cost Summary</CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            <div className="flex justify-between">
              <span className="text-muted-foreground">Escrow Amount</span>
              <span className="font-medium">{formatCurrency(parseFloat(formData.amount) || 0)}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-muted-foreground">Service Fee (2.5%)</span>
              <span className="font-medium">{formatCurrency(serviceFee)}</span>
            </div>
            <div className="border-t pt-3 flex justify-between">
              <span className="font-semibold">Total Amount</span>
              <span className="font-bold text-lg">{formatCurrency(totalAmount)}</span>
            </div>
          </CardContent>
        </Card>

        <Button type="submit" size="lg" className="w-full">
          Create Escrow & Pay
        </Button>
      </form>
    </div>
  );
}
