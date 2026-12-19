import type { CSSProperties } from "react";
import closeIcon from "@/assets/icons/close.svg";
import moonIcon from "@/assets/icons/moon.svg";
import settingsIcon from "@/assets/icons/settings.svg";
import sunIcon from "@/assets/icons/sun.svg";

const iconSources = {
  close: closeIcon,
  moon: moonIcon,
  settings: settingsIcon,
  sun: sunIcon,
};

type IconProps = {
  className: string;
  name: keyof typeof iconSources;
};

function Icon({ className, name }: IconProps) {
  const mask = `url("${iconSources[name]}")`;
  const style: CSSProperties = {
    maskImage: mask,
    maskPosition: "center",
    maskRepeat: "no-repeat",
    maskSize: "contain",
    WebkitMaskImage: mask,
    WebkitMaskPosition: "center",
    WebkitMaskRepeat: "no-repeat",
    WebkitMaskSize: "contain",
  };

  return <span className={className} style={style} aria-hidden="true" />;
}

export default Icon;
