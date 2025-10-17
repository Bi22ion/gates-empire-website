import { motion } from "framer-motion";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { MessageSquare, Users, Trophy, Heart, Star, TrendingUp } from "lucide-react";

const Community = () => {
  const stats = [
    { label: "Active Members", value: "10,000+", icon: Users },
    { label: "Daily Discussions", value: "500+", icon: MessageSquare },
    { label: "Points Redeemed", value: "$50,000+", icon: Trophy },
  ];

  const features = [
    {
      title: "The Chamber",
      description: "Browse and discuss premium digital assets with fellow members",
      icon: Star,
      color: "text-primary"
    },
    {
      title: "Nexus Job Board",
      description: "Connect with employers and service providers for B2B opportunities",
      icon: TrendingUp,
      color: "text-secondary"
    },
    {
      title: "Community Support",
      description: "Get help from experienced members and contribute your expertise",
      icon: Heart,
      color: "text-accent"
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
            className="text-center mb-12"
          >
            <h1 className="text-4xl font-bold mb-4 bg-gradient-to-r from-primary via-secondary to-accent bg-clip-text text-transparent">
              Empire Nexus Community
            </h1>
            <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
              Join thousands of innovators, developers, and entrepreneurs building the future together
            </p>
          </motion.div>

          {/* Stats */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
            {stats.map((stat, index) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.1 + index * 0.1 }}
              >
                <Card className="border-primary/20 text-center">
                  <CardContent className="pt-6">
                    <div className="flex justify-center mb-3">
                      <div className="p-3 rounded-full bg-primary/20">
                        <stat.icon className="h-6 w-6 text-primary" />
                      </div>
                    </div>
                    <div className="text-3xl font-bold mb-1">{stat.value}</div>
                    <div className="text-sm text-muted-foreground">{stat.label}</div>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>

          {/* Features */}
          <div className="grid gap-6 md:grid-cols-3 mb-12">
            {features.map((feature, index) => (
              <motion.div
                key={feature.title}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3 + index * 0.1 }}
              >
                <Card className="h-full border-primary/20 hover:border-primary/50 transition-colors">
                  <CardHeader>
                    <div className="flex items-center gap-3 mb-2">
                      <feature.icon className={`h-6 w-6 ${feature.color}`} />
                      <CardTitle>{feature.title}</CardTitle>
                    </div>
                    <CardDescription>{feature.description}</CardDescription>
                  </CardHeader>
                </Card>
              </motion.div>
            ))}
          </div>

          {/* Community Guidelines */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6 }}
          >
            <Card className="border-primary/20 bg-gradient-to-br from-primary/5 to-secondary/5">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Users className="h-5 w-5 text-primary" />
                  Community Guidelines
                </CardTitle>
                <CardDescription>
                  Be part of a respectful and innovative community
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="grid gap-4 md:grid-cols-2">
                  <div className="flex gap-3">
                    <Badge variant="default" className="h-6 w-6 rounded-full p-0 flex items-center justify-center">
                      1
                    </Badge>
                    <div>
                      <div className="font-medium mb-1">Respect Everyone</div>
                      <div className="text-sm text-muted-foreground">
                        Treat all members with courtesy and professionalism
                      </div>
                    </div>
                  </div>
                  <div className="flex gap-3">
                    <Badge variant="default" className="h-6 w-6 rounded-full p-0 flex items-center justify-center">
                      2
                    </Badge>
                    <div>
                      <div className="font-medium mb-1">Share Knowledge</div>
                      <div className="text-sm text-muted-foreground">
                        Contribute insights and help others succeed
                      </div>
                    </div>
                  </div>
                  <div className="flex gap-3">
                    <Badge variant="default" className="h-6 w-6 rounded-full p-0 flex items-center justify-center">
                      3
                    </Badge>
                    <div>
                      <div className="font-medium mb-1">Stay Professional</div>
                      <div className="text-sm text-muted-foreground">
                        Maintain high standards in all interactions
                      </div>
                    </div>
                  </div>
                  <div className="flex gap-3">
                    <Badge variant="default" className="h-6 w-6 rounded-full p-0 flex items-center justify-center">
                      4
                    </Badge>
                    <div>
                      <div className="font-medium mb-1">Build Together</div>
                      <div className="text-sm text-muted-foreground">
                        Collaborate and create value for the ecosystem
                      </div>
                    </div>
                  </div>
                </div>
                <div className="pt-4">
                  <Button className="w-full md:w-auto">
                    Join the Discussion
                  </Button>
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

export default Community;