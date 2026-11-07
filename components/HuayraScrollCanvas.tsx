"use client";

import { useEffect, useRef, useState } from "react";
import { useTransform, MotionValue } from "framer-motion";

interface HuayraScrollCanvasProps {
  scrollYProgress: MotionValue<number>;
  totalFrames: number;
  imageFolderPath: string;
  imageExtension?: string;
}

export default function HuayraScrollCanvas({
  scrollYProgress,
  totalFrames,
  imageFolderPath,
  imageExtension = "png",
}: HuayraScrollCanvasProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const [loading, setLoading] = useState(true);
  const [loadingProgress, setLoadingProgress] = useState(0);

  const imagesRef = useRef<HTMLImageElement[]>([]);
  const currentFrameRef = useRef<number>(1);

  // Dimensions cache ref to avoid calling getBoundingClientRect() during drawFrame (scroll)
  const canvasDimensionsRef = useRef<{ width: number; height: number }>({ width: 0, height: 0 });

  // Map scroll progress (0 to 1) to frame index (1 to 120)
  const frameIndexValue = useTransform(scrollYProgress, [0, 1], [1, totalFrames]);

  // Core drawing logic
  const drawFrame = (index: number) => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const img = imagesRef.current[index - 1];
    if (!img || !img.complete || img.naturalWidth === 0) return;

    // Retrieve layout width/height from local cache ref, avoiding synchronous getBoundingClientRect layout reflow
    let { width, height } = canvasDimensionsRef.current;
    if (width === 0 || height === 0) {
      // Direct fallback inside loop if Observer hasn't initialized size yet
      const rect = canvas.getBoundingClientRect();
      width = rect.width;
      height = rect.height;
      canvasDimensionsRef.current = { width, height };
    }

    const dpr = window.devicePixelRatio || 1;
    const physicalWidth = width * dpr;
    const physicalHeight = height * dpr;

    // Only modify canvas dimensions properties if they actually differ to avoid unnecessary canvas flushes
    if (canvas.width !== physicalWidth || canvas.height !== physicalHeight) {
      canvas.width = physicalWidth;
      canvas.height = physicalHeight;
    }

    // Fill white studio backdrop
    ctx.fillStyle = "#e1e1e1";
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    ctx.save();
    // Scale drawings so that canvas dimensions match bounding CSS layout
    ctx.scale(dpr, dpr);

    // Object-fit cover logic: fill the full canvas, cropping overflow
    const imgWidth = img.naturalWidth;
    const imgHeight = img.naturalHeight;
    const imgRatio = imgWidth / imgHeight;
    const canvasRatio = width / height;

    let drawWidth = width;
    let drawHeight = height;
    let offsetX = 0;
    let offsetY = 0;

    if (imgRatio > canvasRatio) {
      // Height is the limiting factor — scale to fill height, crop sides
      drawHeight = height;
      drawWidth = height * imgRatio;
      offsetX = (width - drawWidth) / 2;
    } else {
      // Width is the limiting factor — scale to fill width, crop top/bottom
      drawWidth = width;
      drawHeight = width / imgRatio;
      offsetY = (height - drawHeight) / 2;
    }

    ctx.drawImage(img, offsetX, offsetY, drawWidth, drawHeight);
    ctx.restore();
  };

  // Preload all frames on mount
  useEffect(() => {
    const preloadImages = async () => {
      const loadedImages: HTMLImageElement[] = [];
      let count = 0;

      const loadImagePromise = (i: number) => {
        return new Promise<void>((resolve) => {
          const img = new Image();
          // Support loading both webp and png files based on configuration
          img.src = `${imageFolderPath}/${i}.${imageExtension}`;
          img.onload = () => {
            count++;
            setLoadingProgress(Math.round((count / totalFrames) * 100));
            loadedImages[i - 1] = img;
            resolve();
          };
          img.onerror = () => {
            count++;
            setLoadingProgress(Math.round((count / totalFrames) * 100));
            // Create empty placeholder image to avoid cracking next-frame loop
            loadedImages[i - 1] = new Image();
            resolve();
          };
        });
      };

      const promises = [];
      for (let i = 1; i <= totalFrames; i++) {
        promises.push(loadImagePromise(i));
      }

      await Promise.all(promises);
      imagesRef.current = loadedImages;
      setLoading(false);

      // Delay slightly for initial layout stability
      setTimeout(() => {
        drawFrame(1);
      }, 50);
    };

    preloadImages();
  }, [totalFrames, imageFolderPath, imageExtension]);

  // Listen to frame index changes
  useEffect(() => {
    if (loading) return;

    const unsubscribe = frameIndexValue.on("change", (latest) => {
      const roundedIndex = Math.min(totalFrames, Math.max(1, Math.round(latest)));
      if (roundedIndex !== currentFrameRef.current) {
        currentFrameRef.current = roundedIndex;
        drawFrame(roundedIndex);
      }
    });

    return () => unsubscribe();
  }, [frameIndexValue, loading, totalFrames]);

  // Handle Canvas Resize via ResizeObserver to avoid blurriness on dynamic viewport adjustments
  useEffect(() => {
    if (loading) return;

    const canvas = canvasRef.current;
    if (!canvas) return;

    const resizeObserver = new ResizeObserver((entries) => {
      if (!entries || entries.length === 0) return;
      const entry = entries[0];

      // Get correct width/height from contentRect without layout thrashing
      const { width, height } = entry.contentRect;
      canvasDimensionsRef.current = { width, height };

      // Set physical dimensions directly on resize
      const dpr = window.devicePixelRatio || 1;
      canvas.width = width * dpr;
      canvas.height = height * dpr;

      // Re-draw current frame immediately under the new layout bounds
      drawFrame(currentFrameRef.current);
    });

    resizeObserver.observe(canvas);

    return () => {
      resizeObserver.disconnect();
    };
  }, [loading]);

  return (
    <div className="relative w-full h-full bg-white select-none">
      {/* Loading Overlay */}
      {loading && (
        <div className="absolute inset-0 bg-white flex flex-col items-center justify-center z-40">
          <div className="w-64 max-w-sm flex flex-col items-center space-y-4">
            {/* PAGANI Branding Monogram */}
            <div className="w-12 h-12 flex items-center justify-center border-2 border-pagani-red mb-2">
              <span
                className="text-near-black font-extrabold text-lg"
                style={{ fontFamily: "var(--font-orbitron)" }}
              >
                P
              </span>
            </div>
            {/* Loading text with percentage */}
            <span
              className="text-near-black tracking-widest font-black text-sm"
              style={{ fontFamily: "var(--font-orbitron)" }}
            >
              LOADING DATA / {loadingProgress}%
            </span>
            {/* Custom progress bar */}
            <div className="w-full h-[2px] bg-border-gray relative overflow-hidden">
              <div
                className="h-full bg-pagani-red transition-all duration-150 ease-out"
                style={{ width: `${loadingProgress}%` }}
              />
            </div>
            <span
              className="text-mid-gray tracking-widest text-xs"
              style={{ fontFamily: "var(--font-rajdhani)" }}
            >
              MODENA, ITALY
            </span>
          </div>
        </div>
      )}

      {/* Render Canvas */}
      <canvas
        ref={canvasRef}
        className="w-full h-full block object-contain pointer-events-none"
        style={{ background: "#FFFFFF" }}
      />
    </div>
  );
}
