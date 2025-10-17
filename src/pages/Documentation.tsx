import { motion } from "framer-motion";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Book, Code, Zap, Shield, CreditCard, TrendingUp } from "lucide-react";

const Documentation = () => {
  const sections = [
    {
      title: "Getting Started",
      icon: Book,
      content: "Learn how to join the Empire Nexus and start your journey.",
      items: [
        "Creating your account",
        "Understanding membership tiers",
        "Navigating the platform",
        "Your first purchase"
      ]
    },
    {
      title: "Virtual Card Program",
      icon: CreditCard,
      content: "Complete guide to the Chronos Finance Engine and virtual cards.",
      items: [
        "Eligibility requirements",
        "KYC verification process",
        "Card activation and usage",
        "Security best practices"
      ]
    },
    {
      title: "Loyalty Protocol",
      icon: TrendingUp,
      content: "Maximize your earnings through the Nexus Loyalty system.",
      items: [
        "How to earn points",
        "Point conversion rates",
        "Redemption process",
        "Activity tracking"
      ]
    },
    {
      title: "Developer Resources",
      icon: Code,
      content: "Technical documentation for developers.",
      items: [
        "API endpoints",
        "Integration guides",
        "Code examples",
        "Best practices"
      ]
    }
  ];

  return (
    <div className="min-h-screen bg-background flex flex-col">
      <Navigation />
      
      <main className="flex-1 pt-24 pb-12">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="mb-8"
          >
            <h1 className="text-4xl font-bold mb-2 bg-gradient-to-r from-primary via-secondary to-accent bg-clip-text text-transparent">
              Documentation
            </h1>
            <p className="text-muted-foreground">
              Everything you need to know about the Empire Nexus
            </p>
          </motion.div>

          <Tabs defaultValue="overview" className="space-y-6">
            <TabsList className="grid w-full grid-cols-4">
              <TabsTrigger value="overview">Overview</TabsTrigger>
              <TabsTrigger value="finance">Finance</TabsTrigger>
              <TabsTrigger value="marketplace">Marketplace</TabsTrigger>
              <TabsTrigger value="api">API</TabsTrigger>
            </TabsList>

            <TabsContent value="overview" className="space-y-6">
              <div className="grid gap-6 md:grid-cols-2">
                {sections.map((section, index) => (
                  <motion.div
                    key={section.title}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: index * 0.1 }}
                  >
                    <Card className="h-full border-primary/20 hover:border-primary/50 transition-colors">
                      <CardHeader>
                        <div className="flex items-center gap-3 mb-2">
                          <div className="p-2 rounded-lg bg-primary/20">
                            <section.icon className="h-5 w-5 text-primary" />
                          </div>
                          <CardTitle>{section.title}</CardTitle>
                        </div>
                        <CardDescription>{section.content}</CardDescription>
                      </CardHeader>
                      <CardContent>
                        <ul className="space-y-2">
                          {section.items.map((item) => (
                            <li key={item} className="flex items-center gap-2 text-sm text-muted-foreground">
                              <Zap className="h-3 w-3 text-accent" />
                              {item}
                            </li>
                          ))}
                        </ul>
                      </CardContent>
                    </Card>
                  </motion.div>
                ))}
              </div>
            </TabsContent>

            <TabsContent value="finance" className="space-y-6">
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Shield className="h-5 w-5 text-primary" />
                    Chronos Finance Engine
                  </CardTitle>
                  <CardDescription>
                    Secure internal banking and loyalty rewards system
                  </CardDescription>
                </CardHeader>
                <CardContent className="prose prose-sm max-w-none">
                  <h3>Virtual Card Acquisition</h3>
                  <p>
                    The virtual card program is exclusive to Nexus Members and Patrons.
                    A one-time non-refundable fee of $49 grants access to the full Chronos Finance Engine.
                  </p>
                  
                  <h3>Internal Ledger</h3>
                  <p>
                    Your secure internal bank account for deposits, savings, and seamless purchases.
                    Funds can be deposited via bank transfer and used across the platform.
                  </p>

                  <h3>Loyalty Points</h3>
                  <p>
                    Earn points through active engagement, content contribution, and referrals.
                    Redeem points for cash credited to your Internal Ledger.
                  </p>
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="marketplace" className="space-y-6">
              <Card>
                <CardHeader>
                  <CardTitle>Marketplace Guide</CardTitle>
                  <CardDescription>
                    How to buy, sell, and trade on the Empire Nexus
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground">
                    Browse The Chamber for premium digital assets, participate in the Nexus Job Board,
                    and access exclusive products based on your membership tier.
                  </p>
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="api" className="space-y-6">
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Code className="h-5 w-5 text-accent" />
                    API Reference
                  </CardTitle>
                  <CardDescription>
                    Technical documentation for developers
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground mb-4">
                    Full API documentation coming soon. Contact support for early access.
                  </p>
                </CardContent>
              </Card>
            </TabsContent>
          </Tabs>
        </div>
      </main>

      <Footer />
    </div>
  );
};

export default Documentation;