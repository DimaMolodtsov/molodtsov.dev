import { useTranslation } from "react-i18next";
import NavigationMenu from "@/components/NavigationMenu";
import Icon from "@/components/ui/Icon";

type BurgerMenuProps = {
  menuOpen: boolean;
  onClose: () => void;
  onToggle: () => void;
};

function BurgerMenu({ menuOpen, onClose, onToggle }: BurgerMenuProps) {
  const { t } = useTranslation();

  return (
    <>
      <button
        className="relative flex size-12 items-center justify-center rounded-lg border-0 bg-icon-button text-icon shadow-2xl"
        type="button"
        aria-label={
          menuOpen ? t("navigation.closeMenu") : t("navigation.openMenu")
        }
        aria-expanded={menuOpen}
        aria-controls="compact-menu"
        onClick={onToggle}
      >
        <span
          className={`absolute inset-0 flex flex-col items-center justify-center gap-[0.3rem] transition-opacity duration-200 motion-reduce:transition-none ${
            menuOpen ? "opacity-0" : "opacity-100"
          }`}
          aria-hidden="true"
        >
          <span className="h-px w-[1.1rem] bg-current" />
          <span className="h-px w-[1.1rem] bg-current" />
          <span className="h-px w-[1.1rem] bg-current" />
        </span>
        <Icon
          className={`absolute size-6 bg-current transition-opacity duration-200 motion-reduce:transition-none ${
            menuOpen ? "opacity-100" : "opacity-0"
          }`}
          name="close"
        />
      </button>
      <NavigationMenu
        className="fixed left-4 top-[4.75rem] z-50 grid min-w-48 gap-4 rounded-xl border border-menu-border bg-menu-bg p-5 text-menu-fg shadow-2xl"
        id="compact-menu"
        hidden={!menuOpen}
        onNavigate={onClose}
      />
    </>
  );
}

export default BurgerMenu;
