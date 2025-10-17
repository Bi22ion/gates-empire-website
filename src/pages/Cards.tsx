import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import { useAuth } from "@/hooks/useAuth";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { 
  CreditCard, 
  Lock, 
  Eye, 
  EyeOff,
  Copy,
  CheckCircle2,
  Loader2,
  Plus,
  ShieldCheck
} from "lucide-react";
import { useToast } from "@/hooks/use-toast";

const Cards = () => {
  const { user, tier, loading } = useAuth();
  const navigate = useNavigate();
  const { toast } = useToast();
  const [showCardDetails, setShowCardDetails] = useState(false);
  const [hasCard, setHasCard] = useState(false);
  const [copiedField, setCopiedField] = useState<string | null>(null);

  useEffect(() => {
    if (!loading && !user) {
      navigate("/auth");
    }
  }, [user, loading, navigate]);

  // Mock card data - in production, fetch from BaaS partner
  const [cardType, setCardType] = useState("standard");
  
  const cardTypes = {
    standard: {
      name: "Standard",
      color: "from-blue-500 to-blue-700",
      textColor: "text-white",
      limit: 2000
    },
    vip: {
      name: "VIP",
      color: "from-purple-500 to-purple-800",
      textColor: "text-white",
      limit: 5000
    },
    supreme: {
      name: "Supreme",
      color: "from-amber-500 to-red-600",
      textColor: "text-white",
      limit: 10000
    }
  };
  
  const virtualCard = {
    number: "4532 1234 5678 9010",
    holder: user?.user_metadata?.full_name || "EMPIRE MEMBER",
    expiry: "12/28",
    cvv: "123",
    balance: 1250.00,
    status: "active",
    type: cardType
  };

  const handleCopyToClipboard = async (text: string, field: string) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedField(field);
      toast({
        title: "Copied!",
        description: `${field} copied to clipboard`,
      });
      setTimeout(() => setCopiedField(null), 2000);
    } catch (error) {
      toast({
        title: "Error",
        description: "Failed to copy to clipboard",
        variant: "destructive",
      });
    }
  };

  const handleIssueCard = async () => {
    setHasCard(true);
    toast({
      title: "Card Issued",
      description: `Your ${cardTypes[cardType].name} card has been issued successfully!`,
    });
  };

  if (loading) {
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
              Virtual Cards
            </h1>
            <p className="text-muted-foreground">Manage your Empire virtual credit cards</p>
          </motion.div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {/* Main Card Display */}
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.1 }}
              className="lg:col-span-2"
            >
              {hasCard ? (
                <Card className="relative overflow-hidden border-primary/20">
                  {/* Card Background */}
                  <div className="absolute inset-0 bg-gradient-to-br from-primary/20 via-secondary/20 to-accent/20" />
                  <div className="absolute inset-0" style={{
                    backgroundImage: `radial-gradient(circle at 20% 50%, hsl(var(--primary)) 0%, transparent 50%), radial-gradient(circle at 80% 80%, hsl(var(--accent)) 0%, transparent 50%)`,
                    opacity: 0.3
                  }} />
                  
                  {/* Card Type Selection */}
                  <div className="relative px-8 pt-6 pb-2 flex justify-center gap-4">
                    {Object.entries(cardTypes).map(([type, details]) => (
                      <Button
                        key={type}
                        variant={cardType === type ? "default" : "outline"}
                        className={`px-4 ${cardType === type ? "bg-primary text-primary-foreground" : ""}`}
                        onClick={() => setCardType(type)}
                      >
                        {details.name}
                      </Button>
                    ))}
                  </div>

                  <CardContent className="relative p-8">
                    {/* Virtual Card */}
                    <div className={`aspect-[1.586/1] max-w-md mx-auto rounded-2xl bg-gradient-to-br ${cardTypes[virtualCard.type].color} p-8 shadow-elegant border border-white/30 backdrop-blur-xl`}>
                      <div className="flex flex-col h-full justify-between">
                        {/* Card Header */}
                        <div className="flex items-center justify-between">
                          <div className="flex items-center gap-2">
                            <CreditCard className="h-6 w-6 text-white" />
                            <span className="text-sm font-semibold text-white">EMPIRE {cardTypes[virtualCard.type].name.toUpperCase()} CARD</span>
                          </div>
                          <Badge variant="outline" className="bg-white/20 text-white border-white/30">
                            <ShieldCheck className="h-3 w-3 mr-1" />
                            ACTIVE
                          </Badge>
                        </div>

                        {/* Card Number */}
                        <div className="space-y-2">
                          <div className="flex items-center justify-between">
                            <p className="text-2xl font-mono tracking-wider text-white">
                              {showCardDetails ? virtualCard.number : "•••• •••• •••• 9010"}
                            </p>
                            <Button
                              variant="ghost"
                              size="sm"
                              onClick={() => setShowCardDetails(!showCardDetails)}
                              className="h-8 w-8 p-0 text-white hover:bg-white/20"
                            >
                              {showCardDetails ? (
                                <EyeOff className="h-4 w-4" />
                              ) : (
                                <Eye className="h-4 w-4" />
                              )}
                            </Button>
                          </div>
                        </div>

                        {/* Card Details */}
                        <div className="flex items-end justify-between text-white">
                          <div>
                            <p className="text-xs text-white/70 mb-1">CARDHOLDER</p>
                            <p className="font-semibold">{virtualCard.holder}</p>
                          </div>
                          <div className="text-right">
                            <p className="text-xs text-white/70 mb-1">EXPIRES</p>
                            <p className="font-semibold">{virtualCard.expiry}</p>
                          </div>
                          <div className="text-right">
                            <p className="text-xs text-white/70 mb-1">CVV</p>
                            <p className="font-semibold">
                              {showCardDetails ? virtualCard.cvv : "•••"}
                            </p>
                          </div>
                        </div>
                      </div>
                    </div>

                    {/* Card Info */}
                    <div className="mt-6 space-y-4">
                      <div className="flex items-center justify-between p-4 rounded-lg bg-muted/50">
                        <span className="text-sm text-muted-foreground">Available Balance</span>
                        <span className="text-2xl font-bold text-primary">
                          ${virtualCard.balance.toFixed(2)}
                        </span>
                      </div>
                      
                      <div className="flex items-center justify-between p-4 rounded-lg bg-muted/50">
                        <span className="text-sm text-muted-foreground">Card Limit</span>
                        <span className="text-xl font-bold text-secondary">
                          ${cardTypes[cardType].limit.toFixed(2)}
                        </span>
                      </div>

                      {showCardDetails && (
                        <motion.div
                          initial={{ opacity: 0, height: 0 }}
                          animate={{ opacity: 1, height: "auto" }}
                          className="space-y-3"
                        >
                          <div className="p-4 rounded-lg bg-muted/50 space-y-3">
                            <div className="flex items-center justify-between">
                              <span className="text-sm">Card Number</span>
                              <div className="flex items-center gap-2">
                                <code className="text-sm font-mono">{virtualCard.number}</code>
                                <Button
                                  variant="ghost"
                                  size="sm"
                                  className="h-8 w-8 p-0"
                                  onClick={() => handleCopyToClipboard(virtualCard.number.replace(/\s/g, ''), "Card Number")}
                                >
                                  {copiedField === "Card Number" ? (
                                    <CheckCircle2 className="h-4 w-4 text-green-500" />
                                  ) : (
                                    <Copy className="h-4 w-4" />
                                  )}
                                </Button>
                              </div>
                            </div>
                            <div className="flex items-center justify-between">
                              <span className="text-sm">CVV</span>
                              <div className="flex items-center gap-2">
                                <code className="text-sm font-mono">{virtualCard.cvv}</code>
                                <Button
                                  variant="ghost"
                                  size="sm"
                                  className="h-8 w-8 p-0"
                                  onClick={() => handleCopyToClipboard(virtualCard.cvv, "CVV")}
                                >
                                  {copiedField === "CVV" ? (
                                    <CheckCircle2 className="h-4 w-4 text-green-500" />
                                  ) : (
                                    <Copy className="h-4 w-4" />
                                  )}
                                </Button>
                              </div>
                            </div>
                          </div>
                        </motion.div>
                      )}
                    </div>
                  </CardContent>
                </Card>
              ) : (
                <Card className="border-primary/20">
                  <CardContent className="p-12 text-center">
                    <div className="max-w-md mx-auto">
                      <div className="p-6 rounded-full bg-primary/20 w-fit mx-auto mb-6">
                        <CreditCard className="h-12 w-12 text-primary" />
                      </div>
                      <h3 className="text-2xl font-bold mb-3">No Virtual Card Yet</h3>
                      <p className="text-muted-foreground mb-6">
                        Get your Empire Virtual Card to make purchases anywhere, linked directly to your Internal Ledger.
                      </p>
                      <Button
                        onClick={handleIssueCard}
                        className="gap-2 bg-primary hover:bg-primary/90"
                        size="lg"
                      >
                        <Plus className="h-5 w-5" />
                        Issue Virtual Card
                      </Button>
                      <p className="text-xs text-muted-foreground mt-4">
                        KYC verification required
                      </p>
                    </div>
                  </CardContent>
                </Card>
              )}
            </motion.div>

            {/* Sidebar */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.2 }}
              className="space-y-6"
            >
              <Card className="border-primary/20 bg-gradient-to-br from-primary/5 to-secondary/5">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2 text-lg">
                    <Lock className="h-5 w-5 text-primary" />
                    Security
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-3 text-sm">
                  <div className="flex items-start gap-2">
                    <CheckCircle2 className="h-4 w-4 text-green-500 mt-0.5" />
                    <span className="text-muted-foreground">
                      3D Secure protection enabled
                    </span>
                  </div>
                  <div className="flex items-start gap-2">
                    <CheckCircle2 className="h-4 w-4 text-green-500 mt-0.5" />
                    <span className="text-muted-foreground">
                      Real-time fraud monitoring
                    </span>
                  </div>
                  <div className="flex items-start gap-2">
                    <CheckCircle2 className="h-4 w-4 text-green-500 mt-0.5" />
                    <span className="text-muted-foreground">
                      Encrypted card details
                    </span>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle className="text-lg">Card Benefits</CardTitle>
                </CardHeader>
                <CardContent className="space-y-3 text-sm">
                  <div className="p-3 rounded-lg bg-primary/10 border border-primary/20">
                    <p className="font-medium text-primary mb-1">Instant Activation</p>
                    <p className="text-muted-foreground text-xs">
                      Use your card immediately after issuance
                    </p>
                  </div>
                  <div className="p-3 rounded-lg bg-secondary/10 border border-secondary/20">
                    <p className="font-medium text-secondary mb-1">Global Acceptance</p>
                    <p className="text-muted-foreground text-xs">
                      Use anywhere Visa is accepted
                    </p>
                  </div>
                  <div className="p-3 rounded-lg bg-accent/10 border border-accent/20">
                    <p className="font-medium text-accent mb-1">Ledger Linked</p>
                    <p className="text-muted-foreground text-xs">
                      Draws directly from your Internal Ledger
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

export default Cards;