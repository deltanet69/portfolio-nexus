import { cn } from "@/lib/utils";
import * as React from "react";

export const BentoGrid = ({
  className,
  children,
}: {
  className?: string;
  children?: React.ReactNode;
}) => {
  return (
    <div
      className={cn(
        "grid md:auto-rows-[18rem] grid-cols-1 md:grid-cols-3 gap-6 max-w-7xl mx-auto",
        className
      )}
    >
      {children}
    </div>
  );
};

export const BentoGridItem = ({
  className,
  title,
  description,
  header,
  icon,
}: {
  className?: string;
  title?: string | React.ReactNode;
  description?: string | React.ReactNode;
  header?: React.ReactNode;
  icon?: React.ReactNode;
}) => {
  return (
    <div
      className={cn(
        "row-span-1 rounded-3xl group/bento hover:shadow-2xl transition duration-500 shadow-none p-6 bg-[#111111] border border-white/5 justify-between flex flex-col space-y-4 hover:border-[#C2FF41]/50 hover:bg-white/5",
        className
      )}
    >
      {header && <div className="flex flex-1 w-full h-full min-h-[6rem] rounded-xl">{header}</div>}
      <div className="group-hover/bento:translate-x-2 transition duration-500 flex flex-col justify-end">
        {icon}
        <div className="font-bold text-white mb-2 mt-4 text-xl">
          {title}
        </div>
        <div className="font-normal text-neutral-400 text-sm leading-relaxed">
          {description}
        </div>
      </div>
    </div>
  );
};
