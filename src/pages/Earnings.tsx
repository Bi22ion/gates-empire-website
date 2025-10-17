import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import { useAuth } from "@/hooks/useAuth";
import { supabase } from "@/integrations/supabase/client";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { 
  DollarSign, 
  TrendingUp, 
  TrendingDown, 
  Wallet, 
  CreditCard,
  ArrowUpRight,
  ArrowDownRight,
  Loader2,
  Download,
  Eye,
  EyeOff
} from "lucide-react";
import { useToast } from "@/hooks/use-toast";

const Earnings = () => {
  const { user, tier, loading } = useAuth();
  const navigate = useNavigate();
  const { toast } = useToast();
  const [ledger, setLedger] = useState<any>(null);
  const [points, setPoints] = useState<any>(null);
  const [loadingData, setLoadingData] = useState(true);
  const [showBalance, setShowBalance] = useState(true);

  useEffect(() => {
    if (!loading && !user) {
      navigate("/auth");
    }
  }, [user, loading, navigate]);

  useEffect(() => {
    if (user) {
      fetchFinancialData();
    }
  }, [user]);

  const fetchFinancialData = async () => {
    try {
      const [ledgerResponse, pointsResponse] = await Promise.all([
        supabase.from("internal_ledger").select("*").eq("user_id", user?.id).single(),
        supabase.from("points_ledger").select("*").eq("user_id", user?.id).single(),
      ]);

      if (ledgerResponse.error && ledgerResponse.error.code !== 'PGRST116') {
        throw ledgerResponse.error;
      }
      if (pointsResponse.error && pointsResponse.error.code !== 'PGRST116') {
        throw pointsResponse.error;
      }

      setLedger(ledgerResponse.data);
      setPoints(pointsResponse.data);
    } catch (error) {
      console.error("Error fetching financial data:", error);
    } finally {
      setLoadingData(false);
    }
  };

  const stats = [
    {
      title: "Internal Balance",
      value: ledger?.balance_usd || 0,
      prefix: "$",
      change: "+12.5%",
      trend: "up",
      icon: Wallet,
      color: "text-primary",
      bgColor: "bg-primary/20",
    },
    {
      title: "Loyalty Points",
      value: points?.points_balance || 0,
      suffix: " pts",
      change: "+450",
      trend: "up",
      icon: TrendingUp,
      color: "text-secondary",
      bgColor: "bg-secondary/20",
    },
    {
      title: "Lifetime Earnings",
      value: points?.lifetime_earned || 0,
      suffix: " pts",
      change: "All time",
      trend: "neutral",
      icon: DollarSign,
      color: "text-accent",
      bgColor: "bg-accent/20",
    },
  ];

  const recentTransactions = [
    {
      id: "1",
      type: "deposit",
      description: "Virtual Card Deposit",
      amount: 100.00,
      date: "2025-10-08",
      status: "completed",
    },
    {
      id: "2",
      type: "withdrawal",
      description: "Product Purchase",
      amount: -29.99,
      date: "2025-10-07",
      status: "completed",
    },
    {
      id: "3",
      type: "earning",
      description: "Nexus Job Payout",
      amount: 475.00,
      date: "2025-10-05",
      status: "completed",
    },
    {
      id: "4",
      type: "points",
      description: "Loyalty Points Earned",
      amount: 150,
      date: "2025-10-04",
      status: "completed",
      isPoints: true,
    },
  ];

  const handleRedeemPoints = async () => {
    toast({
      title: "Redemption Processing",
      description: "Your points redemption is being processed",
    });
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
            className="mb-8"
          >
            <div className="flex items-center justify-between">
              <div>
                <h1 className="text-4xl font-bold mb-2 bg-gradient-to-r from-primary via-secondary to-accent bg-clip-text text-transparent">
                  Earnings Dashboard
                </h1>
                <p className="text-muted-foreground">Track your financial performance</p>
              </div>
              <Button variant="outline" className="gap-2">
                <Download className="h-4 w-4" />
                Export Report
              </Button>
            </div>
          </motion.div>

          {/* Stats Grid */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
            {stats.map((stat, index) => (
              <motion.div
                key={stat.title}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.1 + index * 0.05 }}
              >
                <Card className="border-primary/20">
                  <CardContent className="p-6">
                    <div className="flex items-start justify-between">
                      <div className="flex-1">
                        <p className="text-sm text-muted-foreground mb-1">{stat.title}</p>
                        <div className="flex items-baseline gap-2">
                          <h2 className="text-3xl font-bold">
                            {stat.prefix}{showBalance ? stat.value.toFixed(2) : '****'}{stat.suffix}
                          </h2>
                          <Button
                            variant="ghost"
                            size="sm"
                            onClick={() => setShowBalance(!showBalance)}
                            className="h-6 w-6 p-0"
                          >
                            {showBalance ? (
                              <Eye className="h-4 w-4" />
                            ) : (
                              <EyeOff className="h-4 w-4" />
                            )}
                          </Button>
                        </div>
                        <div className="flex items-center gap-1 mt-2">
                          {stat.trend === "up" && <TrendingUp className="h-4 w-4 text-green-500" />}
                          {stat.trend === "down" && <TrendingDown className="h-4 w-4 text-red-500" />}
                          <span className={`text-sm ${
                            stat.trend === "up" ? "text-green-500" : 
                            stat.trend === "down" ? "text-red-500" : 
                            "text-muted-foreground"
                          }`}>
                            {stat.change}
                          </span>
                        </div>
                      </div>
                      <div className={`p-3 rounded-full ${stat.bgColor}`}>
                        <stat.icon className={`h-6 w-6 ${stat.color}`} />
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {/* Transactions */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
              className="lg:col-span-2"
            >
              <Card>
                <CardHeader>
                  <CardTitle>Recent Transactions</CardTitle>
                  <CardDescription>Your latest financial activity</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {recentTransactions.map((transaction) => (
                      <div
                        key={transaction.id}
                        className="flex items-center justify-between p-4 rounded-lg border border-border hover:border-primary/50 transition-colors"
                      >
                        <div className="flex items-center gap-4">
                          <div className={`p-2 rounded-full ${
                            transaction.amount > 0 
                              ? 'bg-green-500/20' 
                              : 'bg-red-500/20'
                          }`}>
                            {transaction.amount > 0 ? (
                              <ArrowUpRight className="h-5 w-5 text-green-500" />
                            ) : (
                              <ArrowDownRight className="h-5 w-5 text-red-500" />
                            )}
                          </div>
                          <div>
                            <p className="font-medium">{transaction.description}</p>
                            <p className="text-sm text-muted-foreground">{transaction.date}</p>
                          </div>
                        </div>
                        <div className="text-right">
                          <p className={`font-semibold ${
                            transaction.amount > 0 ? 'text-green-500' : 'text-red-500'
                          }`}>
                            {transaction.amount > 0 ? '+' : ''}{transaction.isPoints ? '' : '$'}{Math.abs(transaction.amount).toFixed(2)}{transaction.isPoints ? ' pts' : ''}
                          </p>
                          <Badge variant={transaction.status === 'completed' ? 'default' : 'secondary'}>
                            {transaction.status}
                          </Badge>
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </motion.div>

            {/* Quick Actions */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 }}
              className="space-y-6"
            >
              <Card className="border-primary/20 bg-gradient-to-br from-primary/5 to-secondary/5">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <CreditCard className="h-5 w-5 text-primary" />
                    Quick Actions
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-3">
                  <Button className="w-full gap-2" variant="default">
                    <Wallet className="h-4 w-4" />
                    Add Funds
                  </Button>
                  <Button className="w-full gap-2" variant="outline">
                    <ArrowUpRight className="h-4 w-4" />
                    Withdraw
                  </Button>
                  <Button 
                    className="w-full gap-2" 
                    variant="secondary"
                    onClick={handleRedeemPoints}
                  >
                    <TrendingUp className="h-4 w-4" />
                    Redeem Points
                  </Button>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>Points to Cash</CardTitle>
                  <CardDescription>Convert loyalty points to balance</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="text-center py-4">
                    <p className="text-3xl font-bold text-primary mb-2">
                      {points?.points_balance || 0} pts
                    </p>
                    <p className="text-sm text-muted-foreground mb-4">
                      ≈ ${((points?.points_balance || 0) / 1000).toFixed(2)} USD
                    </p>
                    <p className="text-xs text-muted-foreground">
                      Exchange rate: 1,000 pts = $1 USD
                    </p>
                  </div>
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

export default Earnings;