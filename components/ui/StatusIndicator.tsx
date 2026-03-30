import { cn } from "@/lib/utils";
import type { UserStatus } from "@/types";

interface StatusIndicatorProps {
  status: UserStatus;
  size?: "sm" | "md" | "lg";
  showLabel?: boolean;
  className?: string;
}

export function StatusIndicator({
  status,
  size = "md",
  showLabel = false,
  className,
}: StatusIndicatorProps) {
  const statusConfig = {
    online: {
      color: "bg-emerald-500",
      label: "Online",
      pulse: true,
    },
    away: {
      color: "bg-amber-500",
      label: "Away",
      pulse: false,
    },
    busy: {
      color: "bg-rose-500",
      label: "Busy",
      pulse: false,
    },
    offline: {
      color: "bg-space-500",
      label: "Offline",
      pulse: false,
    },
  };

  const config = statusConfig[status];
  const sizeClasses = {
    sm: "w-2 h-2",
    md: "w-3 h-3",
    lg: "w-4 h-4",
  };

  return (
    <div className={cn("flex items-center gap-2", className)}>
      <span
        className={cn(
          "rounded-full",
          config.color,
          sizeClasses[size],
          config.pulse && "animate-pulse"
        )}
      />
      {showLabel && (
        <span className="text-sm text-space-300">{config.label}</span>
      )}
    </div>
  );
}
