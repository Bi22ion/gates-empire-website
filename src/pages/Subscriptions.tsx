import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import { useAuth } from "@/hooks/useAuth";
import { supabase } from "@/integrations/supabase/client";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Crown, Star, Eye, Check, Zap, TrendingUp, Shield, Loader2 } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

const Subscriptions = () => {
  const { user, tier, loading } = useAuth();
  const navigate = useNavigate();
  const { toast } = useToast();
  const [subscriptionData, setSubscriptionData] = useState<any>(null);
  const [loadingData, setLoadingData] = useState(true);

  useEffect(() => {
    if (!loading && !user) {
      navigate("/auth");
    }
  }, [user, loading, navigate]);

  useEffect(() => {
    if (user) {
      fetchSubscription();
    }
  }, [user]);

  const fetchSubscription = async () => {
    try {
      const { data, error } = await supabase
        .from("subscription_tiers")
        .select("*")
        .eq("user_id", user?.id)
        .single();

      if (error && error.code !== 'PGRST116') throw error;
      setSubscriptionData(data);
    } catch (error) {
      console.error("Error fetching subscription:", error);
    } finally {
      setLoadingData(false);
    }
  };

  const plans = [
    {
      name: "Spectator",
      icon: Eye,
      tier: "spectator",
      price: "Free",
      description: "Basic access to the Empire",
      features: [
        "Browse products",
        "View public content",
        "Community forums",
        "Basic support",
      ],
      color: "text-muted-foreground",
      gradient: "from-muted/20 to-muted/10",
    },
    {
      name: "Nexus Member",
      icon: Star,
      tier: "member",
      price: "$29",
      period: "/month",
      description: "Full platform access",
      features: [
        "All Spectator features",
        "Purchase products",
        "Opportunity Nexus access",
        "5% transaction fees",
        "Priority support",
        "Member-only content",
      ],
      color: "text-secondary",
      gradient: "from-secondary/20 to-secondary/10",
      popular: true,
    },
    {
      name: "Patron",
      icon: Crown,
      tier: "patron",
      price: "$99",
      period: "/month",
      description: "Ultimate Empire influence",
      features: [
        "All Member features",
        "Roadmap Vault access",
        "Monthly voting tokens",
        "Beta feature access",
        "Direct development influence",
        "Exclusive Patron events",
        "Premium support",
        "Custom branding",
      ],
      color: "text-primary",
      gradient: "from-primary/20 to-accent/10",
      exclusive: true,
    },
  ];

  const handleUpgrade = async (targetTier: string) => {
    if (targetTier === tier) {
      toast({
        title: "Already Subscribed",
        description: `You are already subscribed to the ${targetTier} tier.`,
      });
      return;
    }

    try {
      // Update user's subscription tier
      const { error } = await supabase
        .from("subscription_tiers")
        .upsert({
          user_id: user?.id,
          tier: targetTier,
          updated_at: new Date().toISOString(),
          created_at: subscriptionData?.created_at || new Date().toISOString()
        });

      if (error) throw error;

      // Record the transaction
      await supabase.from("ledger_transactions").insert({
        user_id: user?.id,
        transaction_type: "purchase",
        amount_usd: targetTier === "member" ? 29 : targetTier === "patron" ? 99 : 0,
        balance_after: 0, // This would be calculated in a real system
        description: `Subscription upgrade to ${targetTier}`,
        status: "completed",
      });

      toast({
        title: "Subscription Updated",
        description: `You have successfully upgraded to the ${targetTier} tier.`,
      });

      // Refresh subscription data
      fetchSubscription();
    } catch (error: any) {
      console.error("Error upgrading subscription:", error);
      toast({
        title: "Upgrade Failed",
        description: error.message || "Failed to upgrade subscription. Please try again.",
        variant: "destructive",
      });
    }
  };

  if (loading || loadingData) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <Loader2 className="h-8 w-8 animate-spin text-primary" />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background flex flex-col">
      <Navigation />
      
      <main className="flex-1 pt-24 pb-12">
        <div className="container mx-auto px-4">
          {/* Header */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center mb-12"
          >
            <h1 className="text-5xl font-bold mb-4 bg-gradient-to-r from-primary via-secondary to-accent bg-clip-text text-transparent">
              Choose Your Path
            </h1>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              Unlock the full potential of the Empire. Your commitment defines your influence.
            </p>
          </motion.div>

          {/* Current Plan Banner */}
          {subscriptionData && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              className="mb-12"
            >
              <Card className="border-primary/30 bg-gradient-to-r from-primary/10 to-secondary/10">
                <CardContent className="p-6">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-4">
                      <div className="p-3 rounded-full bg-primary/20">
                        <Shield className="h-6 w-6 text-primary" />
                      </div>
                      <div>
                        <h3 className="text-lg font-semibold">Current Plan: {tier?.toUpperCase()}</h3>
                        <p className="text-sm text-muted-foreground">
                          {subscriptionData.expires_at 
                            ? `Renews on ${new Date(subscriptionData.expires_at).toLocaleDateString()}`
                            : "Active subscription"}
                        </p>
                      </div>
                    </div>
                    <Button variant="outline">Manage Billing</Button>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          )}

          {/* Plans Grid */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {plans.map((plan, index) => {
              const isCurrentPlan = tier === plan.tier;
              const isDowngrade = (tier === 'patron' && (plan.tier === 'member' || plan.tier === 'spectator')) || 
                                 (tier === 'member' && plan.tier === 'spectator');
              
              return (
                <motion.div
                  key={plan.tier}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.2 + index * 0.1 }}
                >
                  <Card className={`relative h-full ${
                    plan.popular ? 'border-secondary shadow-glow' : 
                    plan.exclusive ? 'border-primary shadow-elegant' : 
                    'border-border'
                  }`}>
                    {plan.popular && (
                      <div className="absolute -top-3 left-1/2 -translate-x-1/2">
                        <Badge className="bg-secondary text-secondary-foreground">
                          Most Popular
                        </Badge>
                      </div>
                    )}
                    {plan.exclusive && (
                      <div className="absolute -top-3 left-1/2 -translate-x-1/2">
                        <Badge className="bg-primary text-primary-foreground">
                          <Crown className="h-3 w-3 mr-1" />
                          Exclusive
                        </Badge>
                      </div>
                    )}

                    <CardHeader>
                      <div className={`p-3 rounded-full bg-gradient-to-br ${plan.gradient} w-fit mb-4`}>
                        <plan.icon className={`h-6 w-6 ${plan.color}`} />
                      </div>
                      <CardTitle className="text-2xl">{plan.name}</CardTitle>
                      <CardDescription>{plan.description}</CardDescription>
                      <div className="pt-4">
                        <span className="text-4xl font-bold">{plan.price}</span>
                        {plan.period && <span className="text-muted-foreground">{plan.period}</span>}
                      </div>
                    </CardHeader>

                    <CardContent>
                      <ul className="space-y-3">
                        {plan.features.map((feature) => (
                          <li key={feature} className="flex items-start gap-2">
                            <Check className="h-5 w-5 text-primary flex-shrink-0 mt-0.5" />
                            <span className="text-sm">{feature}</span>
                          </li>
                        ))}
                      </ul>
                    </CardContent>

                    <CardFooter>
                      {isCurrentPlan ? (
                        <Button
                          className="w-full"
                          variant="outline"
                          disabled
                        >
                          Current Plan
                        </Button>
                      ) : isDowngrade ? (
                        <Button
                          className="w-full"
                          variant="outline"
                          onClick={() => handleUpgrade(plan.tier)}
                        >
                          <Zap className="h-4 w-4 mr-2" />
                          Downgrade to {plan.name}
                        </Button>
                      ) : (
                        <Button
                          className="w-full"
                          variant={plan.tier === 'patron' ? "default" : "secondary"}
                          onClick={() => handleUpgrade(plan.tier)}
                        >
                          <Zap className="h-4 w-4 mr-2" />
                          Upgrade to {plan.name}
                        </Button>
                      )}
                    </CardFooter>
                  </Card>
                </motion.div>
              );
            })}
          </div>

          {/* Benefits Section */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5 }}
            className="mt-16"
          >
            <Card className="border-primary/20">
              <CardHeader>
                <CardTitle className="text-center text-2xl">Why Upgrade?</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                  <div className="text-center">
                    <div className="p-4 rounded-full bg-primary/20 w-fit mx-auto mb-4">
                      <TrendingUp className="h-8 w-8 text-primary" />
                    </div>
                    <h3 className="font-semibold mb-2">Earn More</h3>
                    <p className="text-sm text-muted-foreground">
                      Access exclusive earning opportunities and lower transaction fees
                    </p>
                  </div>
                  <div className="text-center">
                    <div className="p-4 rounded-full bg-secondary/20 w-fit mx-auto mb-4">
                      <Shield className="h-8 w-8 text-secondary" />
                    </div>
                    <h3 className="font-semibold mb-2">Priority Access</h3>
                    <p className="text-sm text-muted-foreground">
                      Get early access to new features and priority support
                    </p>
                  </div>
                  <div className="text-center">
                    <div className="p-4 rounded-full bg-accent/20 w-fit mx-auto mb-4">
                      <Crown className="h-8 w-8 text-accent" />
                    </div>
                    <h3 className="font-semibold mb-2">Shape the Future</h3>
                    <p className="text-sm text-muted-foreground">
                      Influence platform development with voting rights
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </motion.div>
        </div>
      </main>

      <Footer />
    </div>
  );
};

export default Subscriptions;