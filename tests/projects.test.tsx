import { describe, it, expect } from "vitest";
import { render, within } from "@testing-library/react";
import App from "../src/App";

const expected: [string, string][] = [
  ["Document Intelligence Platform", "https://github.com/Kavya99720/doc-intelligence-platform"],
  ["ResolveOps", "https://github.com/Kavya99720/resolveops"],
  ["BillShield", "https://github.com/Kavya99720/billshield"],
  ["Enterprise AI Operating System", "https://github.com/Kavya99720/enterprise-ai-operating-system"],
  ["Interview Prep Assistant", "https://github.com/Kavya99720/interview-prep-assistant-suite"],
  [
    "Ransomware Detection & Prevention System (student project)",
    "https://github.com/Kavya99720/Ransomeware-detection-and-prevention-system",
  ],
];

function getCards() {
  render(<App />);
  const projects = document.getElementById("projects") as HTMLElement;
  return within(projects).getAllByTestId("project-card");
}

describe("Projects section (FR-05, FR-06, FR-07)", () => {
  it("renders exactly the 6 projects in order", () => {
    const titles = getCards().map(
      (card) => within(card).getByRole("heading", { level: 3 }).textContent,
    );
    expect(titles).toEqual(expected.map(([title]) => title));
  });

  it("gives each card one View on GitHub link to its own repo, in a new tab", () => {
    getCards().forEach((card, i) => {
      const links = within(card).getAllByRole("link");
      expect(links).toHaveLength(1);
      expect(links[0]).toHaveTextContent("View on GitHub");
      expect(links[0]).toHaveAttribute("href", expected[i][1]);
      expect(links[0]).toHaveAttribute("target", "_blank");
      expect(links[0]).toHaveAttribute("rel", "noopener noreferrer");
    });
  });

  it("marks exactly the first two projects as featured", () => {
    const featured = getCards().map((c) => c.getAttribute("data-featured") === "true");
    expect(featured).toEqual([true, true, false, false, false, false]);
  });

  it("has no live demo, deployment or Render claims anywhere on the page", () => {
    render(<App />);
    expect(document.body.textContent).not.toMatch(/live demo|deployed|\bRender\b|gnani|audio notes/i);
    expect(document.body.innerHTML).not.toMatch(/onrender\.com|gnani/i);
  });
});
