import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { expect, it } from "vitest";
import type { Pending } from "@/content/types";
import { WaitingOnFinn } from "./waiting-on-finn";

const show = (item: Pending) => renderToStaticMarkup(createElement(WaitingOnFinn, { item }));

it("shows the amber box, marked for check:launch, until Finn answers", () => {
  const html = show({ ask: "How long it takes." });
  expect(html).toContain("Waiting on Finn");
  expect(html).toContain('data-waiting-on-finn="How long it takes."');
});

it("shows Finn’s answer as normal text once it is filled in", () => {
  const html = show({ ask: "How long it takes.", answer: "Two weeks." });
  expect(html).toContain("Two weeks.");
  expect(html).not.toContain("waiting-on-finn");
});
