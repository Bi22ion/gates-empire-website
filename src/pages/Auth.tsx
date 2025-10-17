 import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useToast } from "@/hooks/use-toast";
import { useAuth } from "@/hooks/useAuth";
import { Loader2, Lock, Mail } from "lucide-react";
import logo from "@/assets/billgates-logo.jpg"; // Assuming this path is correct

const Auth = () => {
  const [isSignUp, setIsSignUp] = useState(false);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();
  const { toast } = useToast();
  const { user, signIn, signUp } = useAuth();

  // Redirect if already authenticated
  useEffect(() => {
    if (user) {
      navigate("/");
    }
  }, [user, navigate]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    try {
      const result = isSignUp
        ? await signUp(email, password)
        : await signIn(email, password);

      if (result.error) {
        // Display the specific error message (e.g., "Email not confirmed")
        toast({
          title: "Authentication Error",
          description: result.error.message || "Authentication failed. Please try again.",
          variant: "destructive",
        });
      } else {
        if (isSignUp) {
          // --- FIX APPLIED HERE: Handle Sign Up Success Separately ---
          // Since the account is unconfirmed by default, we stop navigation
          // and instruct the user to check their email.
          toast({
            title: "Account Creation Successful",
            description: "Please check your email to verify your account. You must confirm your address before signing in.",
          });
          // Do NOT call navigate("/") after a successful Supabase sign-up!
          
        } else {
          // Successful Sign In: Proceed with navigation
          toast({
            title: "Welcome Back",
            description: "You have been signed in successfully.",
          });
          navigate("/");
        }
      }
    } catch (error: any) {
      console.error("Auth error:", error);
      toast({
        title: "Error",
        description: error?.message || "An unexpected error occurred",
        variant: "destructive",
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-background flex items-center justify-center px-4">
      {/* Added style for fixed background gradient effect */}
      <style>{`
        .bg-gradient-radial {
          background-image: radial-gradient(circle at center, var(--primary) 1%, transparent 70%);
        }
        .shadow-elegant {
          box-shadow: 0 10px 30px rgba(var(--primary-rgb), 0.2), 0 4px 12px rgba(0, 0, 0, 0.1);
        }
        .shadow-glow {
          box-shadow: 0 0 10px rgba(var(--primary-rgb), 0.5);
        }
        :root {
          --primary-rgb: 59, 130, 246; /* Tailwind blue-500 equivalent for glow effect */
        }
      `}</style>

      <div className="fixed inset-0 bg-gradient-radial from-primary/10 via-transparent to-transparent opacity-50" />

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="relative z-10 w-full max-w-md"
      >
        <div className="bg-card/50 backdrop-blur-md border border-border rounded-xl p-8 shadow-elegant">
          <div className="text-center mb-8">
            <img
              src={logo}
              alt="The Billgates Empire"
              className="w-20 h-20 mx-auto mb-4 rounded-full ring-4 ring-primary/50 shadow-glow"
            />
            <h1 className="text-3xl font-extrabold mb-2 bg-gradient-to-r from-primary via-secondary to-accent bg-clip-text text-transparent">
              {isSignUp ? "Join The Empire" : "Welcome Back"}
            </h1>
            <p className="text-muted-foreground">
              {isSignUp
                ? "Create your account and start your digital journey"
                : "Sign in to access your dashboard"}
            </p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="space-y-2">
              <Label htmlFor="email" className="flex items-center gap-2">
                <Mail className="h-4 w-4 text-primary" />
                Email
              </Label>
              <Input
                id="email"
                type="email"
                placeholder="you@example.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                disabled={loading}
                className="bg-input/70 border-border focus-visible:ring-primary"
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="password" className="flex items-center gap-2">
                <Lock className="h-4 w-4 text-primary" />
                Password
              </Label>
              <Input
                id="password"
                type="password"
                placeholder="••••••••"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
                disabled={loading}
                minLength={6}
                className="bg-input/70 border-border focus-visible:ring-primary"
              />
            </div>

            <Button
              type="submit"
              className="w-full bg-primary text-primary-foreground hover:bg-primary/90 shadow-lg shadow-primary/30 transition-all duration-300 transform hover:scale-[1.01]"
              disabled={loading}
            >
              {loading ? (
                <>
                  <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                  Processing...
                </>
              ) : isSignUp ? (
                "Create Account"
              ) : (
                "Sign In"
              )}
            </Button>
          </form>

          <div className="mt-6 text-center">
            <button
              onClick={() => setIsSignUp(!isSignUp)}
              className="text-sm text-primary hover:text-primary/80 transition-colors underline-offset-4 hover:underline"
              disabled={loading}
            >
              {isSignUp
                ? "Already have an account? Sign in"
                : "Don't have an account? Sign up"}
            </button>
          </div>
        </div>
      </motion.div>
    </div>
  );
};

export default Auth;
