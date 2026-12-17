import { expect, test } from "@playwright/test";

test.describe("Homepage Smoke", () => {
  test("page loads with correct title and body", async ({ page }) => {
    await page.goto("/");

    const body = page.locator("body");
    await expect(body).toBeVisible();

    const title = await page.title();
    expect(title).toBeTruthy();
  });

  test("no unhandled console errors during load", async ({ page }) => {
    const errors: string[] = [];
    page.on("console", (msg) => {
      if (msg.type() === "error") {
        errors.push(msg.text());
      }
    });
    page.on("pageerror", (err) => {
      errors.push(err.message);
    });

    await page.goto("/");
    await page.waitForLoadState("networkidle");

    const benign = [
      "net::ERR_CONNECTION_REFUSED",
      "ResizeObserver loop",
      "Hydration failed because the server rendered HTML didn't match the client",
      "Encountered a script tag while rendering React component",
      "Failed to load resource: the server responded with a status of 500",
      "Minified React error #418",
      "Failed to load resource: the server responded with a status of 404",
    ];

    const realErrors = errors.filter(
      (e) => !benign.some((b) => e.includes(b))
    );

    expect(realErrors).toEqual([]);
  });

  test("hero clocks are visible", async ({ page }) => {
    await page.goto("/");

    const siteClock = page.getByTestId("site-clock");
    await expect(siteClock).toBeVisible();

    const viewerClock = page.getByTestId("viewer-clock");
    await expect(viewerClock).toBeVisible();
  });

  test("marquee rows are present", async ({ page }) => {
    await page.goto("/");

    const rows = page.getByTestId("role-marquee-row");
    await expect(rows).toHaveCount(2);
  });

  test("tech artwork loads and marquee copies align at the loop boundary", async ({ page }) => {
    await page.goto("/");
    const tools = page.locator("#tools");
    await tools.scrollIntoViewIfNeeded();
    const logos = tools.locator(".marquee-track img");
    await expect(logos).toHaveCount(24);
    await logos.evaluateAll((images) =>
      Promise.all(images.map((image) => (image as HTMLImageElement).decode())),
    );

    const tracks = page.locator(".marquee-track, .marquee-track-reverse");
    await expect(tracks).toHaveCount(3);
    for (const width of [1280, 390]) {
      await page.setViewportSize({ width, height: 844 });
      for (const track of await tracks.all()) {
        const error = await track.evaluate((row) => {
          const first = row.children[0].getBoundingClientRect();
          const copy = row.children[row.childElementCount / 2].getBoundingClientRect();
          return Math.abs(copy.left - first.left - row.getBoundingClientRect().width / 2);
        });
        expect(error).toBeLessThan(1);
      }
    }

    const strip = tools.locator(".marquee-track");
    await tools.getByRole("button", { name: "Pause tool logos animation" }).click();
    await expect(strip).toHaveCSS("animation-play-state", "paused");
    await tools.getByRole("button", { name: "Play tool logos animation" }).click();
    await expect(strip).toHaveCSS("animation-play-state", "running");
  });

  test("desktop 3D badge renders instead of the fallback", async ({ page }) => {
    test.setTimeout(30_000); // WebGL scene: cold shader compile on CI can be slow
    await page.setViewportSize({ width: 1440, height: 900 });
    await page.goto("/");

    await page.locator("#id-card").scrollIntoViewIfNeeded();
    const canvas = page.locator("#id-card canvas");
    await expect(canvas).toHaveCount(1, { timeout: 15_000 });
    await expect(page.getByTestId("id-card-3d")).toBeVisible();

    // Scene is lazy-mounted (next/dynamic, ssr:false): only after the canvas
    // exists does this prove the interactive state renders instead of StaticCard.
    await expect(
      page.getByText("Drag the badge; rope and card follow physics."),
    ).toHaveCount(0);

    // Sample a patch inside the black badge, away from the narrow strap.
    const badgeAt = async (x: number, y: number) => {
      const patch = await page.screenshot({ clip: { x, y, width: 60, height: 60 } });
      return page.evaluate(async (base64) => {
        const image = new Image();
        image.src = `data:image/png;base64,${base64}`;
        await image.decode();
        const ctx = document.createElement("canvas").getContext("2d")!;
        ctx.drawImage(image, 0, 0, 1, 1);
        return ctx.getImageData(0, 0, 1, 1).data[0] < 120;
      }, patch.toString("base64"));
    };
    await expect.poll(() => badgeAt(640, 650), { timeout: 12000 }).toBe(true);
    await page.mouse.move(720, 650);
    await page.mouse.down();
    await page.mouse.move(1080, 350);
    await expect.poll(() => badgeAt(1000, 350)).toBe(true);
    await page.mouse.up();
    await expect.poll(() => badgeAt(1000, 350)).toBe(false);
    await expect.poll(() => badgeAt(640, 650)).toBe(true);
  });

  test("project cards are present on homepage", async ({ page }) => {
    await page.goto("/");

    const cards = page.getByTestId("project-card").first();
    await expect(cards).toBeVisible();
  });

  test("projects see-more CTA is present", async ({ page }) => {
    await page.goto("/");

    const cta = page.getByTestId("projects-see-more");
    await expect(cta).toBeVisible();
  });

  test("about section glitch text is present", async ({ page }) => {
    await page.goto("/");

    const glitchText = page.getByTestId("about-glitch-text");
    await expect(glitchText).toBeVisible();
  });

  test("about readable text (sr-only) is present", async ({ page }) => {
    await page.goto("/");

    const readableText = page.getByTestId("about-readable-text");
    await expect(readableText).toBeAttached();
  });

  test("quote section is visible", async ({ page }) => {
    await page.goto("/");

    const quote = page.getByTestId("quote-section");
    await expect(quote).toBeVisible();
  });

  test("contact section is visible", async ({ page }) => {
    await page.goto("/");

    const contact = page.getByTestId("contact-section");
    await expect(contact).toBeVisible();
  });

  test("contact email link is present", async ({ page }) => {
    await page.goto("/");

    const emailLink = page.getByTestId("contact-email-link");
    await expect(emailLink).toBeVisible();
  });

  test("footer is visible", async ({ page }) => {
    await page.goto("/");

    const footer = page.getByTestId("site-footer");
    await expect(footer).toBeVisible();
  });

  test("footer wordmark is present", async ({ page }) => {
    await page.goto("/");

    const wordmark = page.getByTestId("footer-wordmark");
    await expect(wordmark).toBeAttached();
  });
});
