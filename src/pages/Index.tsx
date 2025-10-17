import { motion } from "framer-motion";
import { useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { ArrowRight, Sparkles, Zap, Globe } from "lucide-react";
import logo from "@/assets/billgates-logo.jpg";
import Footer from "@/components/Footer";

const Index = () => {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-background overflow-hidden">
      <div className="fixed inset-0 bg-gradient-radial from-primary/10 via-transparent to-transparent opacity-50" />
      
      <div className="relative z-10">
        <section className="min-h-screen flex flex-col items-center justify-center px-4">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8 }}
            className="text-center max-w-5xl mx-auto"
          >
            <motion.div
              initial={{ y: -20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.2 }}
              className="mb-8"
            >
              <img
                src={logo}
                alt="Billgates Empire"
                className="w-32 h-32 mx-auto rounded-full ring-4 ring-primary/50 shadow-glow"
              />
            </motion.div>

            <motion.h1
              initial={{ y: 20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.3 }}
              className="text-6xl md:text-8xl font-bold mb-6 bg-gradient-to-r from-primary via-secondary to-accent bg-clip-text text-transparent"
            >
              THE BILLGATES EMPIRE
            </motion.h1>

            <motion.p
              initial={{ y: 20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.4 }}
              className="text-xl md:text-2xl text-muted-foreground mb-12 max-w-3xl mx-auto"
            >
              A Global Digital Solutions Marketplace and Showcase of Engineering Excellence
            </motion.p>

            <motion.div
              initial={{ y: 20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.5 }}
              className="flex flex-wrap gap-4 justify-center"
            >
              <Button
                size="lg"
                onClick={() => navigate("/chamber")}
                className="bg-primary text-primary-foreground hover:bg-primary/90 shadow-glow group"
              >
                <Sparkles className="mr-2 h-5 w-5 group-hover:animate-pulse" />
                Explore The Chamber
                <ArrowRight className="ml-2 h-5 w-5 group-hover:translate-x-1 transition-transform" />
              </Button>
              <Button
                size="lg"
                variant="outline"
                onClick={() => navigate("/products")}
                className="border-primary/50 hover:bg-primary/10"
              >
                Browse Products
              </Button>
            </motion.div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6 }}
            className="mt-24 grid grid-cols-1 md:grid-cols-3 gap-6 max-w-5xl mx-auto"
          >
            <div className="bg-card/50 backdrop-blur-sm border border-border rounded-lg p-6 hover:border-primary/50 transition-all shadow-card hover:shadow-elegant">
              <Zap className="h-8 w-8 text-primary mb-4" />
              <h3 className="text-xl font-bold mb-2">Lightning Fast</h3>
              <p className="text-muted-foreground text-sm">
                Enterprise-grade performance with sub-second response times
              </p>
            </div>

            <div className="bg-card/50 backdrop-blur-sm border border-border rounded-lg p-6 hover:border-secondary/50 transition-all shadow-card hover:shadow-elegant">
              <Globe className="h-8 w-8 text-secondary mb-4" />
              <h3 className="text-xl font-bold mb-2">Global Scale</h3>
              <p className="text-muted-foreground text-sm">
                Built for worldwide deployment with multi-region support
              </p>
            </div>

            <div className="bg-card/50 backdrop-blur-sm border border-border rounded-lg p-6 hover:border-accent/50 transition-all shadow-card hover:shadow-elegant">
              <Sparkles className="h-8 w-8 text-accent mb-4" />
              <h3 className="text-xl font-bold mb-2">AI-Powered</h3>
              <p className="text-muted-foreground text-sm">
                Intelligent systems leveraging cutting-edge machine learning
              </p>
            </div>
          </motion.div>
        </section>
      </div>
      <Footer />
    </div>
  );
};

export default Index;
