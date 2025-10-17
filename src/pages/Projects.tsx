import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import { useAuth } from "@/hooks/useAuth";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import UploadDialog from "@/components/UploadDialog";
import { 
  Folder, 
  Plus, 
  Search, 
  Filter, 
  Star, 
  Clock, 
  Loader2,
  Upload,
  FileText,
  Image,
  Video,
  Music,
  Code,
  MoreHorizontal
} from "lucide-react";
import { useToast } from "@/hooks/use-toast";

// Project categories
const categories = [
  { id: "all", name: "All Projects" },
  { id: "design", name: "Design", icon: Image },
  { id: "development", name: "Development", icon: Code },
  { id: "marketing", name: "Marketing", icon: FileText },
  { id: "video", name: "Video", icon: Video },
  { id: "audio", name: "Audio", icon: Music },
];

// Sample projects data
const sampleProjects = [
  {
    id: "proj-1",
    title: "Empire Website Redesign",
    description: "Complete redesign of the Empire's main website with new branding.",
    category: "design",
    thumbnail: "https://placehold.co/600x400/3b82f6/ffffff?text=Website+Redesign",
    created: "2023-10-15",
    starred: true,
  },
  {
    id: "proj-2",
    title: "Mobile App Development",
    description: "Native mobile application for Empire members.",
    category: "development",
    thumbnail: "https://placehold.co/600x400/8b5cf6/ffffff?text=Mobile+App",
    created: "2023-09-22",
    starred: false,
  },
  {
    id: "proj-3",
    title: "Q4 Marketing Campaign",
    description: "End of year marketing campaign for new member acquisition.",
    category: "marketing",
    thumbnail: "https://placehold.co/600x400/ec4899/ffffff?text=Marketing",
    created: "2023-11-01",
    starred: true,
  },
  {
    id: "proj-4",
    title: "Product Demo Video",
    description: "Promotional video showcasing new Empire features.",
    category: "video",
    thumbnail: "https://placehold.co/600x400/f97316/ffffff?text=Video",
    created: "2023-10-05",
    starred: false,
  },
  {
    id: "proj-5",
    title: "Podcast Series",
    description: "Weekly podcast series featuring Empire success stories.",
    category: "audio",
    thumbnail: "https://placehold.co/600x400/14b8a6/ffffff?text=Podcast",
    created: "2023-08-30",
    starred: false,
  },
];

