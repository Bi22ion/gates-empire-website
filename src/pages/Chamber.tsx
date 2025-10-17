import { motion } from "framer-motion";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { Sparkles } from "lucide-react";

const Chamber = () => {
  return (
    <div className="min-h-screen bg-background">
      <Navigation />
      
      {/* Hero Section */}
      <section className="relative pt-32 pb-20 overflow-hidden">
        {/* Animated Background */}
        <div className="absolute inset-0 bg-gradient-radial from-primary/10 via-transparent to-transparent opacity-50" />
        
        <div className="container mx-auto px-4 relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center max-w-4xl mx-auto"
          >
            <h1 className="text-6xl md:text-7xl font-bold mb-6 bg-gradient-to-r from-primary via-secondary to-accent bg-clip-text text-transparent">
              THE SENTINEL SYSTEMS
            </h1>
            <p className="text-xl text-muted-foreground mb-8">
              Engineering the Impossible: Architected for Scale
            </p>
            <Button
              size="lg"
              className="bg-primary text-primary-foreground hover:bg-primary/90 shadow-glow"
            >
              <Sparkles className="mr-2 h-5 w-5" />
              Initiate Consultation
            </Button>
          </motion.div>
        </div>
      </section>

      {/* Systems Showcase */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="grid gap-12">
            {/* Sentinel System Alpha */}
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="bg-card border border-border rounded-lg p-8 shadow-card hover:shadow-elegant transition-shadow"
            >
              <h2 className="text-3xl font-bold mb-4 text-primary">
                Sentinel System Alpha: The Hyper-Scale Data Engine
              </h2>
              <p className="text-muted-foreground mb-6">
                Unmatched speed and resilience for high-volume, real-time data processing.
                Addressing enterprise concerns regarding latency and data integrity at massive scale.
              </p>
              <div className="grid md:grid-cols-3 gap-4">
                <div className="bg-background/50 p-4 rounded-lg border border-primary/20">
                  <div className="text-2xl font-bold text-primary mb-2">98.7%</div>
                  <div className="text-sm text-muted-foreground">Latency Reduction</div>
                </div>
                <div className="bg-background/50 p-4 rounded-lg border border-secondary/20">
                  <div className="text-2xl font-bold text-secondary mb-2">∞</div>
                  <div className="text-sm text-muted-foreground">Horizontal Scale</div>
                </div>
                <div className="bg-background/50 p-4 rounded-lg border border-accent/20">
                  <div className="text-2xl font-bold text-accent mb-2">24/7</div>
                  <div className="text-sm text-muted-foreground">Guaranteed Uptime</div>
                </div>
              </div>
            </motion.div>

            {/* Sentinel System Beta */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="bg-card border border-border rounded-lg p-8 shadow-card hover:shadow-elegant transition-shadow"
            >
              <h2 className="text-3xl font-bold mb-4 text-secondary">
                Sentinel System Beta: The Adaptive ML Intelligence Framework
              </h2>
              <p className="text-muted-foreground mb-6">
                End-to-end framework for deploying and managing self-optimizing Machine Learning models
                in production environments.
              </p>
              <div className="grid md:grid-cols-3 gap-4">
                <div className="bg-background/50 p-4 rounded-lg border border-primary/20">
                  <div className="text-2xl font-bold text-primary mb-2">99.9%</div>
                  <div className="text-sm text-muted-foreground">Prediction Accuracy</div>
                </div>
                <div className="bg-background/50 p-4 rounded-lg border border-secondary/20">
                  <div className="text-2xl font-bold text-secondary mb-2">90%</div>
                  <div className="text-sm text-muted-foreground">Maintenance Reduction</div>
                </div>
                <div className="bg-background/50 p-4 rounded-lg border border-accent/20">
                  <div className="text-2xl font-bold text-accent mb-2">Auto</div>
                  <div className="text-sm text-muted-foreground">Model Retraining</div>
                </div>
              </div>
            </motion.div>

            {/* Sentinel System Gamma */}
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="bg-card border border-border rounded-lg p-8 shadow-card hover:shadow-elegant transition-shadow"
            >
              <h2 className="text-3xl font-bold mb-4 text-accent">
                Sentinel System Gamma: The Global Compliance Matrix
              </h2>
              <p className="text-muted-foreground mb-6">
                Architecture for deploying and managing sovereign data applications across fragmented
                global regulatory and cloud environments.
              </p>
              <div className="grid md:grid-cols-3 gap-4">
                <div className="bg-background/50 p-4 rounded-lg border border-primary/20">
                  <div className="text-2xl font-bold text-primary mb-2">3 Days</div>
                  <div className="text-sm text-muted-foreground">Deploy Time</div>
                </div>
                <div className="bg-background/50 p-4 rounded-lg border border-secondary/20">
                  <div className="text-2xl font-bold text-secondary mb-2">100%</div>
                  <div className="text-sm text-muted-foreground">Compliance</div>
                </div>
                <div className="bg-background/50 p-4 rounded-lg border border-accent/20">
                  <div className="text-2xl font-bold text-accent mb-2">Multi</div>
                  <div className="text-sm text-muted-foreground">Cloud Support</div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-b from-transparent to-primary/10">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="max-w-2xl mx-auto text-center"
          >
            <h2 className="text-4xl font-bold mb-4">Ready to Transform Your Enterprise?</h2>
            <p className="text-muted-foreground mb-8">
              Access Our Architects: Limited Availability
            </p>
            <Button
              size="lg"
              className="bg-primary text-primary-foreground hover:bg-primary/90 shadow-glow"
            >
              Secure Enterprise Engagement
            </Button>
          </motion.div>
        </div>
      </section>
      
      <Footer />
    </div>
  );
};

export default Chamber;
