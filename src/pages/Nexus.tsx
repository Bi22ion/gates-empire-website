import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import { useAuth } from "@/hooks/useAuth";
import { supabase } from "@/integrations/supabase/client";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Label } from "@/components/ui/label";
import { Briefcase, Lock, DollarSign, Star, Clock } from "lucide-react";
import { toast } from "sonner";
import { motion } from "framer-motion";

const Nexus = () => {
  const { user, tier, loading } = useAuth();
  const navigate = useNavigate();
  const [jobs, setJobs] = useState<any[]>([]);
  const [isCreateDialogOpen, setIsCreateDialogOpen] = useState(false);
  const [newJob, setNewJob] = useState({
    title: "",
    description: "",
    contract_value_usd: "",
    required_skills: ""
  });

  useEffect(() => {
    if (!loading && !user) {
      navigate("/auth");
    }
  }, [user, loading, navigate]);

  useEffect(() => {
    if (user && (tier === 'member' || tier === 'patron')) {
      fetchJobs();
    }
  }, [user, tier]);

  const fetchJobs = async () => {
    const { data, error } = await supabase
      .from("nexus_jobs")
      .select("*")
      .order("created_at", { ascending: false });

    if (!error && data) {
      setJobs(data);
    }
  };

  const createJob = async () => {
    if (!newJob.title || !newJob.description || !newJob.contract_value_usd) {
      toast.error("Please fill in all required fields");
      return;
    }

    const skills = newJob.required_skills.split(",").map(s => s.trim()).filter(Boolean);

    const { error } = await supabase
      .from("nexus_jobs")
      .insert({
        employer_id: user!.id,
        title: newJob.title,
        description: newJob.description,
        contract_value_usd: parseFloat(newJob.contract_value_usd),
        required_skills: skills,
        status: "open"
      });

    if (error) {
      toast.error("Failed to create job");
    } else {
      toast.success("Job posted successfully!");
      setIsCreateDialogOpen(false);
      setNewJob({ title: "", description: "", contract_value_usd: "", required_skills: "" });
      fetchJobs();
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

  // Spectator Lock
  if (tier === 'spectator' || !tier) {
    return (
      <div className="min-h-screen bg-background">
        <Navigation />
        <main className="container mx-auto px-4 pt-24 pb-12">
          <Card className="max-w-2xl mx-auto border-primary/50 bg-gradient-to-br from-primary/10 to-secondary/10">
            <CardHeader className="text-center">
              <Lock className="h-16 w-16 mx-auto mb-4 text-primary" />
              <CardTitle className="text-3xl">The Opportunity Nexus</CardTitle>
              <CardDescription className="text-lg">
                Exclusive B2B Service Marketplace for Nexus Members
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <p className="text-center text-muted-foreground">
                The Nexus is a private, curated marketplace where verified professionals connect for high-value contract work. Access requires Nexus Member status or higher.
              </p>
              <div className="grid gap-4 md:grid-cols-2">
                <div className="p-4 bg-card rounded-lg border">
                  <Briefcase className="h-6 w-6 text-primary mb-2" />
                  <h4 className="font-semibold mb-1">Post & Accept Jobs</h4>
                  <p className="text-sm text-muted-foreground">Connect with skilled professionals</p>
                </div>
                <div className="p-4 bg-card rounded-lg border">
                  <DollarSign className="h-6 w-6 text-primary mb-2" />
                  <h4 className="font-semibold mb-1">Secure Escrow</h4>
                  <p className="text-sm text-muted-foreground">Protected payments for both parties</p>
                </div>
                <div className="p-4 bg-card rounded-lg border">
                  <Star className="h-6 w-6 text-primary mb-2" />
                  <h4 className="font-semibold mb-1">Trust Layer</h4>
                  <p className="text-sm text-muted-foreground">Reputation-based community</p>
                </div>
                <div className="p-4 bg-card rounded-lg border">
                  <Clock className="h-6 w-6 text-primary mb-2" />
                  <h4 className="font-semibold mb-1">Fast Payouts</h4>
                  <p className="text-sm text-muted-foreground">95% direct to service provider</p>
                </div>
              </div>
            </CardContent>
            <CardFooter className="flex-col gap-3">
              <Button 
                onClick={() => navigate("/auth")}
                className="w-full bg-gradient-to-r from-primary via-secondary to-accent text-primary-foreground hover:opacity-90 shadow-glow"
                size="lg"
              >
                Upgrade to Nexus Member
              </Button>
              <p className="text-xs text-center text-muted-foreground">
                Starting at just $9.99/month - Cancel anytime
              </p>
            </CardFooter>
          </Card>
        </main>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      <Navigation />
      <main className="container mx-auto px-4 pt-24 pb-12">
        <div className="mb-8 flex items-center justify-between">
          <div>
            <h1 className="text-4xl font-bold mb-2 bg-gradient-to-r from-primary via-secondary to-accent bg-clip-text text-transparent">
              Opportunity Nexus
            </h1>
            <p className="text-muted-foreground">B2B Service Marketplace</p>
          </div>
          <Dialog open={isCreateDialogOpen} onOpenChange={setIsCreateDialogOpen}>
            <DialogTrigger asChild>
              <Button className="bg-primary">Post a Job</Button>
            </DialogTrigger>
            <DialogContent className="sm:max-w-[525px]">
              <DialogHeader>
                <DialogTitle>Create Job Listing</DialogTitle>
                <DialogDescription>
                  Post a contract opportunity. Funds will be held in escrow until completion.
                </DialogDescription>
              </DialogHeader>
              <div className="grid gap-4 py-4">
                <div className="grid gap-2">
                  <Label htmlFor="title">Job Title *</Label>
                  <Input
                    id="title"
                    value={newJob.title}
                    onChange={(e) => setNewJob({...newJob, title: e.target.value})}
                    placeholder="e.g., Senior React Developer for API Integration"
                  />
                </div>
                <div className="grid gap-2">
                  <Label htmlFor="description">Description *</Label>
                  <Textarea
                    id="description"
                    value={newJob.description}
                    onChange={(e) => setNewJob({...newJob, description: e.target.value})}
                    placeholder="Describe the project scope, deliverables, and requirements..."
                    rows={4}
                  />
                </div>
                <div className="grid gap-2">
                  <Label htmlFor="value">Contract Value (USD) *</Label>
                  <Input
                    id="value"
                    type="number"
                    value={newJob.contract_value_usd}
                    onChange={(e) => setNewJob({...newJob, contract_value_usd: e.target.value})}
                    placeholder="5000.00"
                  />
                </div>
                <div className="grid gap-2">
                  <Label htmlFor="skills">Required Skills (comma-separated)</Label>
                  <Input
                    id="skills"
                    value={newJob.required_skills}
                    onChange={(e) => setNewJob({...newJob, required_skills: e.target.value})}
                    placeholder="React, TypeScript, Node.js"
                  />
                </div>
              </div>
              <DialogFooter>
                <Button variant="outline" onClick={() => setIsCreateDialogOpen(false)}>
                  Cancel
                </Button>
                <Button onClick={createJob}>Post Job</Button>
              </DialogFooter>
            </DialogContent>
          </Dialog>
        </div>

        {jobs.length === 0 ? (
          <Card className="max-w-2xl mx-auto">
            <CardContent className="text-center py-12">
              <Briefcase className="h-16 w-16 mx-auto mb-4 text-muted-foreground opacity-50" />
              <h3 className="text-xl font-semibold mb-2">No Jobs Available</h3>
              <p className="text-muted-foreground mb-4">Be the first to post a contract opportunity</p>
              <Button onClick={() => setIsCreateDialogOpen(true)}>Post a Job</Button>
            </CardContent>
          </Card>
        ) : (
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {jobs.map((job, index) => (
              <motion.div
                key={job.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
              >
                <Card className="h-full hover:border-primary/50 transition-all">
                  <CardHeader>
                    <div className="flex items-start justify-between gap-2">
                      <CardTitle className="line-clamp-2">{job.title}</CardTitle>
                      <Badge variant={
                        job.status === 'open' ? 'default' : 
                        job.status === 'assigned' ? 'secondary' : 
                        job.status === 'complete' ? 'outline' : 'destructive'
                      }>
                        {job.status}
                      </Badge>
                    </div>
                    <CardDescription className="line-clamp-3">
                      {job.description}
                    </CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="flex items-center justify-between mb-3">
                      <span className="text-2xl font-bold text-primary">
                        ${job.contract_value_usd}
                      </span>
                      <span className="text-sm text-muted-foreground">USD</span>
                    </div>
                    {job.required_skills && job.required_skills.length > 0 && (
                      <div className="flex flex-wrap gap-1.5">
                        {job.required_skills.slice(0, 3).map((skill: string, i: number) => (
                          <Badge key={i} variant="secondary" className="text-xs">
                            {skill}
                          </Badge>
                        ))}
                        {job.required_skills.length > 3 && (
                          <Badge variant="secondary" className="text-xs">
                            +{job.required_skills.length - 3}
                          </Badge>
                        )}
                      </div>
                    )}
                  </CardContent>
                  <CardFooter>
                    <Button 
                      className="w-full"
                      disabled={job.status !== 'open' || job.employer_id === user?.id}
                    >
                      {job.employer_id === user?.id ? 'Your Job' : 'Apply'}
                    </Button>
                  </CardFooter>
                </Card>
              </motion.div>
            ))}
          </div>
        )}
      </main>
      
      <Footer />
    </div>
  );
};

export default Nexus;