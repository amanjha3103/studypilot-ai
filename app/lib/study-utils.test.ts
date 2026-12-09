import { describe, expect, test } from "vitest";
import { formatStudyDuration } from "./study-utils";

describe("formatStudyDuration", () => {
  test("formats seconds into minutes and seconds", () => {
    expect(formatStudyDuration(125)).toBe("2m 5s");
  });

  test("formats zero seconds", () => {
    expect(formatStudyDuration(0)).toBe("0m 0s");
  });
});