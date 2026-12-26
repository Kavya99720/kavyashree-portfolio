import { describe, it, expect } from "vitest";
import { render, screen, within } from "@testing-library/react";
import App from "../src/App";

describe("Hero section (FR-01, FR-11)", () => {
  it("renders name, title, and location above the fold", () => {
    render(<App />);
    expect(
      screen.getByRole("heading", { level: 1, name: /kavyashree c v/i }),
    ).toBeInTheDocument();
    expect(
      screen.getByText("Generative AI & Agentic AI Engineer", {
        selector: "p, h2, span",
      }),
    ).toBeInTheDocument();
  });

  it("has no Download Resume button for now (FR-11)", () => {
    render(<App />);
    const hero = document.getElementById("hero") as HTMLElement;
    expect(
      within(hero).queryByRole("link", { name: /download resume/i }),
    ).not.toBeInTheDocument();
  });

  it("shows the profile photo with alt text (FR-15)", () => {
    render(<App />);
    const hero = document.getElementById("hero") as HTMLElement;
    const photo = within(hero).getByRole("img", { name: "Kavyashree C V" });
    expect(photo).toHaveAttribute("src", "/kavyashree.png");
  });
});
