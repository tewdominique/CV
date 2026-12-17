import { fireEvent, render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import App from "../App";
import { getEvidence, timelineStops } from "../data/career";

describe("career explorer", () => {
  it("uses the 2014 stop as a midpoint in the existing production role", () => {
    render(<App />);

    const slider = screen.getByRole("slider", {
      name: "Career timeline position",
    });
    fireEvent.change(slider, { target: { value: "1" } });

    expect(screen.getByText("2014 · 2011–2017")).toBeInTheDocument();
    expect(
      screen.getByRole("heading", {
        name: "Production Team Leader / Support Analyst · Forex",
      }),
    ).toBeInTheDocument();
    expect(slider).toHaveAttribute(
      "aria-valuetext",
      "Midpoint within the documented 2011 to 2017 production role; no distinct 2014 event is asserted",
    );
    expect(
      screen.getByRole("button", {
        name: "Production & Operation: Draft rating 2 out of 5",
      }),
    ).toBeInTheDocument();
  });

  it("updates panel content and skill evidence when the cursor moves", () => {
    render(<App />);

    const slider = screen.getByRole("slider", {
      name: "Career timeline position",
    });
    fireEvent.change(slider, { target: { value: "4" } });

    expect(screen.getByText("2024 · 2024–Present")).toBeInTheDocument();
    expect(
      screen.getByRole("heading", {
        name: "Enterprise Architect · APAC CIO Office",
      }),
    ).toBeInTheDocument();
    expect(
      screen.getByRole("button", {
        name: "Production & Operation: Draft rating 4 out of 5",
      }),
    ).toBeInTheDocument();
    expect(
      screen.getByText("Mission-critical Forex operations"),
    ).toBeInTheDocument();
  });

  it("shows supporting evidence when a skill cell is selected", () => {
    render(<App />);

    fireEvent.change(
      screen.getByRole("slider", { name: "Career timeline position" }),
      { target: { value: "4" } },
    );
    fireEvent.click(
      screen.getByRole("button", {
        name: "Leadership: Draft rating 4 out of 5",
      }),
    );

    expect(screen.getByText("Selected capability")).toBeInTheDocument();
    expect(screen.getByText("APAC target-state roadmaps")).toBeInTheDocument();
    expect(screen.getByText("Transformation investment")).toBeInTheDocument();
  });

  it("shows Target as an aspiration and preserves current evidence ratings", () => {
    render(<App />);

    const slider = screen.getByRole("slider", {
      name: "Career timeline position",
    });
    fireEvent.change(slider, { target: { value: "5" } });

    expect(
      screen.getByRole("heading", {
        name: "Senior Enterprise Architect / Chief Architect · Hong Kong",
      }),
    ).toBeInTheDocument();
    expect(screen.getByText("Target role · aspiration")).toBeInTheDocument();
    expect(
      screen.getByRole("button", {
        name: "Vision: Draft rating 5 out of 5, target role priority",
      }),
    ).toBeInTheDocument();
    expect(
      screen.getByText(
        /the target role lens is not an achieved capability claim/i,
      ),
    ).toBeInTheDocument();
  });

  it("maps every draft rating to evidence available at that point", () => {
    const start = timelineStops.find((stop) => stop.id === "2011");
    const midpoint = timelineStops.find((stop) => stop.id === "2014");
    expect(start?.kind).toBe("experience");
    expect(midpoint?.kind).toBe("experience");
    if (start?.kind !== "experience" || midpoint?.kind !== "experience") {
      throw new Error("Expected experience stops for 2011 and 2014.");
    }
    expect(midpoint.periodId).toBe(start.periodId);

    for (const stop of timelineStops) {
      if (stop.kind !== "experience") continue;

      for (const rating of Object.values(stop.ratings)) {
        expect(rating.status).toBe(
          rating.level === null ? "not-evidenced" : "draft",
        );
        for (const evidenceId of rating.evidenceIds) {
          expect(getEvidence(stop, evidenceId)).toBeDefined();
        }
      }
    }
  });
});
