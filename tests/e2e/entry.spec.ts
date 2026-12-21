import { readdirSync } from "node:fs";

import { expect, test } from "@playwright/test";

import { BOOKING } from "../../src/lib/site";
import { frenchSpacing } from "../../src/lib/typography";
import { VEILLE } from "../../src/lib/veille";

const slugs = (collection: string) =>
  readdirSync(`src/content/${collection}`)
    .filter((file) => file.endsWith(".mdx"))
    .map((file) => `/${collection}/${file.replace(/\.mdx$/, "")}`);

const VEILLE_PAGES = slugs("veille");

test("chaque fiche projet reprend le titre, le résumé et le statut du catalogue", async ({ page }) => {
  await page.goto("/projets");
  const targets = await page.locator("[data-poster]").evaluateAll((posters) =>
    posters.map((poster) => ({
      href: poster.getAttribute("href") ?? "",
      title: poster.getAttribute("data-title") ?? "",
      status: poster.querySelector("[data-status]")?.textContent ?? "",
      summary: poster.querySelector("p")?.textContent ?? "",
    })),
  );
  expect(targets.length).toBeGreaterThan(0);

  for (const { href, title, summary, status } of targets) {
    await page.goto(href);
    const article = page.getByRole("article", { name: title });
    await expect(article.getByRole("heading")).toHaveText(title);
    await expect(article.getByRole("paragraph")).toHaveText(summary);
    expect(summary.length).toBeGreaterThan(0);
    expect(status).not.toBe("");
    await expect(article.locator("[data-status]")).toHaveText(status);
    await expect(article.getByRole("link")).toHaveAttribute("href", "/projets");
    await expect(article.locator("dl, .prose, nav")).toHaveCount(0);
  }
});

test("chaque ligne de la veille est un lien nommé par son seul titre", async ({ page }) => {
  await page.goto("/veille");
  const links = page.getByRole("main").getByRole("listitem").getByRole("link");
  const count = await links.count();
  expect(count).toBeGreaterThan(0);

  for (let index = 0; index < count; index++) {
    const link = links.nth(index);
    // Le titre affiché (espaces insécables compris) est porté par `data-title`.
    await expect(link).toHaveAccessibleName((await link.getAttribute("data-title")) ?? "");
    await expect(link).toContainText("Lire l'article");
  }
});

test("chaque fiche de la veille s'ouvre depuis la liste, sur sa propre page", async ({ page }) => {
  await page.goto("/veille");
  const links = page.getByRole("main").getByRole("listitem").getByRole("link");
  const targets = await links.evaluateAll((elements) =>
    elements.map((element) => ({
      href: element.getAttribute("href") ?? "",
      title: element.getAttribute("data-title") ?? "",
    })),
  );
  expect(targets.length).toBeGreaterThan(0);

  for (const { href, title } of targets) {
    await page.goto("/veille");
    await page.locator(`a[href="${href}"]`).first().click();
    await expect(page).toHaveURL(new RegExp(`${href}$`));
    // Le titre affiché (espaces insécables compris) est porté par `data-title`.
    await expect(page.getByRole("heading", { level: 1 })).toHaveText(title);
  }
});

