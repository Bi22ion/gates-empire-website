import { motion } from "framer-motion";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { MessageCircle, Mail, Phone, HelpCircle, Shield, CreditCard } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import { useState } from "react";

const Support = () => {
  const { toast } = useToast();
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: ""
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    toast({
      title: "Support Request Sent",
      description: "We'll get back to you within 24 hours.",
    });
    setFormData({ name: "", email: "", subject: "", message: "" });
  };

  const supportCategories = [
    {
      title: "Virtual Card Support",
      description: "Issues with card activation, KYC, or transactions",
      icon: CreditCard,
      color: "text-primary"
    },
    {
      title: "Account & Security",
      description: "Login problems, password resets, account security",
      icon: Shield,
      color: "text-secondary"
    },
    {
      title: "General Questions",
      description: "Platform features, membership tiers, and general inquiries",
      icon: HelpCircle,
      color: "text-accent"
    }
  ];

  const contactMethods = [
    {
      icon: Mail,
      title: "Email Support",
      value: "support@empirenexus.com",
      description: "Response within 24 hours"
    },
    {
      icon: MessageCircle,
      title: "Live Chat",
      value: "Available for Patrons",
      description: "Instant support during business hours"
    },
    {
      icon: Phone,
      title: "Priority Phone",
      value: "Patron Exclusive",
      description: "Direct line for urgent issues"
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
            className="text-center mb-12"
          >
            <h1 className="text-4xl font-bold mb-4 bg-gradient-to-r from-primary via-secondary to-accent bg-clip-text text-transparent">
              Support Center
            </h1>
            <p className="text-muted-foreground text-lg">
              We're here to help you succeed on the Empire Nexus
            </p>
          </motion.div>

          {/* Support Categories */}
          <div className="grid gap-6 md:grid-cols-3 mb-12">
            {supportCategories.map((category, index) => (
              <motion.div
                key={category.title}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.1 + index * 0.1 }}
              >
                <Card className="h-full border-primary/20 hover:border-primary/50 transition-colors cursor-pointer">
                  <CardHeader>
                    <div className="flex items-center gap-3 mb-2">
                      <div className="p-2 rounded-lg bg-primary/20">
                        <category.icon className={`h-5 w-5 ${category.color}`} />
                      </div>
                      <CardTitle className="text-lg">{category.title}</CardTitle>
                    </div>
                    <CardDescription>{category.description}</CardDescription>
                  </CardHeader>
                </Card>
              </motion.div>
            ))}
          </div>

          <div className="grid gap-8 lg:grid-cols-2">
            {/* Contact Form */}
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.3 }}
            >
              <Card className="border-primary/20">
                <CardHeader>
                  <CardTitle>Send us a Message</CardTitle>
                  <CardDescription>
                    Fill out the form below and we'll respond as soon as possible
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <form onSubmit={handleSubmit} className="space-y-4">
                    <div>
                      <Label htmlFor="name">Name</Label>
                      <Input
                        id="name"
                        value={formData.name}
                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                        placeholder="Your name"
                        required
                      />
                    </div>
                    <div>
                      <Label htmlFor="email">Email</Label>
                      <Input
                        id="email"
                        type="email"
                        value={formData.email}
                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                        placeholder="your.email@example.com"
                        required
                      />
                    </div>
                    <div>
                      <Label htmlFor="subject">Subject</Label>
                      <Input
                        id="subject"
                        value={formData.subject}
                        onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                        placeholder="What do you need help with?"
                        required
                      />
                    </div>
                    <div>
                      <Label htmlFor="message">Message</Label>
                      <Textarea
                        id="message"
                        value={formData.message}
                        onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                        placeholder="Describe your issue in detail..."
                        rows={5}
                        required
                      />
                    </div>
                    <Button type="submit" className="w-full">
                      Send Message
                    </Button>
                  </form>
                </CardContent>
              </Card>
            </motion.div>

            {/* Contact Methods */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.4 }}
              className="space-y-6"
            >
              <Card className="border-primary/20">
                <CardHeader>
                  <CardTitle>Other Ways to Reach Us</CardTitle>
                  <CardDescription>
                    Choose the support channel that works best for you
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  {contactMethods.map((method) => (
                    <div
                      key={method.title}
                      className="flex gap-4 p-4 rounded-lg border border-border hover:border-primary/50 transition-colors"
                    >
                      <div className="p-2 rounded-lg bg-primary/20 h-fit">
                        <method.icon className="h-5 w-5 text-primary" />
                      </div>
                      <div>
                        <div className="font-medium mb-1">{method.title}</div>
                        <div className="text-sm text-muted-foreground mb-1">
                          {method.value}
                        </div>
                        <div className="text-xs text-muted-foreground">
                          {method.description}
                        </div>
                      </div>
                    </div>
                  ))}
                </CardContent>
              </Card>

              <Card className="border-primary/20 bg-gradient-to-br from-primary/5 to-secondary/5">
                <CardHeader>
                  <CardTitle>Frequently Asked Questions</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    <div className="p-3 bg-background rounded-lg">
                      <div className="font-medium mb-1">How do I activate my virtual card?</div>
                      <div className="text-sm text-muted-foreground">
                        After purchase, you'll be redirected to complete KYC verification. Once approved, your card activates automatically.
                      </div>
                    </div>
                    <div className="p-3 bg-background rounded-lg">
                      <div className="font-medium mb-1">When can I redeem loyalty points?</div>
                      <div className="text-sm text-muted-foreground">
                        Points can be redeemed once you reach 1,000 points. Redeemed cash has a 7-day holding period before external withdrawal.
                      </div>
                    </div>
                    <div className="p-3 bg-background rounded-lg">
                      <div className="font-medium mb-1">How do I upgrade my membership?</div>
                      <div className="text-sm text-muted-foreground">
                        Visit your Account page to view available tier upgrades and benefits.
                      </div>
                    </div>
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

export default Support;