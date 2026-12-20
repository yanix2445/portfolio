import { expect, test } from "@playwright/test";

// Le build de test porte les quatre variables du formulaire : il est rendu.
// Le script de Cloudflare est bloqué dans le navigateur, et la clé secrète de test refuse
// toujours le jeton : aucun test ne peut envoyer de message, avec ou sans réseau.
// L'envoi lui-même est couvert par les tests unitaires.
test.beforeEach(async ({ page }) => {
  await page.route("https://challenges.cloudflare.com/**", (route) => route.abort());
});

test.describe("formulaire de contact", () => {
  test("propose trois champs étiquetés, un bouton d'envoi et le lien RGPD", async ({ page }) => {
    await page.goto("/contact");
    const main = page.getByRole("main");

    await expect(main.getByRole("textbox", { name: "Nom" })).toBeVisible();
    await expect(main.getByRole("textbox", { name: "E-mail" })).toBeVisible();
    await expect(main.getByRole("textbox", { name: "Message" })).toBeVisible();
    await expect(main.getByRole("button", { name: "Envoyer le message" })).toBeEnabled();
    await expect(main.getByRole("link", { name: /Mentions légales/ })).toHaveAttribute(
      "href",
      "/mentions-legales",
    );
  });

  test("signale les champs invalides, les relie à leur erreur et y place le focus", async ({ page }) => {
    await page.goto("/contact");
    const name = page.getByRole("textbox", { name: "Nom" });
    const email = page.getByRole("textbox", { name: "E-mail" });
    const message = page.getByRole("textbox", { name: "Message" });

    await email.fill("pas-un-email");
    await message.fill("Bonjour, nous cherchons un alternant.");
    await page.getByRole("button", { name: "Envoyer le message" }).click();

    await expect(name).toHaveAttribute("aria-invalid", "true");
    await expect(name).toBeFocused();
    await expect(name).toHaveAccessibleDescription("Indiquez votre nom.");
    await expect(email).toHaveAttribute("aria-invalid", "true");
    await expect(message).toHaveAttribute("aria-invalid", "false");
    // La saisie est conservée.
    await expect(email).toHaveValue("pas-un-email");
  });

  test("ne part pas tant que la vérification anti-spam n'a pas abouti", async ({ page }) => {
    await page.goto("/contact");

    await page.getByRole("textbox", { name: "Nom" }).fill("Camille Martin");
    await page.getByRole("textbox", { name: "E-mail" }).fill("camille@example.com");
    await page.getByRole("textbox", { name: "Message" }).fill("Bonjour, nous cherchons un alternant.");
    await page.getByRole("button", { name: "Envoyer le message" }).click();

    await expect(page.getByText("La vérification anti-spam n'a pas abouti")).toBeVisible();
    await expect(page.getByRole("textbox", { name: "Nom" })).toHaveValue("Camille Martin");
  });

  test("affiche le refus du serveur, garde la saisie et rend la main", async ({ page }) => {
    await page.goto("/contact");
    const name = page.getByRole("textbox", { name: "Nom" });
    const submit = page.getByRole("button", { name: "Envoyer le message" });

    await name.fill("Camille Martin");
    await page.getByRole("textbox", { name: "E-mail" }).fill("camille@example.com");
    await page.getByRole("textbox", { name: "Message" }).fill("Bonjour,\nnous cherchons un alternant.");
    // Le widget est bloqué : on pose le champ qu'il aurait ajouté, avec un jeton que le serveur refusera.
    await page.locator("form").evaluate((form) => {
      const token = document.createElement("input");
      token.type = "hidden";
      token.name = "cf-turnstile-response";
      token.value = "jeton-factice";
      form.append(token);
    });
    await submit.click();

    // Le serveur a répondu : message persistant sous le bouton, en plus du toast.
    await expect(page.locator("[data-contact-result='error']")).toHaveText(
      /La vérification anti-spam n'a pas abouti/,
    );
    // React remet le formulaire à zéro après l'action : la saisie doit être revenue.
    await expect(name).toHaveValue("Camille Martin");
    await expect(page.getByRole("textbox", { name: "Message" })).toHaveValue(
      "Bonjour,\nnous cherchons un alternant.",
    );
    await expect(submit).not.toHaveAttribute("aria-disabled", "true");
    await expect(submit).toBeFocused();
  });

  test("propose un motif facultatif, présélectionné par l'URL", async ({ page }) => {
    await page.goto("/contact?motif=alternance");
    const reasons = page.getByRole("radiogroup", { name: "Motif" }).getByRole("radio");

    await expect(reasons).toHaveText(["Alternance", "Autre"]);
    await expect(reasons.first()).toBeChecked();

    await page.goto("/contact");
    for (const reason of await reasons.all()) await expect(reason).not.toBeChecked();
  });

  test("garde le brouillon dans l'onglet après un rechargement", async ({ page }) => {
    await page.goto("/contact");
    const message = page.getByRole("textbox", { name: "Message" });

    await page.getByRole("textbox", { name: "Nom" }).fill("Camille Martin");
    await message.fill("Bonjour, nous cherchons un alternant.");
    await expect(async () => {
      await page.getByRole("radiogroup", { name: "Motif" }).getByRole("radio", { name: "Autre" }).click();
      await expect(page.getByRole("radio", { name: "Autre" })).toBeChecked();
    }).toPass();
    await page.reload();

    await expect(page.getByRole("textbox", { name: "Nom" })).toHaveValue("Camille Martin");
    await expect(message).toHaveValue("Bonjour, nous cherchons un alternant.");
    await expect(page.getByRole("radio", { name: "Autre" })).toBeChecked();
  });

  test("affiche le compteur de caractères à l'approche de la limite", async ({ page }) => {
    await page.goto("/contact");
    const message = page.getByRole("textbox", { name: "Message" });
    const counter = page.locator("[data-message-counter]");

    await message.fill("Bonjour, nous cherchons un alternant.");
    await expect(counter).toHaveCount(0);
    await message.fill("a".repeat(4200));
    await expect(counter).toHaveText("4200 / 5000 caractères");
    await expect(message).toHaveAccessibleDescription(/4200 \/ 5000 caractères/);
  });

  test("cache le champ piège aux visiteurs, au clavier et aux lecteurs d'écran", async ({ page }) => {
    await page.goto("/contact");
    const trap = page.locator("input[name='contact_hp']");

    await expect(trap).toHaveAttribute("tabindex", "-1");
    await expect(page.getByRole("textbox", { name: "Laissez ce champ vide" })).toHaveCount(0);
    // Son enveloppe fait 1 px et rogne son contenu : rien ne s'affiche.
    const box = await page.locator("[data-honeypot]").boundingBox();
    expect(box?.width).toBeLessThanOrEqual(1);
    expect(box?.height).toBeLessThanOrEqual(1);
  });

  test("se parcourt au clavier, avec un focus visible", async ({ page }) => {
    await page.goto("/contact");
    const name = page.getByRole("textbox", { name: "Nom" });

    await name.focus();
    await page.keyboard.press("Tab");
    await expect(page.getByRole("textbox", { name: "E-mail" })).toBeFocused();
    // Le motif se place entre l'e-mail et le message : Tab y entre, Tab en sort.
    await page.keyboard.press("Tab");
    await expect(page.getByRole("radio", { name: "Alternance" })).toBeFocused();
    await page.keyboard.press("Tab");
    await expect(page.getByRole("textbox", { name: "Message" })).toBeFocused();
    const ring = await page
      .getByRole("textbox", { name: "Message" })
      .evaluate((element) => getComputedStyle(element).boxShadow);
    expect(ring).not.toBe("none");
  });
});

