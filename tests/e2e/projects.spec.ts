import { readdirSync } from "node:fs";

import { expect, test } from "@playwright/test";

const PROJECT_COUNT = readdirSync("src/content/projets").filter((file) => file.endsWith(".mdx")).length;

test.describe("catalogue des projets", () => {
  test("liste tous les projets, chacun avec son statut et un lien vers sa fiche", async ({ page }) => {
    await page.goto("/projets");
    const posters = page.locator("[data-poster]");

    await expect(page.getByRole("heading", { level: 1, name: "Tous les projets" })).toBeVisible();
    await expect(posters).toHaveCount(PROJECT_COUNT);
    for (const poster of await posters.all()) {
      const badge = poster.locator("[data-status]");
      await expect(badge).toBeVisible();
      await expect(badge).toHaveText(/^(À l'affiche|En cours|Prochainement)$/);
      await expect(poster).toHaveAttribute("href", /^\/projets\/[\w-]+$/);
    }
  });

  test("un filtre réduit la liste à son domaine, « Tous » la rétablit", async ({ page }) => {
    await page.goto("/projets");
    const filters = page.getByRole("radiogroup", { name: "Filtrer par domaine" }).getByRole("radio");
    const posters = page.locator("[data-poster]");
    const domain = filters.nth(1);
    await expect(filters.first()).toBeChecked();
    await expect(async () => {
      await domain.click();
      await expect(page).toHaveURL(/[?&]domaine=[\w-]+/, { timeout: 500 });
    }).toPass();
    const selectedDomain = new URL(page.url()).searchParams.get("domaine") ?? "";

    await expect(domain).toBeChecked();
    await expect(filters.first()).not.toBeChecked();
    const filtered = await posters.count();
    expect(filtered).toBeGreaterThan(0);
    // Dès qu'il y a plusieurs domaines, un filtre retire au moins un projet.
    if ((await filters.count()) > 2) expect(filtered).toBeLessThan(PROJECT_COUNT);
    for (const poster of await posters.all()) {
      await expect(poster).toHaveAttribute("data-domain", selectedDomain);
    }
    await expect(page.locator("[data-catalog-count]")).toContainText(String(filtered));

    // Recliquer sur le filtre actif ne le retire pas : un filtre reste toujours choisi.
    await domain.click();
    await expect(domain).toBeChecked();

    await filters.first().click();
    await expect(posters).toHaveCount(PROJECT_COUNT);
  });

  test("les filtres s'utilisent au clavier, avec un focus visible", async ({ page }) => {
    await page.goto("/projets");
    const filters = page.getByRole("radiogroup", { name: "Filtrer par domaine" }).getByRole("radio");
    const domain = filters.nth(1);

    // Le groupe se parcourt aux flèches : Tab y entre, la flèche passe au filtre suivant.
    // Les flèches n'agissent qu'une fois la page hydratée : on réessaie jusque-là.
    await expect(async () => {
      await filters.first().focus();
      await page.keyboard.press("ArrowRight");
      await expect(domain).toBeFocused({ timeout: 500 });
    }).toPass();
    const outline = await domain.evaluate((element) => {
      const style = getComputedStyle(element);
      return { style: style.outlineStyle, width: parseFloat(style.outlineWidth) };
    });
    expect(outline.style).not.toBe("none");
    expect(outline.width).toBeGreaterThanOrEqual(2);

    await page.keyboard.press("Enter");
    await expect(domain).toBeChecked();
  });
});

test.describe("catalogue qui grandit", () => {
  test("un filtre se garde dans l'adresse et survit au rechargement", async ({ page }) => {
    await page.goto("/projets");
    const filters = page.getByRole("radiogroup", { name: "Filtrer par domaine" }).getByRole("radio");
    const domain = filters.nth(1);

    await expect(async () => {
      await domain.click();
      await expect(page).toHaveURL(/[?&]domaine=/, { timeout: 500 });
    }).toPass();
    await page.reload();
    await expect(filters.nth(1)).toBeChecked();
  });

  test("deux filtres sans projet commun le disent et proposent de tout réafficher", async ({ page }) => {
    await page.goto("/projets");
    const contexts = page.getByRole("radiogroup", { name: "Filtrer par cadre" }).getByRole("radio");
    const domains = page.getByRole("radiogroup", { name: "Filtrer par domaine" }).getByRole("radio");
    test.skip((await contexts.count()) < 3, "un seul cadre : pas de combinaison possible");
    await expect(async () => {
      await contexts.nth(1).click();
      await expect(contexts.nth(1)).toBeChecked({ timeout: 500 });
    }).toPass();

    // On cherche un domaine qui ne croise pas ce cadre ; s'il n'y en a pas, rien à vérifier.
    let empty = false;
    for (let index = 1; index < (await domains.count()); index++) {
      await domains.nth(index).click();
      if ((await page.locator("[data-poster]").count()) === 0) {
        empty = true;
        break;
      }
    }
    test.skip(!empty, "chaque domaine croise ce cadre");

    await expect(page.getByText("Aucun projet ne correspond à ces deux filtres.")).toBeVisible();
    await page.getByRole("button", { name: "Voir tous les projets" }).click();
    await expect(page.locator("[data-poster]")).toHaveCount(PROJECT_COUNT);
    await expect(page).not.toHaveURL(/[?&](cadre|domaine)=/);
  });
});

test.describe("catalogue sans JavaScript", () => {
  test.use({ javaScriptEnabled: false });

  test("tous les projets sont listés", async ({ page }) => {
    await page.goto("/projets");

    await expect(page.locator("[data-poster]")).toHaveCount(PROJECT_COUNT);
  });

  test("sur téléphone, les affiches sans JavaScript ouvrent directement les fiches", async ({ page }) => {
    await page.setViewportSize({ width: 390, height: 844 });
    await page.goto("/projets");
    const poster = page.locator("[data-mobile-project]").first();
    const href = await poster.getAttribute("href");
    await poster.click();
    await expect(page).toHaveURL(href!);
  });
});

test.describe("catalogue sur mobile", () => {
  test.use({ viewport: { width: 375, height: 812 }, hasTouch: true });

  test("la navigation garde le fond opaque du catalogue au défilement", async ({ page }) => {
    await page.goto("/projets");
    const header = page.locator(".site-header");
    const background = await page.locator("body").evaluate((body) => getComputedStyle(body).backgroundColor);
    await expect(header).toHaveCSS("background-image", "none");
    await expect(header).toHaveCSS("background-color", background);
    await page.evaluate(() => window.scrollTo(0, 180));
    await expect(header).toHaveAttribute("data-scrolled", "true");
    await expect(header).toHaveCSS("backdrop-filter", "none");
    await expect(header).toHaveCSS("background-color", background);
    const toolbar = page.locator(".catalog-toolbar");
    await expect(toolbar).toHaveCSS("background-color", background);
    const nav = await header.boundingBox();
    const bar = await toolbar.boundingBox();
    expect(bar!.y).toBeCloseTo(nav!.y + nav!.height, 0);
    const title = await toolbar.locator(".catalog-heading").boundingBox();
    const filter = await toolbar.getByRole("button", { name: "Filtres" }).boundingBox();
    expect(title!.y + title!.height / 2).toBeCloseTo(filter!.y + filter!.height / 2, 0);
  });

  test("la une et la grille affichent chaque projet publié une seule fois", async ({ page }) => {
    await page.goto("/projets");
    const links = page.locator("[data-mobile-project]");
    await expect(links).toHaveCount(PROJECT_COUNT);
    const urls = await links.evaluateAll((items) => items.map((item) => item.getAttribute("href")));
    expect(new Set(urls).size).toBe(PROJECT_COUNT);
    const featured = links.filter({ hasText: "À la une" });
    await expect(featured).toBeVisible();
    const summary = await featured.locator("p").innerText();
    for (const link of await links.all()) {
      await expect(link.locator("[data-status]")).toBeVisible();
      await expect(link).toHaveAttribute("href", /^\/projets\/[\w-]+$/);
    }
    await expect(page.locator(".catalog-heading")).toContainText(String(PROJECT_COUNT));
    const posters = page.locator("[data-mobile-project][data-domain]");
    await expect(posters).toHaveCount(PROJECT_COUNT - 1);
    if (PROJECT_COUNT >= 3) {
      const [left, right] = await posters.evaluateAll((items) => items.map((item) => item.getBoundingClientRect()));
      expect(left.top).toBe(right.top);
      expect(left.right).toBeLessThan(right.left);
    }
    await featured.tap();
    const preview = page.getByRole("dialog");
    await expect(preview).toBeVisible();
    await expect(page).toHaveURL("/projets");
    await expect(preview).toContainText(summary);
    await expect(preview).toContainText("Aperçu du projet");
    const action = preview.getByRole("link", { name: "Voir le projet" });
    await expect(action).toHaveAttribute("href", (await featured.getAttribute("href"))!);
    await action.tap();
    await expect(page.getByRole("article").getByRole("paragraph")).toHaveText(summary);
  });

  test("une affiche filtrée permet de fermer l’aperçu ou de lire la fiche puis revenir", async ({ page }) => {
    const url = "/projets?domaine=code";
    await page.goto(url);
    await expect(page.getByRole("button", { name: "Filtres 1" })).toBeVisible();
    const card = page.locator('[data-mobile-project][data-domain="code"]').first();
    const preview = page.getByRole("dialog");
    const href = await card.getAttribute("href");
    await card.tap();
    await expect(preview).toHaveAccessibleName(await card.locator("h2").textContent() as string);
    await expect(page).toHaveURL(url);
    await preview.getByRole("button", { name: "Fermer" }).tap();
    await expect(preview).toBeHidden();
    await expect(card).toBeFocused();
    await card.tap();
    await preview.getByRole("link", { name: "Voir le projet" }).tap();
    await expect(page).toHaveURL(href!);
    await page.goBack();
    await expect(page).toHaveURL(url);
    await expect(preview).toBeHidden();
    await expect(page.getByRole("button", { name: "Filtres 1" })).toBeVisible();
  });

  test("le panneau prévisualise les résultats et ne filtre la page qu’à la validation", async ({ page }) => {
    await page.setViewportSize({ width: 320, height: 568 });
    await page.goto("/projets");
    const trigger = page.getByRole("button", { name: /^Filtres/ });
    const panel = page.getByRole("dialog", { name: "Filtres" });
    const projects = page.locator("[data-mobile-project]");
    const code = panel.getByRole("button", { name: "Code", exact: true });
    const apply = panel.getByRole("button", { name: /Voir \d+ projet/ });
    await page.evaluate(() => window.scrollTo(0, 180));
    await trigger.tap();
    await expect(panel).toBeVisible();
    await code.tap();
    await expect(code).toHaveAttribute("aria-pressed", "true");
    await expect(page).not.toHaveURL(/domaine=/);
    await expect(projects).toHaveCount(PROJECT_COUNT);
    const count = await page.locator('[data-poster][data-domain="code"]').count();
    await expect(apply).toContainText(`Voir ${count} projet`);
    await apply.tap();
    await expect(panel).toBeHidden();
    await expect(page).toHaveURL(/[?&]domaine=code/);
    await expect.poll(() => page.evaluate(() => window.scrollY)).toBe(0);
    await expect(projects).toHaveCount(count);
    await expect(page.locator('[data-mobile-project][data-domain="code"]')).toHaveCount(count);
    await expect(page.getByText("À la une")).toBeHidden();
    await page.reload();
    await expect(trigger).toHaveAccessibleName("Filtres 1");
    await trigger.tap();
    await expect(code).toHaveAttribute("aria-pressed", "true");
    await panel.getByRole("button", { name: "Réinitialiser" }).tap();
    await apply.tap();
    await expect(page).not.toHaveURL(/domaine=/);
    await expect(projects).toHaveCount(PROJECT_COUNT);
    await expect(page.getByText("À la une")).toBeVisible();
  });

  test("fermer le panneau annule les changements et rend le focus au bouton", async ({ page }) => {
    await page.goto("/projets");
    const trigger = page.getByRole("button", { name: "Filtres" });
    const panel = page.getByRole("dialog");
    await trigger.click();
    await panel.getByRole("button", { name: "Formation" }).click();
    await page.keyboard.press("Escape");
    await expect(panel).toBeHidden();
    await expect(trigger).toBeFocused();
    await trigger.click();
    await expect(panel.getByRole("button", { name: "Formation" })).toHaveAttribute("aria-pressed", "false");
    await panel.getByRole("button", { name: "Fermer" }).tap();
    await expect(panel).toBeHidden();
    await expect(page).not.toHaveURL(/cadre=/);
  });

  test("aucun débordement horizontal", async ({ page }) => {
    await page.goto("/projets");

    expect(
      await page.evaluate(
        () => document.documentElement.scrollWidth > document.documentElement.clientWidth,
      ),
    ).toBe(false);
  });
});
