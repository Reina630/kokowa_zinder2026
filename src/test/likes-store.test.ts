import { beforeEach, describe, expect, it, vi } from "vitest";

describe("Imported audience likes", () => {
  beforeEach(() => {
    localStorage.clear();
    vi.resetModules();
  });

  it("adds one like to the original 1,840 count and removes it on a second press", async () => {
    const { toggleLike } = await import("../lib/likes-store");
    toggleLike("issaka");
    expect(JSON.parse(localStorage.getItem("kokowa-likes-v1") ?? "{}")).toMatchObject({
      counts: { issaka: 1841 },
      mine: { issaka: true },
    });
    toggleLike("issaka");
    expect(JSON.parse(localStorage.getItem("kokowa-likes-v1") ?? "{}")).toMatchObject({
      counts: { issaka: 1840 },
      mine: { issaka: false },
    });
  });

  it("allows independent support for multiple wrestlers", async () => {
    const { toggleLike } = await import("../lib/likes-store");
    toggleLike("issaka");
    toggleLike("kadri");
    expect(JSON.parse(localStorage.getItem("kokowa-likes-v1") ?? "{}")).toMatchObject({
      counts: { issaka: 1841, kadri: 2211 },
      mine: { issaka: true, kadri: true },
    });
  });

  it("retains a saved like when the page is reopened", async () => {
    const first = await import("../lib/likes-store");
    first.toggleLike("issaka");
    vi.resetModules();
    const reopened = await import("../lib/likes-store");
    reopened.toggleLike("issaka");
    expect(JSON.parse(localStorage.getItem("kokowa-likes-v1") ?? "{}")).toMatchObject({
      counts: { issaka: 1840 },
      mine: { issaka: false },
    });
  });
});
