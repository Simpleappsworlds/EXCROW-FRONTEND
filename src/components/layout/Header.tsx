import { Menu, Bell, User } from "lucide-react";
import { Button } from "./ui/button";

interface HeaderProps {
  onMenuClick: () => void;
}

export function Header({ onMenuClick }: HeaderProps) {
  return (
    <header className="fixed top-0 left-0 right-0 z-50 h-16 bg-deep-blue text-deep-blue-foreground border-b border-deep-blue/20">
      <div className="flex items-center justify-between h-full px-4">
        <div className="flex items-center gap-4">
          <Button
            variant="ghost"
            size="icon"
            className="md:hidden text-deep-blue-foreground hover:bg-deep-blue/80"
            onClick={onMenuClick}
          >
            <Menu className="h-6 w-6" />
          </Button>
          <h1 className="text-2xl font-bold">ESXURE</h1>
        </div>
        
        <div className="flex items-center gap-2">
          <Button variant="ghost" size="icon" className="text-deep-blue-foreground hover:bg-deep-blue/80">
            <Bell className="h-5 w-5" />
          </Button>
          <Button variant="ghost" size="icon" className="text-deep-blue-foreground hover:bg-deep-blue/80">
            <User className="h-5 w-5" />
          </Button>
        </div>
      </div>
    </header>
  );
}
