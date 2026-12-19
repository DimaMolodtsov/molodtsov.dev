import { fireEvent, render, screen, waitFor } from "@testing-library/react";
import { vi } from "vitest";
import App from "./App";

describe("App", () => {
  it("renders the identity information", () => {
    render(<App />);

    expect(screen.getByText("Dmytro Molodtsov")).toBeInTheDocument();
    expect(screen.getByText("Frontend Developer")).toBeInTheDocument();
  });

  it("shows a sticky development status notice", () => {
    render(<App />);

    expect(
      screen.getByText("This site is under development").closest("aside"),
    ).toHaveClass("fixed", "bottom-0");
  });

  it("uses the browser color preference on initial load", () => {
    const savedTheme = localStorage.getItem("molodtsov.dev.theme");
    localStorage.removeItem("molodtsov.dev.theme");
    vi.stubGlobal("matchMedia", vi.fn().mockReturnValue({ matches: false }));

    try {
      render(<App />);

      expect(document.documentElement).toHaveAttribute("data-theme", "light");
    } finally {
      vi.unstubAllGlobals();
      if (savedTheme === null) {
        localStorage.removeItem("molodtsov.dev.theme");
      } else {
        localStorage.setItem("molodtsov.dev.theme", savedTheme);
      }
    }
  });

  it("restores a saved theme ahead of the browser preference", () => {
    const savedTheme = localStorage.getItem("molodtsov.dev.theme");
    localStorage.setItem("molodtsov.dev.theme", "light");
    vi.stubGlobal("matchMedia", vi.fn().mockReturnValue({ matches: true }));

    try {
      render(<App />);

      expect(document.documentElement).toHaveAttribute("data-theme", "light");
    } finally {
      vi.unstubAllGlobals();
      if (savedTheme === null) {
        localStorage.removeItem("molodtsov.dev.theme");
      } else {
        localStorage.setItem("molodtsov.dev.theme", savedTheme);
      }
    }
  });

  it("renders the language switcher controls and persists selections", async () => {
    render(<App />);

    const settingsButton = screen.getByRole("button", { name: "Settings" });
    const burgerButton = screen.getByRole("button", { name: "Open menu" });
    expect(screen.queryByRole("group", { name: "Language" })).toBeNull();
    fireEvent.click(burgerButton);
    const navigation = screen.getByRole("navigation", {
      name: "Site navigation",
    });
    expect(navigation).toBeVisible();
    fireEvent.click(settingsButton);

    expect(navigation).not.toBeVisible();
    expect(settingsButton).toHaveAttribute("aria-expanded", "true");
    expect(
      screen.getByRole("button", { name: /english/i }),
    ).toBeInTheDocument();
    expect(
      screen.getByRole("button", { name: /українська/i }),
    ).toBeInTheDocument();

    const lightThemeButton = screen.getByRole("button", {
      name: "Switch to light theme",
    });
    expect(document.documentElement).toHaveAttribute("data-theme", "dark");
    fireEvent.click(lightThemeButton);
    expect(document.documentElement).toHaveAttribute("data-theme", "light");
    expect(localStorage.getItem("molodtsov.dev.theme")).toBe("light");

    fireEvent.click(
      screen.getByRole("button", { name: "Switch to dark theme" }),
    );
    expect(document.documentElement).toHaveAttribute("data-theme", "dark");
    expect(localStorage.getItem("molodtsov.dev.theme")).toBe("dark");

    fireEvent.click(screen.getByRole("button", { name: "Русский" }));
    await waitFor(() => expect(localStorage.getItem("i18nextLng")).toBe("ru"));
    fireEvent.click(screen.getByRole("button", { name: "English" }));
    await waitFor(() => expect(localStorage.getItem("i18nextLng")).toBe("en"));
  });

  it("closes either open header menu after an outside click", () => {
    const { container } = render(<App />);
    const burgerButton = screen.getByRole("button", { name: "Open menu" });
    const settingsButton = screen.getByRole("button", { name: "Settings" });
    const navigation = container.querySelector("#compact-menu");
    const settingsPanel = container.querySelector("#language-settings-menu");

    fireEvent.click(burgerButton);
    expect(navigation).toBeVisible();
    fireEvent.pointerDown(document.body);
    expect(navigation).not.toBeVisible();

    fireEvent.click(settingsButton);
    expect(settingsPanel).toBeVisible();
    fireEvent.pointerDown(document.body);
    expect(settingsPanel).not.toBeVisible();
  });

  it("shows a sticky header burger and reveals the logo after the card", () => {
    const { container } = render(<App />);
    const burgerButton = screen.getByRole("button", { name: /open menu/i });
    const logo = container.querySelector('header a[href="/"]');

    expect(burgerButton).toBeEnabled();
    expect(burgerButton.closest("header")).toBeInTheDocument();
    expect(burgerButton.closest(".business-card-positioner")).toBeNull();
    expect(logo).toHaveAttribute("aria-hidden", "true");
    expect(logo).toHaveStyle({ opacity: "0" });
    expect(
      container.querySelector(".business-card-positioner"),
    ).toBeInTheDocument();
  });

  it("renders links to the card and both navigation sections", () => {
    const { container } = render(<App />);

    const sectionOne = screen.getByRole("heading", { name: "Section 1" });
    const sectionTwo = screen.getByRole("heading", { name: "Section 2" });
    expect(container.querySelector("#business-card")).toBeInTheDocument();
    expect(sectionOne.parentElement).toHaveAttribute("id", "section-1");
    expect(sectionTwo.parentElement).toHaveAttribute("id", "section-2");
    expect(
      container.querySelector('.business-card-back a[href="#business-card"]'),
    ).toBeInTheDocument();
    expect(
      container.querySelector('.business-card-back a[href="#section-1"]'),
    ).toBeInTheDocument();
    expect(
      container.querySelector('.business-card-back a[href="#section-2"]'),
    ).toBeInTheDocument();
    expect(
      container.querySelector('#compact-menu a[href="#business-card"]'),
    ).toBeInTheDocument();
    expect(
      container.querySelector('#compact-menu a[href="#section-1"]'),
    ).toBeInTheDocument();
    expect(
      container.querySelector('#compact-menu a[href="#section-2"]'),
    ).toBeInTheDocument();
  });
});