const Projects = () => {
  const { user, tier, loading } = useAuth();
  const navigate = useNavigate();
  const { toast } = useToast();
  const [activeCategory, setActiveCategory] = useState("all");
  const [searchQuery, setSearchQuery] = useState("");
  const [projects, setProjects] = useState(sampleProjects);
  const [isUploading, setIsUploading] = useState(false);
  const [uploadDialogOpen, setUploadDialogOpen] = useState(false);

  // Filter projects based on active category and search query
  const filteredProjects = projects.filter(project => {
    const matchesCategory = activeCategory === "all" || project.category === activeCategory;
    const matchesSearch = project.title.toLowerCase().includes(searchQuery.toLowerCase()) || 
                          project.description.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  const handleUpload = () => {
    setUploadDialogOpen(true);
  };

  const handleCreateProject = () => {
    const newProject = {
      id: `proj-${projects.length + 1}`,
      title: "New Project",
      description: "Project description goes here.",
      category: activeCategory === "all" ? "development" : activeCategory,
      thumbnail: `https://placehold.co/600x400/10b981/ffffff?text=New+Project`,
      created: new Date().toISOString().split('T')[0],
      starred: false,
    };
    
    setProjects([newProject, ...projects]);
    
    toast({
      title: "Project Created",
      description: "Your new project has been created successfully.",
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
        <div className="container mx-auto px-4">
          {/* Header */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="mb-8"
          >
            <h1 className="text-4xl font-bold mb-2 bg-gradient-to-r from-primary via-secondary to-accent bg-clip-text text-transparent">
              Projects
            </h1>
            <p className="text-muted-foreground">Manage and organize your Empire projects</p>
          </motion.div>

          {/* Actions Bar */}
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4 mb-8">
            <div className="relative w-full sm:w-auto flex-1 max-w-md">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground h-4 w-4" />
              <Input 
                placeholder="Search projects..." 
                className="pl-10"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
            </div>
            <div className="flex items-center gap-3 w-full sm:w-auto">
              <Button 
                variant="outline" 
                size="sm"
                className="flex items-center gap-2"
                onClick={handleUpload}
                disabled={isUploading}
              >
                {isUploading ? (
                  <Loader2 className="h-4 w-4 animate-spin" />
                ) : (
                  <Upload className="h-4 w-4" />
                )}
                Upload
              </Button>
              <Button 
                variant="default" 
                size="sm"
                className="flex items-center gap-2"
                onClick={handleCreateProject}
              >
                <Plus className="h-4 w-4" />
                New Project
              </Button>
            </div>
          </div>

          {/* Categories */}
          <Tabs 
            defaultValue="all" 
            value={activeCategory}
            onValueChange={setActiveCategory}
            className="mb-8"
          >
            <TabsList className="grid grid-cols-3 md:grid-cols-6 mb-4">
              {categories.map(category => (
                <TabsTrigger 
                  key={category.id} 
                  value={category.id}
                  className="flex items-center gap-2"
                >
                  {category.icon && <category.icon className="h-4 w-4" />}
                  {category.name}
                </TabsTrigger>
              ))}
            </TabsList>
          </Tabs>

          {/* Projects Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredProjects.length > 0 ? (
              filteredProjects.map(project => (
                <motion.div
                  key={project.id}
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.2 }}
                >
                  <Card className="overflow-hidden h-full border-primary/10 hover:border-primary/30 transition-all duration-300">
                    <div className="aspect-video relative overflow-hidden">
                      <img 
                        src={project.thumbnail} 
                        alt={project.title}
                        className="w-full h-full object-cover transition-transform duration-500 hover:scale-105"
                      />
                      {project.starred && (
                        <div className="absolute top-2 right-2">
                          <Badge variant="secondary" className="bg-secondary text-secondary-foreground">
                            <Star className="h-3 w-3 mr-1 fill-current" />
                            Starred
                          </Badge>
                        </div>
                      )}
                    </div>
                    <CardHeader className="pb-2">
                      <CardTitle className="text-xl">{project.title}</CardTitle>
                      <CardDescription>{project.description}</CardDescription>
                    </CardHeader>
                    <CardFooter className="pt-2 flex items-center justify-between">
                      <div className="flex items-center text-xs text-muted-foreground">
                        <Clock className="h-3 w-3 mr-1" />
                        {project.created}
                      </div>
                      <Button variant="ghost" size="sm" className="h-8 w-8 p-0">
                        <MoreHorizontal className="h-4 w-4" />
                      </Button>
                    </CardFooter>
                  </Card>
                </motion.div>
              ))
            ) : (
              <div className="col-span-full flex flex-col items-center justify-center py-12 text-center">
                <Folder className="h-16 w-16 text-muted-foreground/30 mb-4" />
                <h3 className="text-xl font-medium mb-2">No projects found</h3>
                <p className="text-muted-foreground mb-6">
                  {searchQuery ? "Try a different search term" : "Create your first project to get started"}
                </p>
                <Button onClick={handleCreateProject}>
                  <Plus className="h-4 w-4 mr-2" />
                  Create Project
                </Button>
              </div>
            )}
          </div>
        </div>
      </main>
      
      <Footer />
      
      {/* Upload Dialog */}
      <UploadDialog 
        open={uploadDialogOpen} 
        onOpenChange={setUploadDialogOpen}
        onComplete={() => {
          toast({
            title: "Files Uploaded",
            description: "Your files have been uploaded successfully.",
          });
        }}
      />
    </div>
  );
};

export default Projects;