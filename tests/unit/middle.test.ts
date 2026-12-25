import { describe, expect, it } from "vitest";
import { middleHue } from "../../src/middle";

describe("middleHue", () => {
  it("goes the short way round the circle", () => {
    expect(middleHue([340, 40])).toBeCloseTo(10);
    expect(middleHue([0, 240])).toBeCloseTo(300);
    expect(middleHue([75])).toBeCloseTo(75);
  });

  it("has no answer when the hues cancel out, for any number of phones", () => {
    expect(middleHue([0, 180])).toBeNull();
    expect(middleHue([0, 360, 180, 180])).toBeNull();
    expect(middleHue([0, 120, 240])).toBeNull();
    expect(middleHue([10, 82, 154, 226, 298])).toBeNull();
    expect(middleHue([])).toBeNull();
  });

  it("still finds a middle when the hues are only nearly opposite", () => {
    expect(middleHue([0, 170])).toBeCloseTo(85);
    expect(middleHue([0, 0, 180])).toBeCloseTo(0);
  });
});
