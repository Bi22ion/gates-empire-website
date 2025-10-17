import { motion } from "framer-motion";

type ProjectStatus =
  | "in-progress"
  | "planning"
  | "testing"
  | "completed"
  | "for-sale"
  | "booked"
  | "sold";

interface ProjectStatusBadgeProps {
  status: ProjectStatus;
}

const ProjectStatusBadge = ({ status }: ProjectStatusBadgeProps) => {
  const getStatusConfig = () => {
    switch (status) {
      case "in-progress":
        return {
          text: "In Progress",
          bgColor: "bg-status-in-progress",
          icon: "🚀",
          pulse: true,
        };
      case "planning":
        return {
          text: "Planning",
          bgColor: "bg-status-planning",
          icon: "📋",
          pulse: false,
        };
      case "testing":
        return {
          text: "Testing",
          bgColor: "bg-status-testing",
          icon: "🧪",
          pulse: true,
        };
      case "completed":
        return {
          text: "Completed",
          bgColor: "bg-status-completed",
          icon: "✅",
          pulse: false,
        };
      case "for-sale":
        return {
          text: "For Sale",
          bgColor: "bg-status-for-sale",
          icon: "🏷️",
          pulse: false,
        };
      case "booked":
        return {
          text: "Booked",
          bgColor: "bg-status-booked",
          icon: "🗓️",
          pulse: false,
        };
      case "sold":
        return {
          text: "Sold",
          bgColor: "bg-status-sold",
          icon: "💸",
          pulse: false,
        };
      default:
        return {
          text: "Unknown",
          bgColor: "bg-muted",
          icon: "❓",
          pulse: false,
        };
    }
  };

  const config = getStatusConfig();

  return (
    <motion.div
      className={`inline-flex items-center px-3 py-1 rounded-full text-xs font-semibold ${
        config.bgColor
      } text-foreground ${config.pulse ? "animate-pulse" : ""}`}
      initial={{ scale: 0.8, opacity: 0 }}
      animate={{ scale: 1, opacity: 1 }}
      transition={{ duration: 0.3 }}
    >
      <span className="mr-1.5">{config.icon}</span>
      {config.text}
    </motion.div>
  );
};

export default ProjectStatusBadge;
