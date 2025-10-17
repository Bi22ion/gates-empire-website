import { Link, useLocation, useNavigate } from "react-router-dom";
import { useState } from "react";
import { motion } from "framer-motion";
import { Menu, X, User, LogOut } from "lucide-react";
import { Button } from "./ui/button";
import logo from "@/assets/billgates-logo.jpg";
import { useAuth } from "@/hooks/useAuth";
import { useToast } from "@/hooks/use-toast";

const Navigation = () => {
  const [isOpen, setIsOpen] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();
  const { user, tier, isAdmin, signOut } = useAuth();
  const { toast } = useToast();

  const handleSignOut = async () => {
    const { error } = await signOut();
    if (error) {
      toast({
        title: "Error",
        description: "Failed to sign out",
        variant: "destructive",
      });
    } else {
      toast({
        title: "Signed Out",
        description: "You have been signed out successfully",
      });
      navigate("/");
    }
  };
  
  const navItems = [
    { path: "/chamber", label: "The Chamber" },
    { path: "/products", label: "Products" },
    { path: "/projects", label: "Projects", requiresAuth: true },
    { path: "/nexus", label: "Nexus", requiresAuth: true },
    { path: "/about", label: "About" },
  ];

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-card/80 backdrop-blur-xl border-b border-border">
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between h-16">
          <Link to="/" className="flex items-center gap-3 group">
            <motion.img
              src={logo}
              alt="Billgates Empire"
              className="h-10 w-10 rounded-full ring-2 ring-primary/50 group-hover:ring-primary transition-all"
              whileHover={{ scale: 1.05, rotate: 5 }}
            />
            <span className="text-xl font-bold bg-gradient-to-r from-primary via-secondary to-accent bg-clip-text text-transparent">
              THE BILLGATES EMPIRE
            </span>
          </Link>

          <div className="flex items-center gap-8">
            {navItems.map((item) => {
              // Hide Nexus link for spectators
              if (item.requiresAuth && (tier === 'spectator' || !tier)) return null;
              
              return (
                <Link
                  key={item.path}
                  to={item.path}
                  className="relative group"
                >
                <span
                  className={`text-sm font-medium transition-colors ${
                    location.pathname === item.path
                      ? "text-primary"
                      : "text-muted-foreground hover:text-foreground"
                  }`}
                >
                  {item.label}
                </span>
                {location.pathname === item.path && (
                  <motion.div
                    layoutId="activeNav"
                    className="absolute -bottom-1 left-0 right-0 h-0.5 bg-primary rounded-full"
                  />
                )}
              </Link>
              );
            })}
          </div>

          <div className="flex items-center gap-4">
            {user ? (
              <div className="flex items-center gap-2">
                <Link to="/command-center" className="hidden md:block">
                  <Button variant="ghost" size="sm">
                    <User className="h-4 w-4 mr-2" />
                    Command Center
                  </Button>
                </Link>
                {isAdmin && (
                  <Link to="/admin">
                    <Button variant="ghost" size="sm" className="text-primary">
                      Admin
                    </Button>
                  </Link>
                )}
                {tier === 'patron' && (
                  <Link to="/vault">
                    <Button variant="ghost" size="sm" className="text-primary">
                      👑 Vault
                    </Button>
                  </Link>
                )}
                <span className="text-sm text-muted-foreground hidden md:inline">
                  {tier === 'patron' && '👑 Patron'}
                  {tier === 'member' && '⭐ Member'}
                  {tier === 'spectator' && '👁️ Spectator'}
                </span>
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={handleSignOut}
                  className="gap-2"
                >
                  <LogOut className="h-4 w-4" />
                  <span className="hidden md:inline">Sign Out</span>
                </Button>
              </div>
            ) : (
              <Button
                variant="default"
                size="sm"
                onClick={() => navigate("/auth")}
                className="gap-2 bg-primary text-primary-foreground hover:bg-primary/90"
              >
                <User className="h-4 w-4" />
                <span className="hidden md:inline">Sign In</span>
              </Button>
            )}
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navigation;
