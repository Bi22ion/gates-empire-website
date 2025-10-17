import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import { useAuth } from "@/hooks/useAuth";
import { supabase } from "@/integrations/supabase/client";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Shield, Users, Briefcase, TrendingUp, AlertTriangle, Database } from "lucide-react";

const Admin = () => {
  const { user, isAdmin, loading } = useAuth();
  const navigate = useNavigate();
  const [stats, setStats] = useState({
    totalUsers: 0,
    spectators: 0,
    members: 0,
    patrons: 0,
    totalJobs: 0,
    activeJobs: 0,
    completedJobs: 0,
    totalRevenue: 0
  });

  useEffect(() => {
    if (!loading && (!user || !isAdmin)) {
      navigate("/");
    }
  }, [user, isAdmin, loading, navigate]);

  useEffect(() => {
    if (isAdmin) {
      fetchAdminStats();
    }
  }, [isAdmin]);

  const fetchAdminStats = async () => {
    // Fetch statistics (simplified for now)
    const { count: totalUsers } = await supabase
      .from("profiles")
      .select("*", { count: 'exact', head: true });

    const { count: spectators } = await supabase
      .from("subscription_tiers")
      .select("*", { count: 'exact', head: true })
      .eq("tier", "spectator");

    const { count: members } = await supabase
      .from("subscription_tiers")
      .select("*", { count: 'exact', head: true })
      .eq("tier", "member");

    const { count: patrons } = await supabase
      .from("subscription_tiers")
      .select("*", { count: 'exact', head: true })
      .eq("tier", "patron");

    const { count: totalJobs } = await supabase
      .from("nexus_jobs")
      .select("*", { count: 'exact', head: true });

    const { count: activeJobs } = await supabase
      .from("nexus_jobs")
      .select("*", { count: 'exact', head: true })
      .in("status", ["open", "assigned", "pending_completion"]);

    const { count: completedJobs } = await supabase
      .from("nexus_jobs")
      .select("*", { count: 'exact', head: true })
      .eq("status", "complete");

    setStats({
      totalUsers: totalUsers || 0,
      spectators: spectators || 0,
      members: members || 0,
      patrons: patrons || 0,
      totalJobs: totalJobs || 0,
      activeJobs: activeJobs || 0,
      completedJobs: completedJobs || 0,
      totalRevenue: 0 // Calculate from completed jobs
    });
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

  return (
    <div className="min-h-screen bg-background">
      <Navigation />
      <main className="container mx-auto px-4 pt-24 pb-12">
        <div className="mb-8">
          <h1 className="text-4xl font-bold mb-2 flex items-center gap-3">
            <Shield className="h-10 w-10 text-primary" />
            Architect Dashboard
          </h1>
          <p className="text-muted-foreground">System governance and oversight</p>
        </div>

        {/* Quick Stats */}
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4 mb-8">
          <Card className="bg-gradient-to-br from-primary/20 to-secondary/20">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Total Users</CardTitle>
              <Users className="h-4 w-4 text-primary" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{stats.totalUsers}</div>
              <p className="text-xs text-muted-foreground">
                {stats.spectators}S / {stats.members}M / {stats.patrons}P
              </p>
            </CardContent>
          </Card>

          <Card className="bg-gradient-to-br from-secondary/20 to-accent/20">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Active Jobs</CardTitle>
              <Briefcase className="h-4 w-4 text-secondary" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{stats.activeJobs}</div>
              <p className="text-xs text-muted-foreground">
                {stats.completedJobs} completed
              </p>
            </CardContent>
          </Card>

          <Card className="bg-gradient-to-br from-accent/20 to-primary/20">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Revenue</CardTitle>
              <TrendingUp className="h-4 w-4 text-accent" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">${stats.totalRevenue}</div>
              <p className="text-xs text-muted-foreground">Platform commission</p>
            </CardContent>
          </Card>

          <Card className="bg-gradient-to-br from-primary/20 to-accent/20">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">System Health</CardTitle>
              <AlertTriangle className="h-4 w-4 text-green-500" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-green-500">Operational</div>
              <p className="text-xs text-muted-foreground">All systems nominal</p>
            </CardContent>
          </Card>
        </div>

        <Tabs defaultValue="users" className="space-y-6">
          <TabsList className="grid w-full grid-cols-5 lg:w-auto">
            <TabsTrigger value="users">Users</TabsTrigger>
            <TabsTrigger value="vendors">Vendors</TabsTrigger>
            <TabsTrigger value="jobs">Jobs</TabsTrigger>
            <TabsTrigger value="roadmap">Roadmap</TabsTrigger>
            <TabsTrigger value="audit">Audit Log</TabsTrigger>
          </TabsList>

          <TabsContent value="users">
            <Card>
              <CardHeader>
                <CardTitle>User Management</CardTitle>
                <CardDescription>Manage user roles and access levels</CardDescription>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground">User management interface coming soon...</p>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="vendors">
            <Card>
              <CardHeader>
                <CardTitle>Vendor Review Hub</CardTitle>
                <CardDescription>Approve or reject vendor applications and products</CardDescription>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground">Vendor management interface coming soon...</p>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="jobs">
            <Card>
              <CardHeader>
                <CardTitle>Nexus Jobs Overview</CardTitle>
                <CardDescription>Monitor contract status and resolve disputes</CardDescription>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground">Jobs management interface coming soon...</p>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="roadmap">
            <Card>
              <CardHeader>
                <CardTitle>Roadmap Management</CardTitle>
                <CardDescription>Add features and track patron voting</CardDescription>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground">Roadmap management interface coming soon...</p>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="audit">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Database className="h-5 w-5" />
                  Audit Log
                </CardTitle>
                <CardDescription>Complete system activity log for compliance</CardDescription>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground">Audit log viewer coming soon...</p>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </main>
      
      <Footer />
    </div>
  );
};

export default Admin;