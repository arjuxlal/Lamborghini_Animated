import React, { useEffect, useRef, useState } from "react";
import { MotionValue, useTransform, motion } from "framer-motion";
import frames from "@/data/frames.json";

interface LamborginiScrollCanvasProps {
    scrollYProgress: MotionValue<number>;
    imageFolderPath: string;
}

export default function LamborginiScrollCanvas({
    scrollYProgress,
    imageFolderPath,
}: LamborginiScrollCanvasProps) {
    const canvasRef = useRef<HTMLCanvasElement>(null);
    const [images, setImages] = useState<HTMLImageElement[]>([]);
    const [isLoading, setIsLoading] = useState(true);
    const [loadProgress, setLoadProgress] = useState(0);

    const framesList = frames as string[];

    // Map scroll progress (0-1) to frame index
    const frameIndex = useTransform(scrollYProgress, [0, 1], [0, framesList.length - 1]);

    // Preload all images
    useEffect(() => {
        let loadedCount = 0;
        const loadedImages: HTMLImageElement[] = [];

        const preloadImages = async () => {
            const promises = framesList.map((fileName, index) => {
                return new Promise<void>((resolve, reject) => {
                    const img = new Image();
                    img.src = `${imageFolderPath}/${fileName}`;
                    img.onload = () => {
                        loadedImages[index] = img;
                        loadedCount++;
                        setLoadProgress(Math.round((loadedCount / frames.length) * 100));
                        if (loadedCount === frames.length) {
                            setImages(loadedImages);
                            setIsLoading(false);
                        }
                        resolve();
                    };
                    img.onerror = () => {
                        console.warn(`Failed to load image: ${fileName}`);
                        resolve(); // Resolve anyway to not block the whole thing
                    };
                });
            });

            await Promise.all(promises);
        };

        preloadImages();
    }, [imageFolderPath]);

    // Handle Canvas Drawing
    useEffect(() => {
        if (images.length === 0 || !canvasRef.current) return;

        const canvas = canvasRef.current;

        const render = () => {
            const ctx = canvas.getContext("2d");
            if (!ctx) return;

            const currentIndex = Math.floor(frameIndex.get());
            const img = images[currentIndex] || images[0];
            if (!img) return;

            // Handle Sharpness and Resizing
            const dpr = window.devicePixelRatio || 1;
            const rect = canvas.getBoundingClientRect();

            // Ensure canvas internal resolution matches display size * dpr
            if (canvas.width !== rect.width * dpr || canvas.height !== rect.height * dpr) {
                canvas.width = rect.width * dpr;
                canvas.height = rect.height * dpr;
            }

            ctx.save();
            ctx.scale(dpr, dpr);
            ctx.clearRect(0, 0, rect.width, rect.height);

            // Draw image with "contain" logic
            const imgRatio = img.width / img.height;
            const canvasRatio = rect.width / rect.height;

            let drawWidth, drawHeight, offsetX, offsetY;

            if (imgRatio > canvasRatio) {
                drawWidth = rect.width;
                drawHeight = rect.width / imgRatio;
                offsetX = 0;
                offsetY = (rect.height - drawHeight) / 2;
            } else {
                drawWidth = rect.height * imgRatio;
                drawHeight = rect.height;
                offsetX = (rect.width - drawWidth) / 2;
                offsetY = 0;
            }

            ctx.imageSmoothingEnabled = true;
            ctx.imageSmoothingQuality = "high";
            ctx.drawImage(img, offsetX, offsetY, drawWidth, drawHeight);
            ctx.restore();
        };

        // Listen to changes in the motion value
        const unsubscribe = frameIndex.on("change", render);

        // Initial render
        render();

        // Resize listener
        const handleResize = () => render();
        window.addEventListener("resize", handleResize);

        return () => {
            unsubscribe();
            window.removeEventListener("resize", handleResize);
        };
    }, [images, frameIndex]);

    return (
        <div className="relative w-full h-full flex items-center justify-center bg-lamborghini-black">
            {isLoading && (
                <div className="absolute inset-0 flex items-center justify-center z-20 bg-lamborghini-black">
                    <div className="flex flex-col items-center gap-6">
                        <div className="relative w-16 h-16">
                            <div className="absolute inset-0 border-2 border-white/10 rounded-full" />
                            <motion.div
                                className="absolute inset-0 border-2 border-lamborghini-gold rounded-full border-t-transparent"
                                animate={{ rotate: 360 }}
                                transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
                            />
                        </div>
                        <div className="flex flex-col items-center gap-1">
                            <p className="font-heading text-[10px] tracking-[0.4em] text-lamborghini-gold uppercase">Initializing Experience</p>
                            <p className="font-heading text-xl font-bold text-white">{loadProgress}%</p>
                        </div>
                    </div>
                </div>
            )}
            <canvas
                ref={canvasRef}
                className="block w-full h-screen object-contain"
            />
        </div>
    );
}
