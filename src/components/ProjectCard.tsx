import { motion } from "framer-motion";
import { useNavigate } from "react-router-dom";
import { Card, CardContent, CardFooter, CardHeader } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import ProjectStatusBadge from "./ProjectStatusBadge";
import { DollarSign, ExternalLink, Lock } from "lucide-react";
import { useAuth } from "@/hooks/useAuth";

type Project = {
  id: string;
  title: string;
  description: string | null;
  status: string;
  image_url: string | null;
  price: number | null;
  progress: number;
  features: string[];
  technologies: string[];
  preview_url: string | null;
};

interface ProjectCardProps {
  project: Project;
}

const ProjectCard = ({ project }: ProjectCardProps) => {
  const { tier } = useAuth();
  const navigate = useNavigate();
  const isSpectator = tier === 'spectator' || !tier;

  return (
    <motion.div
      variants={{
        hidden: { opacity: 0, y: 20 },
        visible: { opacity: 1, y: 0 },
      }}
      whileHover={{ y: -8, transition: { duration: 0.2 } }}
      className="group"
    >
      <Card className="h-full bg-card border-border hover:border-primary/50 transition-all shadow-card hover:shadow-elegant overflow-hidden">
        <div className="relative h-48 bg-gradient-to-br from-primary/20 via-secondary/20 to-accent/20 overflow-hidden">
          {project.image_url ? (
            <img
              src={project.image_url}
              alt={project.title}
              className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
            />
          ) : (
            <div className="w-full h-full flex items-center justify-center text-4xl font-bold text-primary/30">
              {project.title.charAt(0)}
            </div>
          )}
          <div className="absolute top-2 right-2">
            <ProjectStatusBadge status={project.status as any} />
          </div>
        </div>

        <CardHeader>
          <div className="flex items-start justify-between gap-2">
            <h3 className="text-xl font-bold line-clamp-2 group-hover:text-primary transition-colors">
              {project.title}
            </h3>
            {!isSpectator && project.price && (
              <div className="flex items-center gap-1 text-primary font-bold text-lg shrink-0">
                <DollarSign className="h-4 w-4" />
                {project.price}
              </div>
            )}
          </div>
        </CardHeader>

        <CardContent className="space-y-4">
          <p className="text-sm text-muted-foreground line-clamp-2">
            {project.description || "No description available"}
          </p>

          {project.progress > 0 && (
            <div className="space-y-2">
              <div className="flex justify-between text-sm">
                <span className="text-muted-foreground">Progress</span>
                <span className="text-primary font-semibold">{project.progress}%</span>
              </div>
              <Progress value={project.progress} className="h-2" />
            </div>
          )}

          {project.technologies && project.technologies.length > 0 && (
            <div className="flex flex-wrap gap-1.5">
              {project.technologies.slice(0, 3).map((tech, index) => (
                <Badge key={index} variant="secondary" className="text-xs">
                  {tech}
                </Badge>
              ))}
              {project.technologies.length > 3 && (
                <Badge variant="secondary" className="text-xs">
                  +{project.technologies.length - 3}
                </Badge>
              )}
            </div>
          )}
        </CardContent>

        <CardFooter className="flex flex-col gap-3">
          {isSpectator ? (
            <div className="w-full space-y-3">
              <div className="bg-muted/50 backdrop-blur-sm border border-primary/20 rounded-lg p-4 text-center">
                <Lock className="h-8 w-8 mx-auto mb-2 text-primary" />
                <p className="text-sm font-semibold text-primary mb-1">
                  Pricing Available to Members
                </p>
                <p className="text-xs text-muted-foreground">
                  Unlock full access to view pricing and acquire premium systems
                </p>
              </div>
              <Button 
                className="w-full bg-gradient-to-r from-primary via-secondary to-accent text-primary-foreground hover:opacity-90 shadow-glow"
                onClick={() => navigate("/auth")}
              >
                Upgrade to Nexus Member
              </Button>
            </div>
          ) : (
            <>
              {project.price && (
                <Button className="w-full bg-primary text-primary-foreground hover:bg-primary/90">
                  Acquire System - ${project.price}
                </Button>
              )}
              {project.preview_url && (
                <a
                  href={project.preview_url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-center gap-2 text-sm text-primary hover:underline w-full"
                >
                  <ExternalLink className="h-4 w-4" />
                  View Live Demo
                </a>
              )}
            </>
          )}
        </CardFooter>
      </Card>
    </motion.div>
  );
};

export default ProjectCard;
