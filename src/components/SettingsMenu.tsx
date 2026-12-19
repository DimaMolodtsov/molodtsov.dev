import { useTranslation } from "react-i18next";
import LanguageSwitcher from "@/components/layout/LanguageSwitcher";
import Icon from "@/components/ui/Icon";
import type { Theme } from "@/theme";

type SettingsMenuProps = {
  menuOpen: boolean;
  onToggle: () => void;
  onToggleTheme: () => void;
  theme: Theme;
};

function SettingsMenu({
  menuOpen,
  onToggle,
  onToggleTheme,
  theme,
}: SettingsMenuProps) {
  const { t } = useTranslation();

  return (
    <>
      <button
        className="group flex size-12 items-center justify-center rounded-lg border-0 bg-icon-button text-icon shadow-2xl"
        type="button"
        aria-label={t("header.settings")}
        aria-expanded={menuOpen}
        aria-controls="language-settings-menu"
        onClick={onToggle}
      >
        <Icon
          className="size-6 bg-current transition-transform duration-200 motion-reduce:transition-none group-aria-expanded:rotate-45"
          name="settings"
        />
      </button>
      <div
        className="fixed right-4 top-[4.75rem] z-50 rounded-xl border border-menu-border bg-menu-bg p-4 text-menu-fg shadow-2xl"
        id="language-settings-menu"
        role="group"
        aria-label={t("header.settings")}
        hidden={!menuOpen}
        style={menuOpen ? undefined : { display: "none" }}
      >
        <div className="grid gap-4">
          <div className="border-b border-menu-border pb-4">
            <LanguageSwitcher />
          </div>
          <button
            className="flex items-center gap-3 text-left"
            type="button"
            aria-label={
              theme === "dark"
                ? t("header.switchToLight")
                : t("header.switchToDark")
            }
            aria-pressed={theme === "light"}
            onClick={onToggleTheme}
          >
            <Icon
              className="size-5 bg-current"
              name={theme === "dark" ? "sun" : "moon"}
            />
            {theme === "dark"
              ? t("header.switchToLight")
              : t("header.switchToDark")}
          </button>
        </div>
      </div>
    </>
  );
}

export default SettingsMenu;
