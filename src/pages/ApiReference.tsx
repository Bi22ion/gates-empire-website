import { motion } from "framer-motion";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Code, Key, Lock, Zap } from "lucide-react";

const ApiReference = () => {
  const endpoints = [
    {
      method: "GET",
      path: "/api/user/profile",
      description: "Retrieve user profile information",
      auth: "Required",
      tier: "All"
    },
    {
      method: "GET",
      path: "/api/ledger/balance",
      description: "Get current internal ledger balance",
      auth: "Required",
      tier: "Member+"
    },
    {
      method: "POST",
      path: "/api/points/redeem",
      description: "Redeem loyalty points for cash",
      auth: "Required",
      tier: "Member+"
    },
    {
      method: "GET",
      path: "/api/transactions",
      description: "List all user transactions",
      auth: "Required",
      tier: "Member+"
    },
    {
      method: "POST",
      path: "/api/card/apply",
      description: "Apply for virtual card",
      auth: "Required",
      tier: "Member+"
    }
  ];

  return (
    <div className="min-h-screen bg-background flex flex-col">
      <Navigation />
      
      <main className="flex-1 pt-24 pb-12">
        <div className="container mx-auto px-4 max-w-6xl">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="mb-8"
          >
            <h1 className="text-4xl font-bold mb-2 bg-gradient-to-r from-primary via-secondary to-accent bg-clip-text text-transparent">
              API Reference
            </h1>
            <p className="text-muted-foreground">
              Technical documentation for Empire Nexus API
            </p>
          </motion.div>

          {/* Authentication */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="mb-8"
          >
            <Card className="border-primary/20">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Key className="h-5 w-5 text-primary" />
                  Authentication
                </CardTitle>
                <CardDescription>
                  All API requests require authentication using Bearer tokens
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="bg-muted p-4 rounded-lg font-mono text-sm">
                  <div className="text-muted-foreground mb-2">Example Request:</div>
                  <code className="text-foreground">
                    Authorization: Bearer YOUR_API_TOKEN
                  </code>
                </div>
              </CardContent>
            </Card>
          </motion.div>

          {/* Endpoints */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="mb-8"
          >
            <h2 className="text-2xl font-bold mb-4 flex items-center gap-2">
              <Code className="h-6 w-6 text-accent" />
              Available Endpoints
            </h2>
            <div className="space-y-4">
              {endpoints.map((endpoint, index) => (
                <motion.div
                  key={`${endpoint.method}-${endpoint.path}`}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.3 + index * 0.05 }}
                >
                  <Card className="border-border hover:border-primary/50 transition-colors">
                    <CardHeader>
                      <div className="flex items-start justify-between">
                        <div className="flex-1">
                          <div className="flex items-center gap-3 mb-2">
                            <Badge 
                              variant={endpoint.method === "GET" ? "default" : "secondary"}
                              className="font-mono"
                            >
                              {endpoint.method}
                            </Badge>
                            <code className="text-sm font-mono text-foreground">
                              {endpoint.path}
                            </code>
                          </div>
                          <CardDescription>{endpoint.description}</CardDescription>
                        </div>
                      </div>
                    </CardHeader>
                    <CardContent>
                      <div className="flex gap-4 text-sm">
                        <div className="flex items-center gap-2">
                          <Lock className="h-4 w-4 text-muted-foreground" />
                          <span className="text-muted-foreground">Auth:</span>
                          <span className="font-medium">{endpoint.auth}</span>
                        </div>
                        <div className="flex items-center gap-2">
                          <Zap className="h-4 w-4 text-muted-foreground" />
                          <span className="text-muted-foreground">Tier:</span>
                          <span className="font-medium">{endpoint.tier}</span>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* Rate Limits */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5 }}
          >
            <Card>
              <CardHeader>
                <CardTitle>Rate Limits</CardTitle>
                <CardDescription>
                  API usage limits by membership tier
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-2">
                  <div className="flex justify-between p-3 bg-muted rounded-lg">
                    <span className="font-medium">Spectator</span>
                    <span className="text-muted-foreground">100 requests/hour</span>
                  </div>
                  <div className="flex justify-between p-3 bg-muted rounded-lg">
                    <span className="font-medium">Nexus Member</span>
                    <span className="text-muted-foreground">1,000 requests/hour</span>
                  </div>
                  <div className="flex justify-between p-3 bg-muted rounded-lg">
                    <span className="font-medium">Patron</span>
                    <span className="text-muted-foreground">Unlimited</span>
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

export default ApiReference;