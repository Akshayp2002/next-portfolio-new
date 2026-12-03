import React from "react";
import { useSortable } from "@dnd-kit/sortable";

export function SortableItem({
    id,
    className = "",
    children,
    disabled = false,
    entranceDelayMs,
}: {
    id: string;
    className?: string;
    children: React.ReactNode;
    disabled?: boolean;
    entranceDelayMs?: number;
}) {
    const { attributes, listeners, setNodeRef, isDragging } = useSortable({ id, disabled });

    if (isDragging) {
        return (
            <div
                ref={setNodeRef}
                data-tile-id={id}
                className={`relative rounded-4xl bg-white/60 dark:bg-zinc-800/40 transition-opacity duration-200 ${className}`}
            >
                <div className="opacity-0 pointer-events-none w-full h-full">
                    {children}
                </div>
            </div>
        );
    }

    return (
        <div
            ref={setNodeRef}
            data-tile-id={id}
            {...(!disabled ? attributes : {})}
            {...(!disabled ? listeners : {})}
            className={`
                ${!disabled ? "touch-none cursor-grab active:cursor-grabbing" : ""}
                relative outline-none rounded-4xl
                ${className}
            `}
        >
            <div
                className={`w-full h-full rounded-4xl pointer-events-auto ${entranceDelayMs !== undefined ? "bento-card-enter" : ""}`}
                style={entranceDelayMs !== undefined ? { animationDelay: `${entranceDelayMs}ms` } : undefined}
                onAnimationEnd={(e) => {
                    e.currentTarget.classList.remove("bento-card-enter");
                    e.currentTarget.style.animationDelay = "";
                }}
            >
                {children}
            </div>
        </div>
    );
}
