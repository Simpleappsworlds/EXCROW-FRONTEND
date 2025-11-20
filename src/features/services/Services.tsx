import { useState } from "react";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { BrowseServices } from "@/components/services/BrowseServices";
import { MyServices } from "@/components/services/MyServices";

export default function Services() {
  const [activeTab, setActiveTab] = useState("browse");

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold mb-2">Services Marketplace</h1>
        <p className="text-muted-foreground">
          Find trusted services protected by EXSURE escrow
        </p>
      </div>

      <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
        <TabsList className="grid w-full max-w-md grid-cols-2">
          <TabsTrigger value="browse">Browse Services</TabsTrigger>
          <TabsTrigger value="my-services">My Services</TabsTrigger>
        </TabsList>
        
        <TabsContent value="browse" className="mt-6">
          <BrowseServices />
        </TabsContent>
        
        <TabsContent value="my-services" className="mt-6">
          <MyServices />
        </TabsContent>
      </Tabs>
    </div>
  );
}
