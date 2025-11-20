import { Home, ShieldCheck, Plus, CheckCircle, Wallet, User, Store, X } from "lucide-react";
import { Link, useLocation } from "react-router-dom";
import { cn } from "@/lib/utils";
import { Button } from "./ui/button";

interface SidebarProps {
  isOpen: boolean;
  onClose: () => void;
}

const navItems = [
  { icon: Home, label: "Dashboard", path: "/dashboard" },
  { icon: ShieldCheck, label: "Escrow List", path: "/escrow" },
  { icon: Plus, label: "New Escrow", path: "/new-escrow" },
  { icon: CheckCircle, label: "Confirm", path: "/confirm" },
  { icon: Wallet, label: "Wallet", path: "/wallet" },
  { icon: Store, label: "Services", path: "/services" },
  { icon: User, label: "Profile", path: "/profile" },
];

export function Sidebar({ isOpen, onClose }: SidebarProps) {
  const location = useLocation();

  return (
    <>
      {/* Overlay for mobile */}
      {isOpen && (
        <div
          className="fixed inset-0 bg-black/50 z-40 md:hidden"
          onClick={onClose}
        />
      )}

      {/* Sidebar */}
      <aside
        className={cn(
          "fixed top-0 left-0 z-50 h-full bg-deep-blue text-deep-blue-foreground transition-transform duration-300 md:translate-x-0 md:static md:z-30",
          isOpen ? "translate-x-0" : "-translate-x-full",
          "w-64"
        )}
      >
        <div className="flex flex-col h-full">
          {/* Logo and close button */}
          <div className="flex items-center justify-between p-4 border-b border-deep-blue/20">
            <h2 className="text-xl font-bold">EXSURE</h2>
            <Button
              variant="ghost"
              size="icon"
              className="md:hidden text-deep-blue-foreground hover:bg-deep-blue/80"
              onClick={onClose}
            >
              <X className="h-5 w-5" />
            </Button>
          </div>

          {/* Navigation items */}
          <nav className="flex-1 p-4 space-y-2">
            {navItems.map((item) => {
              const Icon = item.icon;
              const isActive = location.pathname === item.path;
              
              return (
                <Link
                  key={item.path}
                  to={item.path}
                  onClick={onClose}
                  className={cn(
                    "flex items-center gap-3 px-4 py-3 rounded-lg transition-colors",
                    isActive
                      ? "bg-cyan text-cyan-foreground"
                      : "hover:bg-deep-blue/80"
                  )}
                >
                  <Icon className="h-5 w-5" />
                  <span>{item.label}</span>
                </Link>
              );
            })}
          </nav>
        </div>
      </aside>
    </>
  );
}
