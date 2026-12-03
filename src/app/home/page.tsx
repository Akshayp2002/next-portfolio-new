"use client";

import { useState, useEffect, useLayoutEffect, useRef } from "react";
import {
    DndContext,
    pointerWithin,
    rectIntersection,
    PointerSensor,
    useSensor,
    useSensors,
    DragStartEvent,
    DragOverEvent,
    MeasuringStrategy,
    DragOverlay,
    defaultDropAnimationSideEffects,
    type CollisionDetection,
    type DropAnimation,
} from "@dnd-kit/core";
import {
    arrayMove,
    SortableContext,
} from "@dnd-kit/sortable";

import { SortableItem } from "@/components/SortableItem";

import IntroTile from "@/components/tiles/home/IntroTile";
import GitHubTile from "@/components/tiles/home/GitHubTile";
import TechStackTile from "@/components/tiles/home/TechStackTile";
import ThemeToggleTile from "@/components/tiles/home/ThemeToggleTile";
import MapTile from "@/components/tiles/home/MapTile";
import SocialTile from "@/components/tiles/home/SocialsTile";
import ProjectDetailsTile from "@/components/tiles/home/ProjectDetailsTile";
import BusinessPreviewTile from "@/components/tiles/home/BusinessPreviewTile";
import ContactTile from "@/components/tiles/home/ContactTile";
import BlogTile from "@/components/tiles/home/BlogTile";
import CelebrationPopup from "@/components/CelebrationPopup";

const TILE_CONFIG: Record<string, { className: string; content: React.ReactNode }> = {
    intro: { className: "md:col-span-2 lg:col-span-2 h-[300px]", content: <IntroTile /> },
    mapView: {
        className: "col-span-1 h-[300px]",
        content: <MapTile />,
    },
    techStack: { className: "col-span-1 row-span-2 h-[616px]", content: <TechStackTile /> },
    themeToggle: { className: "col-span-1 h-[300px]", content: <ThemeToggleTile /> },
    instagram: {
        className: "col-span-1 h-[300px]",
        content: <SocialTile />,
    },
    portrait: {
        className: "col-span-1 row-span-2 h-[616px]",
        content: <ProjectDetailsTile />,
    },
    blog: {
        className: "md:col-span-2 h-[300px]",
        content: <BlogTile />,
    },
    github: { className: "col-span-1 h-[300px]", content: <GitHubTile /> },
    business: {
        className: "md:col-span-2 h-[300px]",
        content: <BusinessPreviewTile />,
    },
    contact: {
        className: "md:col-span-2 h-[300px]",
        content: <ContactTile />,
    },
};

const dropAnimation: DropAnimation = {
    duration: 340,
    easing: "cubic-bezier(0.22, 1, 0.36, 1)",
    sideEffects: defaultDropAnimationSideEffects({
        styles: {
            active: {
                opacity: "0.4",
            },
        },
    }),
};

const noOpStrategy = () => null;

// Pointer-first collision detection prevents mixed-size (1x1, 2x1, 1x2) swap oscillation
const bentoCollisionDetection: CollisionDetection = (args) => {
    const pointerCollisions = pointerWithin(args);
    if (pointerCollisions.length > 0) {
        return pointerCollisions;
    }
    return rectIntersection(args);
};

