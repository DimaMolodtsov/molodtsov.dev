import { useEffect, useRef, useState } from "react";
import { useTranslation } from "react-i18next";
import BurgerMenu from "@/components/BurgerMenu";
import SettingsMenu from "@/components/SettingsMenu";
import type { Theme } from "@/theme";

type HeaderProps = {
  onToggleTheme: () => void;
  progress: number;
  theme: Theme;
};

const clamp = (value: number) => Math.min(1, Math.max(0, value));

function Header({ onToggleTheme, progress, theme }: HeaderProps) {
  const { t } = useTranslation();
  const [activeMenu, setActiveMenu] = useState<
    "navigation" | "settings" | null
  >(null);
  const headerRef = useRef<HTMLElement>(null);
  const logoProgress = clamp((progress - 0.88) / 0.08);

  useEffect(() => {
    if (!activeMenu) return;

    const closeOnOutsidePointer = (event: PointerEvent) => {
      const header = headerRef.current;
      if (
        header &&
        event.target instanceof Node &&
        !header.contains(event.target)
      ) {
        setActiveMenu(null);
      }
    };

    document.addEventListener("pointerdown", closeOnOutsidePointer);
    return () =>
      document.removeEventListener("pointerdown", closeOnOutsidePointer);
  }, [activeMenu]);

  return (
    <header
      ref={headerRef}
      className="fixed inset-x-0 top-0 z-50 flex h-20 items-center justify-between px-4"
    >
      <div className="flex items-center gap-2">
        <BurgerMenu
          menuOpen={activeMenu === "navigation"}
          onClose={() => setActiveMenu(null)}
          onToggle={() =>
            setActiveMenu((active) =>
              active === "navigation" ? null : "navigation",
            )
          }
        />
      </div>
      <a
        className="absolute left-1/2 top-1/2 text-2xl font-bold tracking-tight"
        href="/"
        aria-label={t("card.name")}
        aria-hidden={logoProgress === 0}
        tabIndex={logoProgress > 0 ? undefined : -1}
        style={{
          opacity: logoProgress,
          transform: `translate(-50%, calc(-50% + ${(logoProgress - 1) * 32}px))`,
          pointerEvents: logoProgress > 0 ? "auto" : "none",
        }}
      >
        DM
      </a>
      <SettingsMenu
        menuOpen={activeMenu === "settings"}
        onToggleTheme={onToggleTheme}
        onToggle={() =>
          setActiveMenu((active) => (active === "settings" ? null : "settings"))
        }
        theme={theme}
      />
    </header>
  );
}

export default Header;
