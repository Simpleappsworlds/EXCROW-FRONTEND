import { ShieldCheck, Lock, Zap, Users } from "lucide-react";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";

const features = [
  {
    icon: ShieldCheck,
    title: "Secure Transactions",
    description: "Your funds are protected in escrow until both parties fulfill their obligations.",
  },
  {
    icon: Lock,
    title: "Buyer Protection",
    description: "Money is only released when you confirm receipt of goods or services.",
  },
  {
    icon: Zap,
    title: "Fast & Easy",
    description: "Simple process to create escrow transactions in minutes.",
  },
  {
    icon: Users,
    title: "Trusted Platform",
    description: "Join thousands of users trading safely on EXSURE.",
  },
];

export default function Landing() {
  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="bg-deep-blue text-deep-blue-foreground py-20 px-4">
        <div className="container mx-auto text-center">
          <h1 className="text-4xl md:text-6xl font-bold mb-6">Trade with Confidence</h1>
          <p className="text-xl md:text-2xl mb-8 opacity-90">
            Secure escrow platform for safe online transactions
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button asChild size="lg">
              <Link to="/auth">Get Started</Link>
            </Button>
            <Button asChild variant="outline" size="lg" className="bg-transparent border-deep-blue-foreground text-deep-blue-foreground hover:bg-deep-blue-foreground hover:text-deep-blue">
              <Link to="/auth">Sign In</Link>
            </Button>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 px-4">
        <div className="container mx-auto">
          <h2 className="text-3xl md:text-4xl font-bold text-center mb-12">Why Choose EXSURE?</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {features.map((feature) => {
              const Icon = feature.icon;
              return (
                <Card key={feature.title}>
                  <CardHeader>
                    <div className="w-12 h-12 bg-cyan/10 rounded-lg flex items-center justify-center mb-4">
                      <Icon className="h-6 w-6 text-cyan" />
                    </div>
                    <CardTitle>{feature.title}</CardTitle>
                    <CardDescription>{feature.description}</CardDescription>
                  </CardHeader>
                </Card>
              );
            })}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="bg-cyan text-cyan-foreground py-16 px-4">
        <div className="container mx-auto text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">Ready to Start Trading Safely?</h2>
          <p className="text-lg mb-8 opacity-90">Join EXSURE today and trade with peace of mind</p>
          <Button asChild size="lg" variant="secondary">
            <Link to="/auth">Create Free Account</Link>
          </Button>
        </div>
      </section>
    </div>
  );
}
