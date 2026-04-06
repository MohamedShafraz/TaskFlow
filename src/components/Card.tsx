import { ReactNode } from "react";

interface CardProps {
  children: ReactNode;
  className?: string;
  hover?: boolean;
}

export function Card({ children, className = "", hover = false }: CardProps) {
  return (
    <div
      className={`bg-gradient-to-br from-slate-800/50 to-slate-700/50 rounded-xl border border-slate-700 p-6 backdrop-blur-sm ${
        hover
          ? "transition-all duration-300 hover:border-purple-500/50 hover:shadow-lg hover:shadow-purple-500/20 hover:scale-[1.02]"
          : ""
      } ${className}`}
    >
      {children}
    </div>
  );
}
