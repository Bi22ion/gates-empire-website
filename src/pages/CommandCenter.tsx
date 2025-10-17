import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import { useAuth } from "@/hooks/useAuth";
import { supabase } from "@/integrations/supabase/client";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Wallet, Gift, TrendingUp, Code, Download, Trophy, Users } from "lucide-react";
import { toast } from "sonner";

const CommandCenter = () => {
  const { user, tier, loading } = useAuth();
  const navigate = useNavigate();
  const [ledger, setLedger] = useState<any>(null);
  const [points, setPoints] = useState<any>(null);
  const [referrals, setReferrals] = useState<any[]>([]);
  const [purchases, setPurchases] = useState<any[]>([]);

  useEffect(() => {
    if (!loading && !user) {
      navigate("/auth");
    }
  }, [user, loading, navigate]);

  useEffect(() => {
    if (user) {
      fetchUserData();
    }
  }, [user]);

  const fetchUserData = async () => {
    try {
      // Fetch internal ledger
      const { data: ledgerData } = await supabase
        .from("internal_ledger")
        .select("*")
        .eq("user_id", user!.id)
        .maybeSingle();
      setLedger(ledgerData);

      // Fetch points
      const { data: pointsData } = await supabase
        .from("points_ledger")
        .select("*")
        .eq("user_id", user!.id)
        .maybeSingle();
      setPoints(pointsData);

      // Fetch referrals
      const { data: referralData } = await supabase
        .from("referrals")
        .select("*")
        .eq("referrer_id", user!.id);
      setReferrals(referralData || []);

      // Fetch user's projects/purchases (mock for now)
      setPurchases([]);
    } catch (error) {
      console.error("Error fetching user data:", error);
    }
  };

  const generateReferralCode = async () => {
    if (!user) return;

    const code = `REF${Date.now()}${Math.random().toString(36).substring(7).toUpperCase()}`;
    
    const { error } = await supabase
      .from("referrals")
      .insert({ referrer_id: user.id, referral_code: code });

    if (error) {
      toast.error("Failed to generate referral code");
    } else {
      toast.success("Referral code generated!");
      fetchUserData();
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

  return (
    <div className="min-h-screen bg-background">
      <Navigation />
      <main className="container mx-auto px-4 pt-24 pb-12">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-4xl font-bold mb-2 bg-gradient-to-r from-primary via-secondary to-accent bg-clip-text text-transparent">
            Command Center
          </h1>
          <p className="text-muted-foreground">
            Welcome back, {tier === 'patron' ? 'Patron' : tier === 'member' ? 'Nexus Member' : 'Spectator'}
          </p>
        </div>

        <Tabs defaultValue="overview" className="space-y-6">
          <TabsList className="grid w-full grid-cols-5 lg:w-auto">
            <TabsTrigger value="overview">Overview</TabsTrigger>
            <TabsTrigger value="wallet">Wallet</TabsTrigger>
            <TabsTrigger value="points">Points</TabsTrigger>
            <TabsTrigger value="referrals">Referrals</TabsTrigger>
            <TabsTrigger value="licenses">Licenses</TabsTrigger>
          </TabsList>

          {/* Overview Tab */}
          <TabsContent value="overview" className="space-y-6">
            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              <Card className="bg-gradient-to-br from-primary/20 to-secondary/20">
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                  <CardTitle className="text-sm font-medium">Membership Tier</CardTitle>
                  <Trophy className="h-4 w-4 text-primary" />
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold">
                    {tier === 'patron' ? '👑 Patron' : tier === 'member' ? '⭐ Member' : '👁️ Spectator'}
                  </div>
                  <p className="text-xs text-muted-foreground mt-1">
                    {tier === 'spectator' && 'Upgrade to unlock pricing and exclusive features'}
                    {tier === 'member' && 'Access to all marketplace features'}
                    {tier === 'patron' && 'Full ecosystem access with voting rights'}
                  </p>
                </CardContent>
              </Card>

              <Card className="bg-gradient-to-br from-secondary/20 to-accent/20">
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                  <CardTitle className="text-sm font-medium">Internal Balance</CardTitle>
                  <Wallet className="h-4 w-4 text-secondary" />
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold">${ledger?.balance_usd || '0.00'}</div>
                  <p className="text-xs text-muted-foreground mt-1">
                    Available for purchases
                  </p>
                </CardContent>
              </Card>

              <Card className="bg-gradient-to-br from-accent/20 to-primary/20">
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                  <CardTitle className="text-sm font-medium">Loyalty Points</CardTitle>
                  <Gift className="h-4 w-4 text-accent" />
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold">{points?.points_balance || 0}</div>
                  <p className="text-xs text-muted-foreground mt-1">
                    {points?.points_balance >= 1000 ? 'Ready to redeem!' : 'Keep engaging to earn more'}
                  </p>
                </CardContent>
              </Card>
            </div>

            {tier === 'spectator' && (
              <Card className="border-primary/50 bg-gradient-to-r from-primary/10 to-secondary/10">
                <CardHeader>
                  <CardTitle>Unlock the Full Nexus Experience</CardTitle>
                  <CardDescription>
                    Upgrade to Nexus Member to access pricing, the Job Board, and exclusive features
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <Button 
                    onClick={() => navigate("/auth")}
                    className="bg-gradient-to-r from-primary via-secondary to-accent"
                  >
                    Upgrade Now
                  </Button>
                </CardContent>
              </Card>
            )}
          </TabsContent>

          {/* Wallet Tab */}
          <TabsContent value="wallet" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>Internal Ledger</CardTitle>
                <CardDescription>Your secure internal balance for instant purchases</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex items-center justify-between">
                  <span className="text-2xl font-bold">${ledger?.balance_usd || '0.00'} USD</span>
                  <Badge variant="secondary">Available</Badge>
                </div>
                <div className="space-y-2">
                  <Button className="w-full">Deposit Funds</Button>
                  <Button variant="outline" className="w-full">Purchase Virtual Card</Button>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Points Tab */}
          <TabsContent value="points" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>Loyalty Points</CardTitle>
                <CardDescription>Earn points through engagement and redeem for cash</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-2">
                  <div className="flex justify-between">
                    <span>Current Balance:</span>
                    <span className="font-bold">{points?.points_balance || 0} points</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Lifetime Earned:</span>
                    <span className="font-bold">{points?.lifetime_earned || 0} points</span>
                  </div>
                </div>
                <div className="bg-muted p-4 rounded-lg">
                  <p className="text-sm mb-2">Redemption Rate: 1,000 points = $1.00 USD</p>
                  {points?.points_balance >= 1000 && (
                    <Button className="w-full">Redeem for Cash</Button>
                  )}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Referrals Tab */}
          <TabsContent value="referrals" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Users className="h-5 w-5" />
                  Referral Program
                </CardTitle>
                <CardDescription>
                  Earn $5 for each successful referral who purchases a Virtual Card or makes their first purchase
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <Button onClick={generateReferralCode} className="w-full">
                  Generate New Referral Code
                </Button>
                <div className="space-y-2">
                  {referrals.map((ref) => (
                    <div key={ref.id} className="flex items-center justify-between p-3 bg-muted rounded-lg">
                      <code className="text-sm">{ref.referral_code}</code>
                      <Badge variant={ref.reward_claimed ? "default" : "secondary"}>
                        {ref.reward_claimed ? "Claimed $5" : "Pending"}
                      </Badge>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Licenses Tab */}
          <TabsContent value="licenses" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Code className="h-5 w-5" />
                  Your Licenses
                </CardTitle>
                <CardDescription>Manage and download your acquired digital assets</CardDescription>
              </CardHeader>
              <CardContent>
                {purchases.length === 0 ? (
                  <div className="text-center py-12 text-muted-foreground">
                    <Download className="h-12 w-12 mx-auto mb-4 opacity-50" />
                    <p>No licenses yet</p>
                    <Button 
                      variant="link" 
                      onClick={() => navigate("/products")}
                      className="mt-2"
                    >
                      Browse Products
                    </Button>
                  </div>
                ) : (
                  <div className="space-y-3">
                    {purchases.map((purchase) => (
                      <div key={purchase.id} className="flex items-center justify-between p-4 border rounded-lg">
                        <div>
                          <h4 className="font-medium">{purchase.title}</h4>
                          <p className="text-sm text-muted-foreground">License Key: {purchase.license_key}</p>
                        </div>
                        <Button size="sm">
                          <Download className="h-4 w-4 mr-2" />
                          Download
                        </Button>
                      </div>
                    ))}
                  </div>
                )}
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </main>
      
      <Footer />
    </div>
  );
};

export default CommandCenter;