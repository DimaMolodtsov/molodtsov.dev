import { useTranslation } from "react-i18next";
import qr from "@/assets/qr.svg";
import person from "@/data/person.json";
import NavigationMenu from "@/components/NavigationMenu";

type BusinessCardProps = {
  progress: number;
  viewportWidth: number;
  viewportHeight: number;
};

const clamp = (value: number) => Math.min(1, Math.max(0, value));

function BusinessCard({
  progress,
  viewportWidth,
  viewportHeight,
}: BusinessCardProps) {
  const { t } = useTranslation();

  const flipProgress = clamp(progress / 0.56);
  const flipShade = Math.sin(flipProgress * Math.PI);
  const moveProgress = clamp((progress - 0.68) / 0.2);
  const targetCardWidth = 48;
  const cardWidth = Math.max(48, Math.min(560, viewportWidth - 32));
  const cardScale = 1 - moveProgress * (1 - targetCardWidth / cardWidth);
  const targetCardHeight = (targetCardWidth * 4) / 7;
  const exitDistance = viewportHeight / 2 + targetCardHeight / 2 + 16;

  return (
    <div
      className="business-card-positioner fixed z-20 aspect-[7/4] w-[min(35rem,calc(100vw_-_2rem))] [perspective:1200px] [will-change:left,top,transform,opacity]"
      style={{
        left: "50%",
        top: `calc(50% - ${moveProgress * exitDistance}px)`,
        transform: `translate(-50%, -50%) scale(${cardScale})`,
      }}
    >
      <div
        className="business-card-flipper relative size-full [transform-style:preserve-3d] [will-change:transform]"
        style={{ transform: `rotateX(${flipProgress * 180}deg)` }}
      >
        <article
          className="business-card-face business-card-front"
          aria-hidden={progress >= 0.5}
        >
          <img src={qr} alt={t("card.qrAlt")} className="business-card-qr" />
          <div className="business-card-details">
            <header>
              <h1>{t("card.name")}</h1>
              <p>{t("card.jobTitle")}</p>
            </header>
            <address className="not-italic">
              <a
                href={person.links.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                tabIndex={progress >= 0.5 ? -1 : undefined}
              >
                LinkedIn
              </a>
            </address>
          </div>
          <div
            className="business-card-lighting"
            style={{ opacity: flipShade }}
            aria-hidden="true"
          />
        </article>
        <div
          className="business-card-face business-card-back text-[clamp(1rem,3.5vw,1.5rem)] font-semibold"
          aria-hidden={progress < 0.5 || moveProgress > 0.5}
        >
          <NavigationMenu
            className="relative z-[2] flex gap-[clamp(1.25rem,6vw,4rem)]"
            linkTabIndex={progress < 0.5 || moveProgress > 0.5 ? -1 : undefined}
            style={{ opacity: 1 - moveProgress }}
          />
          <div
            className="business-card-lighting"
            style={{ opacity: flipShade }}
            aria-hidden="true"
          />
        </div>
      </div>
    </div>
  );
}

export default BusinessCard;
