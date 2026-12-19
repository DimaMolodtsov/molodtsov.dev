import { useEffect, useRef, useState } from "react";
import { useTranslation } from "react-i18next";
import BusinessCard from "@/components/BusinessCard";

type CardScrollSceneProps = {
  onProgressChange: (progress: number) => void;
  progress: number;
};

const clamp = (value: number) => Math.min(1, Math.max(0, value));

function CardScrollScene({ onProgressChange, progress }: CardScrollSceneProps) {
  const { t } = useTranslation();
  const sceneRef = useRef<HTMLElement>(null);
  const [viewport, setViewport] = useState(() => ({
    width: window.innerWidth,
    height: window.innerHeight,
  }));

  useEffect(() => {
    let frame = 0;

    const updateProgress = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        const scene = sceneRef.current;
        if (!scene) return;

        const scrollDistance = scene.offsetHeight - window.innerHeight;
        onProgressChange(
          scrollDistance > 0
            ? clamp(-scene.getBoundingClientRect().top / scrollDistance)
            : 0,
        );
      });
    };

    const updateViewport = () => {
      setViewport({ width: window.innerWidth, height: window.innerHeight });
      updateProgress();
    };

    updateProgress();
    window.addEventListener("scroll", updateProgress, { passive: true });
    window.addEventListener("resize", updateViewport);

    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", updateProgress);
      window.removeEventListener("resize", updateViewport);
    };
  }, [onProgressChange]);

  return (
    <section
      ref={sceneRef}
      className="card-scroll-scene relative h-[300vh]"
      id="business-card"
      aria-label={t("navigation.label")}
    >
      <BusinessCard
        progress={progress}
        viewportWidth={viewport.width}
        viewportHeight={viewport.height}
      />
    </section>
  );
}

export default CardScrollScene;
