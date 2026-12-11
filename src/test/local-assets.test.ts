import { readFileSync, existsSync } from "node:fs";
import { resolve } from "node:path";
import { describe, expect, it } from "vitest";

import { gallery } from "@/lib/kokowa-data";

describe("Local carousel photos", () => {
  it.each([
    "supporter-niger.webp",
    "combat-sol.webp",
    "sable-projection.webp",
    "coins-du-ring.webp",
  ])("stores %s as a real local WebP and uses it in the carousel", (filename) => {
    const path = resolve("src/assets", filename);
    expect(existsSync(path)).toBe(true);
    const bytes = readFileSync(path);
    expect(bytes.subarray(0, 4).toString()).toBe("RIFF");
    expect(bytes.subarray(8, 12).toString()).toBe("WEBP");
    expect(gallery.some((slide) => slide.src.endsWith(filename))).toBe(true);
  });

  it("uses local files for every carousel slide, not Lovable asset endpoints", () => {
    expect(gallery).toHaveLength(10);
    for (const slide of gallery) {
      expect(slide.src).not.toContain("/__l5e/");
      expect(slide.src).not.toMatch(/^https?:/);
      const filename = slide.src.split("/").at(-1);
      expect(filename).toBeTruthy();
      if (!filename) throw new Error("Missing local image filename");
      expect(existsSync(resolve("src/assets", filename))).toBe(true);
    }
  });
});
