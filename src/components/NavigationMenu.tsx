import type { CSSProperties } from "react";
import { useTranslation } from "react-i18next";

type NavigationMenuProps = {
  className: string;
  hidden?: boolean;
  id?: string;
  linkTabIndex?: number;
  onNavigate?: () => void;
  style?: CSSProperties;
};

function NavigationMenu({
  className,
  hidden,
  id,
  linkTabIndex,
  onNavigate,
  style,
}: NavigationMenuProps) {
  const { t } = useTranslation();

  return (
    <nav
      className={className}
      id={id}
      aria-label={t("navigation.label")}
      hidden={hidden}
      style={hidden ? { display: "none" } : style}
    >
      <a
        className="underline-offset-4 hover:underline"
        href="#business-card"
        tabIndex={linkTabIndex}
        onClick={onNavigate}
      >
        {t("navigation.businessCard")}
      </a>
      <a
        className="underline-offset-4 hover:underline"
        href="#section-1"
        tabIndex={linkTabIndex}
        onClick={onNavigate}
      >
        {t("navigation.sectionOne")}
      </a>
      <a
        className="underline-offset-4 hover:underline"
        href="#section-2"
        tabIndex={linkTabIndex}
        onClick={onNavigate}
      >
        {t("navigation.sectionTwo")}
      </a>
    </nav>
  );
}

export default NavigationMenu;
