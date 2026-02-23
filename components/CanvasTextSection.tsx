"use client";
import { cn } from "@/lib/utils";
import { CanvasText } from "@/components/ui/canvas-text";

export function CanvasTextSection({ className }: { className?: string }) {
    return (
        <div className={cn("flex min-h-full items-center justify-center p-8", className)}>
            <h2
                className={cn(
                    "group relative mx-auto mt-4 max-w-ful text-center text-2xl font-bold tracking-tight text-balance text-neutral-600 sm:text-5xl md:text-2xl xl:text-2xl dark:text-neutral-700",
                )}
            >
                "Portfolio is a collection of your work, that is aa go achievements, and skills that highlights <CanvasText
                    text="Web Design"
                    backgroundClassName="bg-[#FD0001] dark:bg-[#FD0001]"
                    colors={[
                        "rgba(253, 0, 1, 1)",
                        "rgba(253, 0, 1, 0.9)",
                        "rgba(253, 0, 1, 0.8)",
                        "rgba(253, 0, 1, 0.7)",
                        "rgba(253, 0, 1, 0.6)",
                        "rgba(253, 0, 1, 0.5)",
                        "rgba(253, 0, 1, 0.4)",
                        "rgba(253, 0, 1, 0.3)",
                        "rgba(253, 0, 1, 0.2)",
                        "rgba(253, 0, 1, 0.1)",
                    ]}
                    lineGap={4}
                    animationDuration={20}
                /> <br></br>in your is abilities and professional growth."{" "}

            </h2>
        </div>
    );
}