// La page du formulaire tient en un écran, pied de page compris : ordinateur, tablette et
// téléphone (390 × 664 et 375 × 667 : hauteur visible d'un iPhone, barres du navigateur ôtées).
for (const viewport of [
  { width: 1440, height: 900 },
  { width: 1366, height: 650 },
  { width: 768, height: 1024 },
  { width: 390, height: 664 },
  { width: 375, height: 667 },
]) {
  test(`la page tient en un écran sans défiler en ${viewport.width} × ${viewport.height}`, async ({
    page,
  }) => {
    await page.setViewportSize(viewport);
    await page.goto("/contact");

    await expect(page.getByRole("button", { name: "Envoyer le message" })).toBeInViewport();
    await expect(page.getByRole("contentinfo")).toBeInViewport();
    expect(
      await page.evaluate(() => document.documentElement.scrollHeight - window.innerHeight),
    ).toBeLessThanOrEqual(0);
  });
}

test.describe("contact sur le plus petit téléphone", () => {
  test.use({ viewport: { width: 320, height: 568 } });

  test("garde les champs tactiles et une adresse longue lisible", async ({ page }) => {
    await page.goto("/contact?motif=alternance");
    const alternance = page.getByRole("radio", { name: "Alternance" });
    await expect(alternance).toBeChecked();
    await page.evaluate(() => document.fonts.ready);
    const email = page.getByRole("textbox", { name: "E-mail" });
    for (const control of [page.getByRole("textbox", { name: "Nom" }), email, alternance]) {
      expect((await control.boundingBox())?.height).toBeGreaterThanOrEqual(44);
    }

    await email.fill("camille.martin@recrutement.equipe.infrastructure.exemple.fr");
    expect(await email.evaluate((field) => field.scrollHeight <= field.clientHeight)).toBe(true);
    expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBe(320);
  });

  test("le cadre du widget anti-spam n'élargit pas la page", async ({ page }) => {
    await page.goto("/contact");
    // Le widget réel fait au moins 300 px : on simule sa largeur dans son cadre.
    await page.locator("form .overflow-x-auto").evaluate((frame) => {
      const widget = document.createElement("div");
      widget.style.width = "300px";
      widget.style.height = "65px";
      frame.append(widget);
    });

    expect(
      await page.evaluate(
        () => document.documentElement.scrollWidth > document.documentElement.clientWidth,
      ),
    ).toBe(false);
  });
});

test.describe("contact sur mobile", () => {
  test.use({ viewport: { width: 375, height: 812 } });

  test("le formulaire et les accès directs tiennent sans défilement horizontal", async ({ page }) => {
    await page.goto("/contact");

    await expect(page.getByRole("textbox", { name: "Message" })).toBeVisible();
    // Sur téléphone, la liste des coordonnées laisse place à trois accès directs.
    const shortcuts = page.locator("[data-contact-shortcuts]");
    await expect(shortcuts.getByRole("link", { name: "Réserver un appel" })).toHaveAttribute(
      "href",
      /^https:\/\/cal\.com\//,
    );
    await expect(shortcuts.getByRole("link", { name: "E-mail" })).toHaveAttribute("href", /^mailto:/);
    await expect(shortcuts.getByRole("link", { name: "CV" })).toBeVisible();
    await expect(page.locator("[data-contact-channels]")).toBeHidden();
    expect(
      await page.evaluate(
        () => document.documentElement.scrollWidth > document.documentElement.clientWidth,
      ),
    ).toBe(false);
  });
});
