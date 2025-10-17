import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import { useAuth } from "@/hooks/useAuth";
import { supabase } from "@/integrations/supabase/client";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { 
  Share2, 
  Copy, 
  CheckCircle2, 
  Users, 
  DollarSign,
  TrendingUp,
  Loader2,
  Gift,
  Link2
} from "lucide-react";
import { useToast } from "@/hooks/use-toast";

const Referrals = () => {
  const { user, loading } = useAuth();
  const navigate = useNavigate();
  const { toast } = useToast();
  const [referralCode, setReferralCode] = useState("");
  const [referrals, setReferrals] = useState<any[]>([]);
  const [stats, setStats] = useState({
    totalReferrals: 0,
    activeReferrals: 0,
    totalEarned: 0,
  });
  const [loadingData, setLoadingData] = useState(true);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (!loading && !user) {
      navigate("/auth");
    }
  }, [user, loading, navigate]);

  useEffect(() => {
    if (user) {
      fetchReferralData();
    }
  }, [user]);

  const fetchReferralData = async () => {
    try {
      // Fetch or create referral code
      const { data: existingReferral, error: fetchError } = await supabase
        .from("referrals")
        .select("*")
        .eq("referrer_id", user?.id)
        .limit(1)
        .single();

      if (fetchError && fetchError.code !== 'PGRST116') throw fetchError;

      if (existingReferral) {
        setReferralCode(existingReferral.referral_code);
      } else {
        // Generate new referral code
        const newCode = `EMPIRE-${Math.random().toString(36).substring(2, 8).toUpperCase()}`;
        setReferralCode(newCode);
      }

      // Fetch all referrals
      const { data: referralsData, error: referralsError } = await supabase
        .from("referrals")
        .select("*")
        .eq("referrer_id", user?.id);

      if (referralsError) throw referralsError;

      setReferrals(referralsData || []);
      
      // Calculate stats
      const totalReferrals = referralsData?.length || 0;
      const activeReferrals = referralsData?.filter(r => r.referred_user_id).length || 0;
      const totalEarned = referralsData?.reduce((sum, r) => 
        sum + (r.reward_claimed ? Number(r.reward_amount_usd) : 0), 0
      ) || 0;

      setStats({
        totalReferrals,
        activeReferrals,
        totalEarned,
      });
    } catch (error) {
      console.error("Error fetching referral data:", error);
    } finally {
      setLoadingData(false);
    }
  };

  const handleCopyCode = async () => {
    try {
      const referralUrl = `${window.location.origin}?ref=${referralCode}`;
      await navigator.clipboard.writeText(referralUrl);
      setCopied(true);
      toast({
        title: "Copied!",
        description: "Referral link copied to clipboard",
      });
      setTimeout(() => setCopied(false), 2000);
    } catch (error) {
      toast({
        title: "Error",
        description: "Failed to copy referral link",
        variant: "destructive",
      });
    }
  };

  const handleShare = async () => {
    const referralUrl = `${window.location.origin}?ref=${referralCode}`;
    const shareText = "Join me on Billgates Empire! Use my referral link to get started.";

    if (navigator.share) {
      try {
        await navigator.share({
          title: "Join Billgates Empire",
          text: shareText,
          url: referralUrl,
        });
      } catch (error) {
        console.log("Share cancelled");
      }
    } else {
      handleCopyCode();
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
        <div className="container mx-auto px-4 max-w-6xl">
          {/* Header */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="mb-8"
          >
            <h1 className="text-4xl font-bold mb-2 bg-gradient-to-r from-primary via-secondary to-accent bg-clip-text text-transparent">
              Referral Program
            </h1>
            <p className="text-muted-foreground">Earn $5 for every friend who joins the Empire</p>
          </motion.div>

          {/* Stats */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
            >
              <Card className="border-primary/20">
                <CardContent className="p-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm text-muted-foreground mb-1">Total Referrals</p>
                      <p className="text-3xl font-bold">{stats.totalReferrals}</p>
                    </div>
                    <div className="p-3 rounded-full bg-primary/20">
                      <Users className="h-6 w-6 text-primary" />
                    </div>
                  </div>
                </CardContent>
              </Card>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.15 }}
            >
              <Card className="border-secondary/20">
                <CardContent className="p-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm text-muted-foreground mb-1">Active</p>
                      <p className="text-3xl font-bold">{stats.activeReferrals}</p>
                    </div>
                    <div className="p-3 rounded-full bg-secondary/20">
                      <TrendingUp className="h-6 w-6 text-secondary" />
                    </div>
                  </div>
                </CardContent>
              </Card>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
            >
              <Card className="border-accent/20">
                <CardContent className="p-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm text-muted-foreground mb-1">Total Earned</p>
                      <p className="text-3xl font-bold">${stats.totalEarned.toFixed(2)}</p>
                    </div>
                    <div className="p-3 rounded-full bg-accent/20">
                      <DollarSign className="h-6 w-6 text-accent" />
                    </div>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {/* Referral Link */}
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.25 }}
              className="lg:col-span-2"
            >
              <Card className="border-primary/20 bg-gradient-to-br from-primary/5 to-secondary/5">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Link2 className="h-6 w-6 text-primary" />
                    Your Referral Link
                  </CardTitle>
                  <CardDescription>Share this link to start earning</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="flex gap-2">
                    <Input
                      value={`${window.location.origin}?ref=${referralCode}`}
                      readOnly
                      className="font-mono"
                    />
                    <Button
                      variant="outline"
                      size="icon"
                      onClick={handleCopyCode}
                      className="flex-shrink-0"
                    >
                      {copied ? (
                        <CheckCircle2 className="h-4 w-4 text-green-500" />
                      ) : (
                        <Copy className="h-4 w-4" />
                      )}
                    </Button>
                    <Button
                      variant="default"
                      size="icon"
                      onClick={handleShare}
                      className="flex-shrink-0 bg-primary"
                    >
                      <Share2 className="h-4 w-4" />
                    </Button>
                  </div>

                  <div className="p-4 rounded-lg bg-card border border-border">
                    <p className="text-sm font-medium mb-2">How it works:</p>
                    <ol className="text-sm text-muted-foreground space-y-1 list-decimal list-inside">
                      <li>Share your unique referral link</li>
                      <li>Your friend signs up using your link</li>
                      <li>They make their first purchase or get a virtual card</li>
                      <li>You both earn $5 credited to your Internal Ledger</li>
                    </ol>
                  </div>
                </CardContent>
              </Card>

              {/* Referral List */}
              <Card className="mt-6">
                <CardHeader>
                  <CardTitle>Your Referrals</CardTitle>
                  <CardDescription>Track your referral performance</CardDescription>
                </CardHeader>
                <CardContent>
                  {referrals.length > 0 ? (
                    <div className="space-y-3">
                      {referrals.map((referral) => (
                        <div
                          key={referral.id}
                          className="flex items-center justify-between p-4 rounded-lg border border-border"
                        >
                          <div className="flex items-center gap-3">
                            <div className={`p-2 rounded-full ${
                              referral.reward_claimed 
                                ? 'bg-green-500/20' 
                                : 'bg-yellow-500/20'
                            }`}>
                              <Gift className={`h-5 w-5 ${
                                referral.reward_claimed 
                                  ? 'text-green-500' 
                                  : 'text-yellow-500'
                              }`} />
                            </div>
                            <div>
                              <p className="font-medium">
                                {referral.referred_user_id ? 'Active Referral' : 'Pending'}
                              </p>
                              <p className="text-sm text-muted-foreground">
                                {new Date(referral.created_at).toLocaleDateString()}
                              </p>
                            </div>
                          </div>
                          <div className="text-right">
                            <p className="font-semibold text-primary">
                              ${Number(referral.reward_amount_usd).toFixed(2)}
                            </p>
                            <Badge variant={referral.reward_claimed ? "default" : "secondary"}>
                              {referral.reward_claimed ? "Claimed" : "Pending"}
                            </Badge>
                          </div>
                        </div>
                      ))}
                    </div>
                  ) : (
                    <div className="text-center py-8">
                      <Users className="h-12 w-12 text-muted-foreground mx-auto mb-3 opacity-50" />
                      <p className="text-muted-foreground">No referrals yet</p>
                      <p className="text-sm text-muted-foreground mt-1">
                        Share your link to get started
                      </p>
                    </div>
                  )}
                </CardContent>
              </Card>
            </motion.div>

            {/* Sidebar */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.3 }}
              className="space-y-6"
            >
              <Card className="border-primary/20">
                <CardHeader>
                  <CardTitle className="text-lg">Rewards</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="p-4 rounded-lg bg-gradient-to-br from-primary/20 to-secondary/20 border border-primary/30">
                    <div className="flex items-center gap-3 mb-2">
                      <Gift className="h-5 w-5 text-primary" />
                      <span className="font-semibold">$5.00 USD</span>
                    </div>
                    <p className="text-sm text-muted-foreground">
                      Per successful referral
                    </p>
                  </div>

                  <div className="space-y-2 text-sm">
                    <div className="flex items-start gap-2">
                      <CheckCircle2 className="h-4 w-4 text-green-500 mt-0.5" />
                      <span className="text-muted-foreground">
                        Instant credit to Internal Ledger
                      </span>
                    </div>
                    <div className="flex items-start gap-2">
                      <CheckCircle2 className="h-4 w-4 text-green-500 mt-0.5" />
                      <span className="text-muted-foreground">
                        No limit on referrals
                      </span>
                    </div>
                    <div className="flex items-start gap-2">
                      <CheckCircle2 className="h-4 w-4 text-green-500 mt-0.5" />
                      <span className="text-muted-foreground">
                        Your friend also gets $5
                      </span>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle className="text-lg">Tips for Success</CardTitle>
                </CardHeader>
                <CardContent className="space-y-3 text-sm text-muted-foreground">
                  <p>• Share on social media for maximum reach</p>
                  <p>• Explain the benefits of joining the Empire</p>
                  <p>• Follow up with friends who show interest</p>
                  <p>• Share success stories and experiences</p>
                </CardContent>
              </Card>
            </motion.div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
};

export default Referrals;