import { motion } from "framer-motion";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import { Card } from "@/components/ui/card";
import { Github, Linkedin, Mail } from "lucide-react";
import logo from "@/assets/billgates-logo.jpg";

const About = () => {
  const skills = [
    { name: "React & Next.js", level: 95 },
    { name: "Node.js & Backend", level: 90 },
    { name: "PostgreSQL & Databases", level: 88 },
    { name: "Cloud Architecture", level: 92 },
    { name: "AI/ML Integration", level: 85 },
    { name: "System Design", level: 93 },
  ];

  return (
    <div className="min-h-screen bg-background">
      <Navigation />

      <div className="pt-24 pb-12">
        <div className="container mx-auto px-4 max-w-4xl">
          {/* Hero */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center mb-16"
          >
            <motion.img
              src={logo}
              alt="Billgates"
              className="w-32 h-32 rounded-full mx-auto mb-6 ring-4 ring-primary/50 shadow-glow"
              whileHover={{ scale: 1.05, rotate: 5 }}
            />
            <h1 className="text-5xl font-bold mb-4 bg-gradient-to-r from-primary via-secondary to-accent bg-clip-text text-transparent">
              The Architect
            </h1>
            <p className="text-xl text-muted-foreground">
              Building Tomorrow's Digital Infrastructure, Today
            </p>
          </motion.div>

          {/* Origin Story */}
          <motion.section
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="mb-16"
          >
            <Card className="bg-card border-border p-8 shadow-card">
              <h2 className="text-3xl font-bold mb-6 text-primary">
                The Genesis of The Empire
              </h2>
              <div className="space-y-4 text-muted-foreground">
                <p>
                  Every empire begins with a vision—a singular moment when possibility
                  transforms into purpose. The Billgates Empire was forged from a
                  relentless pursuit of excellence in digital engineering and an
                  unwavering commitment to pushing the boundaries of what's possible.
                </p>
                <p>
                  With years of experience architecting enterprise-scale systems, I've
                  witnessed firsthand the challenges organizations face in navigating
                  the complex landscape of modern technology. This experience crystallized
                  into a mission: to create sophisticated, scalable solutions that don't
                  just solve today's problems, but anticipate tomorrow's challenges.
                </p>
                <p>
                  The Empire represents more than a portfolio—it's a testament to the
                  belief that exceptional software is both an art and a science, requiring
                  equal parts creativity, precision, and vision.
                </p>
              </div>
            </Card>
          </motion.section>

          {/* Skills Showcase */}
          <motion.section
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="mb-16"
          >
            <h2 className="text-3xl font-bold mb-8 text-center">Mastery Domains</h2>
            <Card className="bg-card border-border p-8 shadow-card">
              <div className="space-y-6">
                {skills.map((skill, index) => (
                  <motion.div
                    key={skill.name}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.4 + index * 0.1 }}
                  >
                    <div className="flex justify-between mb-2">
                      <span className="font-semibold">{skill.name}</span>
                      <span className="text-primary">{skill.level}%</span>
                    </div>
                    <div className="h-3 bg-muted rounded-full overflow-hidden">
                      <motion.div
                        className="h-full bg-gradient-to-r from-primary via-secondary to-accent"
                        initial={{ width: 0 }}
                        animate={{ width: `${skill.level}%` }}
                        transition={{ delay: 0.5 + index * 0.1, duration: 1 }}
                      />
                    </div>
                  </motion.div>
                ))}
              </div>
            </Card>
          </motion.section>

          {/* Mission & Values */}
          <motion.section
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6 }}
            className="mb-16"
          >
            <h2 className="text-3xl font-bold mb-8 text-center">
              Mission & Core Values
            </h2>
            <div className="grid md:grid-cols-3 gap-6">
              <Card className="bg-card border-border p-6 shadow-card hover:shadow-elegant transition-shadow">
                <div className="text-primary text-2xl mb-3">🎯</div>
                <h3 className="font-bold mb-2">Excellence</h3>
                <p className="text-sm text-muted-foreground">
                  Uncompromising quality in every line of code, every design decision,
                  and every client interaction.
                </p>
              </Card>
              <Card className="bg-card border-border p-6 shadow-card hover:shadow-elegant transition-shadow">
                <div className="text-secondary text-2xl mb-3">🚀</div>
                <h3 className="font-bold mb-2">Innovation</h3>
                <p className="text-sm text-muted-foreground">
                  Constantly exploring cutting-edge technologies to deliver solutions
                  that are ahead of the curve.
                </p>
              </Card>
              <Card className="bg-card border-border p-6 shadow-card hover:shadow-elegant transition-shadow">
                <div className="text-accent text-2xl mb-3">🤝</div>
                <h3 className="font-bold mb-2">Partnership</h3>
                <p className="text-sm text-muted-foreground">
                  Building lasting relationships through transparency, reliability,
                  and shared success.
                </p>
              </Card>
            </div>
          </motion.section>

          {/* Contact */}
          <motion.section
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.7 }}
            className="text-center"
          >
            <Card className="bg-card border-border p-8 shadow-card">
              <h2 className="text-2xl font-bold mb-6">Let's Build Together</h2>
              <div className="flex justify-center gap-6">
                <a
                  href="mailto:contact@billgatesempire.com"
                  className="flex items-center gap-2 text-muted-foreground hover:text-primary transition-colors"
                >
                  <Mail className="h-5 w-5" />
                  <span>Email</span>
                </a>
                <a
                  href="https://github.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 text-muted-foreground hover:text-primary transition-colors"
                >
                  <Github className="h-5 w-5" />
                  <span>GitHub</span>
                </a>
                <a
                  href="https://linkedin.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 text-muted-foreground hover:text-primary transition-colors"
                >
                  <Linkedin className="h-5 w-5" />
                  <span>LinkedIn</span>
                </a>
              </div>
            </Card>
          </motion.section>
        </div>
      </div>
      
      <Footer />
    </div>
  );
};

export default About;
