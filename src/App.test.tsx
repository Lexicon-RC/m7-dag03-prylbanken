import { describe, it, expect } from "vitest";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import App from "./App.tsx";
import { prylar } from "./data/prylar.ts";

describe("App", () => {
  it("har header, main och footer", () => {
    render(<App />);
    expect(screen.getByRole("banner")).toBeInTheDocument();
    expect(screen.getByRole("main")).toBeInTheDocument();
    expect(screen.getByRole("contentinfo")).toBeInTheDocument();
  });
  it("visar alla prylar och noll favoriter från början", () => {
    render(<App />);
    expect(screen.getAllByRole("article")).toHaveLength(prylar.length);
    expect(screen.getByText("Favoriter: 0")).toBeInTheDocument();
  });
  it("räknar upp favoriter i headern när man klickar på ett hjärta", async () => {
    const user = userEvent.setup();
    render(<App />);
    await user.click(screen.getByRole("button", { name: "Favorit: Borrmaskin" }));
    expect(screen.getByText("Favoriter: 1")).toBeInTheDocument();
    expect(screen.getByRole("button", { name: "Favorit: Borrmaskin" })).toHaveAttribute("aria-pressed", "true");
  });
  it("tar bort favoriten vid nytt klick", async () => {
    const user = userEvent.setup();
    render(<App />);
    const hjarta = screen.getByRole("button", { name: "Favorit: Stege" });
    await user.click(hjarta);
    await user.click(hjarta);
    expect(screen.getByText("Favoriter: 0")).toBeInTheDocument();
  });
  it("kan ha flera favoriter samtidigt", async () => {
    const user = userEvent.setup();
    render(<App />);
    await user.click(screen.getByRole("button", { name: "Favorit: Stege" }));
    await user.click(screen.getByRole("button", { name: "Favorit: Projektor" }));
    expect(screen.getByText("Favoriter: 2")).toBeInTheDocument();
  });
});