test.describe("présentation de la veille", () => {
  test("sur mobile, les deux vues se terminent par l’alternance et la réservation", async ({ page }) => {
    await page.setViewportSize({ width: 320, height: 640 });
    await page.goto("/veille");
    const main = page.getByRole("main");
    const contact = main.getByRole("region", { name: "Parlons de votre équipe." });
    const offer = contact.getByRole("link", { name: "Proposer une alternance" });
    const call = contact.getByRole("link", { name: BOOKING.label });
    for (const view of ["Articles", "Ma méthode"]) {
      await main.getByText(view, { exact: true }).click();
      await expect(contact.getByRole("heading")).toBeVisible();
      await expect(contact.getByText(/Deux ans d’alternance/)).toBeVisible();
      await expect(offer).toBeVisible();
      await expect(call).toBeVisible();
      await expect(offer).toHaveAttribute("href", "/contact?motif=alternance");
      await expect(call).toHaveAttribute("href", BOOKING.url);
      expect((await offer.boundingBox())!.y).toBeLessThan((await call.boundingBox())!.y);
    }
    await offer.click();
    await expect(page).toHaveURL("/contact?motif=alternance");
  });

  test("sur téléphone, la liste des articles et la méthode se consultent séparément", async ({ page }) => {
    await page.setViewportSize({ width: 375, height: 812 });
    await page.goto("/veille");
    const main = page.getByRole("main");

    const intro = main.locator("#veille-intro");
    await expect(main.getByRole("radio", { name: "Articles" })).toBeChecked();
    await expect(intro).toBeHidden();
    await expect(main.getByRole("heading", { level: 3 }).first()).toBeInViewport({ ratio: 1 });
    const articles = main.locator("a[data-title]");
    await expect(articles.locator("p:visible")).toHaveCount(0);
    await expect(articles.first().locator("time:visible")).toHaveCount(1);
    for (const article of await articles.all()) {
      // Les capitales de l'affiche sont appliquées en CSS, le nom conserve la casse du texte.
      const title = await article.getByRole("heading").locator("span:visible").textContent();
      await expect(article).toHaveAccessibleName(title!);
    }
    await main.getByText("Ma méthode", { exact: true }).click();
    await expect(intro).toBeVisible();
    await expect(intro).toContainText(VEILLE.position.admin);
    await expect(articles.first()).toBeHidden();
    await main.getByText("Articles", { exact: true }).click();
    await expect(articles.first()).toBeVisible();
    expect(
      await page.evaluate(() => document.documentElement.scrollWidth > document.documentElement.clientWidth),
    ).toBe(false);
  });

  test.describe("sans JavaScript", () => {
    test.use({ javaScriptEnabled: false });

    test("sur mobile, le clavier change de vue et le lien ouvre l’article complet", async ({ page }) => {
      await page.setViewportSize({ width: 320, height: 640 });
      await page.goto("/veille");

      const main = page.getByRole("main");
      const intro = main.locator("#veille-intro");
      const question = intro.locator("blockquote");
      const method = intro.getByText(VEILLE.method.slice(0, 40));
      await expect(question).toBeHidden();
      await expect(method).toBeHidden();
      await main.getByRole("radio", { name: "Articles" }).press("ArrowRight");
      await expect(question).toBeVisible();
      await expect(question).toContainText(frenchSpacing(VEILLE.question));
      await expect(method).toBeVisible();
      await expect(intro.getByText(VEILLE.position.admin)).toBeVisible();
      await expect(intro.getByText(VEILLE.intro.slice(0, 30))).toBeVisible();
      expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(320);
      await main.getByRole("radio", { name: "Ma méthode" }).press("ArrowLeft");
      await expect(method).toBeHidden();

      const latest = main.locator("a[data-title]").first();
      const title = await latest.getAttribute("data-title");
      await latest.click();
      await expect(page.getByRole("heading", { level: 1 })).toHaveText(title!);
    });

    test("la présentation et chaque fiche sont dans la page", async ({ page }) => {
      await page.goto("/veille");
      const main = page.getByRole("main");

      await expect(main.getByRole("paragraph").filter({ hasText: VEILLE.position.admin })).toBeVisible();
      await expect(main.getByRole("heading", { level: 2, name: "Fiches publiées" })).toBeVisible();
      const count = readdirSync("src/content/veille").filter((file) => file.endsWith(".mdx")).length;
      await expect(main.getByRole("listitem").getByRole("link", { name: /.+/ }).and(main.locator("a[data-title]"))).toHaveCount(count);
    });
  });
});

test.describe("articles de veille", () => {
  for (const url of VEILLE_PAGES) {
    test(`${url} : sommaire relié aux intertitres, générique et suite`, async ({ page }) => {
      await page.setViewportSize({ width: 1440, height: 900 });
      await page.goto(url);
      const article = page.getByRole("article");

      await expect(page.getByRole("heading", { level: 1 })).toBeVisible();
      await expect(article.locator("header dl")).toContainText("Date");

      const sequences = page.getByRole("navigation", { name: "Séquences" }).getByRole("link");
      // Les intertitres du texte, sans le titre de la colonne « Documents ».
      const headings = article.locator(".prose h2[id]");
      const count = await headings.count();
      await expect(sequences).toHaveCount(count);
      for (let index = 0; index < count; index++) {
        const id = await headings.nth(index).getAttribute("id");
        await expect(sequences.nth(index)).toHaveAttribute("href", `#${id}`);
      }

      if (count > 0) {
        await sequences.last().click();
        await expect(sequences.last()).toHaveAttribute("aria-current", "location");
      }

      const next = page.getByRole("navigation", { name: "Suite" });
      await expect(next.getByRole("link").first()).toBeVisible();
    });
  }

  test("sur téléphone, la fiche ne déborde pas et le sommaire s'efface", async ({ page }) => {
    await page.setViewportSize({ width: 375, height: 812 });
    for (const url of [...slugs("projets"), ...VEILLE_PAGES]) {
      await page.goto(url);
      await expect(page.getByRole("navigation", { name: "Séquences" })).toBeHidden();
      const overflow = await page.evaluate(
        () => document.documentElement.scrollWidth - window.innerWidth,
      );
      expect(overflow, url).toBeLessThanOrEqual(0);
    }
  });
});
