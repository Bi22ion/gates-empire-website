import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import { useAuth } from "@/hooks/useAuth";
import { supabase } from "@/integrations/supabase/client";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Lock, TrendingUp, Zap, Crown, ChevronUp } from "lucide-react";
import { toast } from "sonner";
import { motion } from "framer-motion";

const Vault = () => {
  const { user, tier, loading } = useAuth();
  const navigate = useNavigate();
  const [features, setFeatures] = useState<any[]>([]);
  const [votingTokens, setVotingTokens] = useState(5); // Mock tokens

  useEffect(() => {
    if (!loading && !user) {
      navigate("/auth");
    }
  }, [user, loading, navigate]);

  useEffect(() => {
    if (user && tier === 'patron') {
      fetchRoadmap();
    }
  }, [user, tier]);

  const fetchRoadmap = async () => {
    const { data, error } = await supabase
      .from("roadmap")
      .select("*")
      .order("boost_votes", { ascending: false });

    if (!error && data) {
      setFeatures(data);
    }
  };

  const boostFeature = async (featureId: string) => {
    if (votingTokens <= 0) {
      toast.error("No voting tokens remaining");
      return;
    }

    // First get current votes
    const { data: feature } = await supabase
      .from("roadmap")
      .select("boost_votes")
      .eq("id", featureId)
      .single();

    if (!feature) return;

    // Then update with incremented value
    const { error } = await supabase
      .from("roadmap")
      .update({ boost_votes: (feature.boost_votes || 0) + 1 })
      .eq("id", featureId);

    if (error) {
      toast.error("Failed to boost feature");
    } else {
      setVotingTokens(prev => prev - 1);
      toast.success("Feature boosted! Your influence matters.");
      fetchRoadmap();
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-background">
        <Navigation />
        <div className="flex items-center justify-center h-screen">
          <div className="animate-spin rounded-full h-32 w-32 border-b-2 border-primary" />
        </div>
      </div>
    );
  }

  // Patron Lock
  if (tier !== 'patron') {
    return (
      <div className="min-h-screen bg-background">
        <Navigation />
        <main className="container mx-auto px-4 pt-24 pb-12">
          <Card className="max-w-2xl mx-auto border-primary/50 bg-gradient-to-br from-primary/10 via-secondary/10 to-accent/10">
            <CardHeader className="text-center">
              <Crown className="h-16 w-16 mx-auto mb-4 text-primary animate-pulse" />
              <CardTitle className="text-3xl">The Roadmap Vault</CardTitle>
              <CardDescription className="text-lg">
                Exclusive Development Influence for Patrons
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <p className="text-center text-muted-foreground">
                The Roadmap Vault grants Patrons direct influence over the Empire's future. Vote on features, access beta releases, and shape the platform's evolution.
              </p>
              
              <div className="space-y-4">
                <div className="p-4 bg-card rounded-lg border border-primary/30">
                  <div className="flex items-center gap-3 mb-2">
                    <TrendingUp className="h-5 w-5 text-primary" />
                    <h4 className="font-semibold">Vote on Development</h4>
                  </div>
                  <p className="text-sm text-muted-foreground">
                    Use monthly voting tokens to boost features you want prioritized
                  </p>
                </div>

                <div className="p-4 bg-card rounded-lg border border-primary/30">
                  <div className="flex items-center gap-3 mb-2">
                    <Zap className="h-5 w-5 text-primary" />
                    <h4 className="font-semibold">Exclusive Beta Access</h4>
                  </div>
                  <p className="text-sm text-muted-foreground">
                    Test new features before public release and provide direct feedback
                  </p>
                </div>

                <div className="p-4 bg-card rounded-lg border border-primary/30">
                  <div className="flex items-center gap-3 mb-2">
                    <Crown className="h-5 w-5 text-primary" />
                    <h4 className="font-semibold">Transparent Governance</h4>
                  </div>
                  <p className="text-sm text-muted-foreground">
                    See exactly how your votes influence the development timeline
                  </p>
                </div>
              </div>

              <div className="bg-gradient-to-r from-primary/20 via-secondary/20 to-accent/20 p-6 rounded-lg border border-primary/50">
                <h4 className="font-semibold mb-2 text-center">Patron Benefits</h4>
                <ul className="space-y-2 text-sm">
                  <li className="flex items-center gap-2">
                    <span className="text-primary">✓</span> Monthly voting tokens
                  </li>
                  <li className="flex items-center gap-2">
                    <span className="text-primary">✓</span> Priority feature requests
                  </li>
                  <li className="flex items-center gap-2">
                    <span className="text-primary">✓</span> Beta testing access
                  </li>
                  <li className="flex items-center gap-2">
                    <span className="text-primary">✓</span> All Member benefits
                  </li>
                </ul>
              </div>
            </CardContent>
            <CardFooter className="flex flex-col gap-3 pt-6">
              <Button
                onClick={() => navigate("/auth")}
                className="w-full bg-gradient-to-r from-primary via-secondary to-accent text-primary-foreground hover:opacity-90 shadow-glow"
                size="lg"
              >
                <Crown className="mr-2 h-5 w-5" />
                Become a Patron
              </Button>
              <p className="text-xs text-center text-muted-foreground">
                Your commitment defines your influence
              </p>
            </CardFooter>
          </Card>
        </main>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      <Navigation />
      <main className="container mx-auto px-4 pt-24 pb-12">
        <div className="mb-8">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h1 className="text-4xl font-bold mb-2 bg-gradient-to-r from-primary via-secondary to-accent bg-clip-text text-transparent flex items-center gap-3">
                <Crown className="h-10 w-10 text-primary" />
                The Roadmap Vault
              </h1>
              <p className="text-muted-foreground">Shape the future of the Empire</p>
            </div>
            <Card className="bg-gradient-to-r from-primary/20 to-secondary/20 border-primary/50">
              <CardContent className="p-4">
                <div className="text-center">
                  <p className="text-sm text-muted-foreground mb-1">Voting Tokens</p>
                  <p className="text-3xl font-bold text-primary">{votingTokens}</p>
                  <p className="text-xs text-muted-foreground mt-1">Remaining this month</p>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>

        {/* Kanban Board */}
        <div className="grid gap-6 md:grid-cols-3">
          {/* Conceptual */}
          <div>
            <h3 className="text-lg font-semibold mb-4 flex items-center gap-2">
              <Badge variant="secondary">Conceptual</Badge>
            </h3>
            <div className="space-y-4">
              {features.filter(f => f.status === 'conceptual').map((feature, index) => (
                <FeatureCard 
                  key={feature.id}
                  feature={feature}
                  index={index}
                  votingTokens={votingTokens}
                  onBoost={() => boostFeature(feature.id)}
                />
              ))}
            </div>
          </div>

          {/* In Progress */}
          <div>
            <h3 className="text-lg font-semibold mb-4 flex items-center gap-2">
              <Badge>In Progress</Badge>
            </h3>
            <div className="space-y-4">
              {features.filter(f => f.status === 'in_progress').map((feature, index) => (
                <FeatureCard 
                  key={feature.id}
                  feature={feature}
                  index={index}
                  votingTokens={votingTokens}
                  onBoost={() => boostFeature(feature.id)}
                />
              ))}
            </div>
          </div>

          {/* Testing/Beta */}
          <div>
            <h3 className="text-lg font-semibold mb-4 flex items-center gap-2">
              <Badge variant="default" className="bg-accent">Testing</Badge>
            </h3>
            <div className="space-y-4">
              {features.filter(f => f.status === 'testing').map((feature, index) => (
                <FeatureCard 
                  key={feature.id}
                  feature={feature}
                  index={index}
                  votingTokens={votingTokens}
                  onBoost={() => boostFeature(feature.id)}
                  showBetaAccess
                />
              ))}
            </div>
          </div>
        </div>
      </main>
      
      <Footer />
    </div>
  );
};

const FeatureCard = ({ feature, index, votingTokens, onBoost, showBetaAccess }: any) => (
  <motion.div
    initial={{ opacity: 0, y: 20 }}
    animate={{ opacity: 1, y: 0 }}
    transition={{ delay: index * 0.1 }}
  >
    <Card className="hover:border-primary/50 transition-all">
      <CardHeader className="pb-3">
        <CardTitle className="text-base">{feature.title}</CardTitle>
        {feature.category && (
          <Badge variant="outline" className="w-fit text-xs">{feature.category}</Badge>
        )}
      </CardHeader>
      <CardContent className="space-y-3">
        <p className="text-sm text-muted-foreground line-clamp-3">{feature.description}</p>
        
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <ChevronUp className="h-4 w-4 text-primary" />
            <span className="text-sm font-semibold">{feature.boost_votes} votes</span>
          </div>
          
          <Button 
            size="sm"
            onClick={onBoost}
            disabled={votingTokens <= 0}
            className="bg-primary"
          >
            <ChevronUp className="h-4 w-4 mr-1" />
            Boost
          </Button>
        </div>

        {showBetaAccess && feature.is_beta_available && (
          <Button variant="secondary" size="sm" className="w-full">
            <Zap className="h-4 w-4 mr-2" />
            Access Beta
          </Button>
        )}
      </CardContent>
    </Card>
  </motion.div>
);

export default Vault;