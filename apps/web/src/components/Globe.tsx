import { useEffect, useRef } from 'react';
import createGlobe from 'cobe';

interface GlobeProps {
  size?: number;
}

export default function Globe({ size = 400 }: GlobeProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    let phi = 0;
    let globe: ReturnType<typeof createGlobe> | null = null;

    if (!canvasRef.current) return;

    globe = createGlobe(canvasRef.current, {
      devicePixelRatio: 2,
      width: size * 2,
      height: size * 2,
      phi: 0,
      theta: 0.25,
      dark: 1,
      diffuse: 1.2,
      mapSamples: 16000,
      mapBrightness: 6,
      baseColor: [0.15, 0.15, 0.15],
      markerColor: [1, 1, 1],
      glowColor: [0.2, 0.2, 0.2],
      markers: []
    });

    // Handle auto-rotation manually for COBE v2
    let animationFrameId: number;
    const render = () => {
      phi += 0.003;
      if (globe) {
        globe.update({ phi });
      }
      animationFrameId = requestAnimationFrame(render);
    };
    render();

    return () => {
      cancelAnimationFrame(animationFrameId);
      globe?.destroy();
    };
  }, [size]);

  return (
    <canvas
      ref={canvasRef}
      style={{
        width: size,
        height: size,
        aspectRatio: '1 / 1',
        opacity: 0.85,
      }}
    />
  );
}
