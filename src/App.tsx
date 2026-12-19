import { useEffect, useState } from "react";
import { useTranslation } from "react-i18next";
import "./App.css";
import Header from "@/components/layout/Header";
import CardScrollScene from "@/components/CardScrollScene";
import type { Theme } from "@/theme";

const themeStorageKey = "molodtsov.dev.theme";

const getInitialTheme = (): Theme => {
  const savedTheme = window.localStorage.getItem(themeStorageKey);
  if (savedTheme === "dark" || savedTheme === "light") return savedTheme;
  if (typeof window.matchMedia !== "function") return "dark";

  return window.matchMedia("(prefers-color-scheme: dark)").matches
    ? "dark"
    : "light";
};

function App() {
  const { t } = useTranslation();
  const [scrollProgress, setScrollProgress] = useState(0);
  const [theme, setTheme] = useState<Theme>(getInitialTheme);

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
  }, [theme]);

  const toggleTheme = () =>
    setTheme((current) => {
      const nextTheme = current === "dark" ? "light" : "dark";
      window.localStorage.setItem(themeStorageKey, nextTheme);
      return nextTheme;
    });

  return (
    <>
      <Header
        progress={scrollProgress}
        theme={theme}
        onToggleTheme={toggleTheme}
      />
      <main className="w-full">
        <CardScrollScene
          progress={scrollProgress}
          onProgressChange={setScrollProgress}
        />
        <section
          className="flex min-h-screen items-center justify-center scroll-mt-4 p-8"
          id="section-1"
        >
          <h2 className="text-[clamp(2rem,8vw,5rem)] font-semibold">
            {t("navigation.sectionOne")}
          </h2>
        </section>
        <section
          className="flex min-h-screen items-center justify-center scroll-mt-4 p-8"
          id="section-2"
        >
          <h2 className="text-[clamp(2rem,8vw,5rem)] font-semibold">
            {t("navigation.sectionTwo")}
          </h2>
        </section>
      </main>
      <aside className="pointer-events-none fixed inset-x-0 bottom-0 z-40 flex justify-center px-4 pb-4">
        <p className="rounded-full border border-menu-border bg-menu-bg px-4 py-2 text-center text-sm text-menu-fg shadow-lg">
          {t("status.inDevelopment")}
        </p>
      </aside>
    </>
  );
}

export default App;