export default function HomeInner() {
    const [items, setItems] = useState(() => Object.keys(TILE_CONFIG));
    const [activeId, setActiveId] = useState<string | null>(null);
    const [activeSize, setActiveSize] = useState<{ width: number; height: number } | null>(null);
    const [hasDragged, setHasDragged] = useState(false);
    const [isMobile, setIsMobile] = useState(true);
    const lastUpdate = useRef<number>(0);
    const gridRef = useRef<HTMLDivElement>(null);
    const prevRectsRef = useRef<Map<string, DOMRect>>(new Map());

    useEffect(() => {
        if (typeof window === "undefined") return;

        const mediaQuery = window.matchMedia("(max-width: 767px)");
        const updateMobileState = () => setIsMobile(mediaQuery.matches);

        updateMobileState();
        mediaQuery.addEventListener("change", updateMobileState);

        return () => mediaQuery.removeEventListener("change", updateMobileState);
    }, []);

    // Capture tile positions before React reorders the grid
    const captureTileRects = () => {
        if (!gridRef.current) return;
        const map = new Map<string, DOMRect>();
        const nodes = gridRef.current.querySelectorAll<HTMLElement>("[data-tile-id]");
        nodes.forEach((node) => {
            const id = node.dataset.tileId;
            if (id) map.set(id, node.getBoundingClientRect());
        });
        prevRectsRef.current = map;
    };

    // FLIP animation: smoothly glide neighboring tiles into their new collision-free grid positions
    useLayoutEffect(() => {
        if (!gridRef.current || prevRectsRef.current.size === 0) return;

        const prevRects = prevRectsRef.current;
        prevRectsRef.current = new Map();

        const nodes = gridRef.current.querySelectorAll<HTMLElement>("[data-tile-id]");
        nodes.forEach((node) => {
            const id = node.dataset.tileId;
            if (!id || id === activeId) return;
            const prevRect = prevRects.get(id);
            if (!prevRect) return;

            const newRect = node.getBoundingClientRect();
            const dx = prevRect.left - newRect.left;
            const dy = prevRect.top - newRect.top;

            if (Math.abs(dx) < 1 && Math.abs(dy) < 1) return;

            node.style.transition = "none";
            node.style.transform = `translate3d(${dx}px, ${dy}px, 0)`;

            requestAnimationFrame(() => {
                requestAnimationFrame(() => {
                    node.style.transition = "transform 360ms cubic-bezier(0.22, 1, 0.36, 1)";
                    node.style.transform = "translate3d(0, 0, 0)";
                });
            });
        });
    }, [items, activeId]);

    const sensors = useSensors(
        useSensor(PointerSensor, { activationConstraint: { distance: 8 } })
    );

    const handleDragStart = (event: DragStartEvent) => {
        const id = event.active.id.toString();
        setActiveId(id);
        setHasDragged(true);
        requestAnimationFrame(() => {
            window.dispatchEvent(new CustomEvent("bento-snow-shed", { detail: id }));
        });

        // Read exact rendered dimensions synchronously from the DOM node
        const el = gridRef.current?.querySelector<HTMLElement>(`[data-tile-id="${id}"]`);
        if (el) {
            const rect = el.getBoundingClientRect();
            setActiveSize({ width: rect.width, height: rect.height });
        } else {
            const fallbackRect = event.active.rect.current.initial;
            if (fallbackRect) {
                setActiveSize({ width: fallbackRect.width, height: fallbackRect.height });
            }
        }
    };

    const handleDragOver = (event: DragOverEvent) => {
        const { active, over } = event;
        if (!over) return;

        const activeIdStr = active.id.toString();
        const overIdStr = over.id.toString();

        if (activeIdStr !== overIdStr) {
            const now = Date.now();
            // Wait until the FLIP glide settles so mixed-size swaps never jitter
            if (now - lastUpdate.current > 360) {
                captureTileRects();
                setItems((prev) => {
                    const oldIndex = prev.indexOf(activeIdStr);
                    const newIndex = prev.indexOf(overIdStr);
                    if (oldIndex === -1 || newIndex === -1) return prev;
                    return arrayMove(prev, oldIndex, newIndex);
                });
                lastUpdate.current = now;
            }
        }
    };

    const handleDragEnd = () => {
        const droppedId = activeId;
        setActiveId(null);
        setActiveSize(null);
        if (droppedId) {
            requestAnimationFrame(() => {
                requestAnimationFrame(() => {
                    window.dispatchEvent(new CustomEvent("bento-snow-shed", { detail: droppedId }));
                });
            });
        }
    };

    return (
        <main className="min-h-screen py-5 flex justify-center w-full">
            <div className="max-w-[1200px] w-full px-4 relative">
                <CelebrationPopup />
                <DndContext
                    id="final-stable-bento"
                    sensors={sensors}
                    collisionDetection={bentoCollisionDetection}
                    onDragStart={handleDragStart}
                    onDragOver={handleDragOver}
                    onDragEnd={handleDragEnd}
                    measuring={{
                        droppable: {
                            strategy: MeasuringStrategy.Always,
                        },
                    }}
                >
                    <SortableContext items={items} strategy={noOpStrategy}>
                        <div
                            ref={gridRef}
                            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 w-full auto-rows-[300px]"
                        >
                            {items.map((id, index) => (
                                <SortableItem
                                    key={id}
                                    id={id}
                                    className={TILE_CONFIG[id].className}
                                    disabled={isMobile}
                                    entranceDelayMs={hasDragged ? undefined : index * 25}
                                >
                                    {TILE_CONFIG[id].content}
                                </SortableItem>
                            ))}
                        </div>
                    </SortableContext>
                    <DragOverlay dropAnimation={dropAnimation}>
                        {activeId ? (
                            <div
                                style={
                                    activeSize
                                        ? { width: `${activeSize.width}px`, height: `${activeSize.height}px` }
                                        : undefined
                                }
                                className="w-full h-full rounded-4xl bg-white dark:bg-zinc-900 shadow-[0_24px_54px_rgba(0,0,0,0.2)] dark:shadow-[0_24px_54px_rgba(0,0,0,0.65)] ring-1 ring-black/5 dark:ring-white/10 overflow-hidden scale-[1.02] pointer-events-none"
                            >
                                <div className="w-full h-full">
                                    {TILE_CONFIG[activeId].content}
                                </div>
                            </div>
                        ) : null}
                    </DragOverlay>
                </DndContext>
            </div>
        </main>
    );
}
