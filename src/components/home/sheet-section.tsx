import { Blocks, ClipboardList, CodeXml, Headset, Monitor, Network, Server, ShieldCheck } from "lucide-react";

import { FIELD_WORK, SHEET, type SheetRow } from "@/lib/profile";

// Sur téléphone, associer les familles de longueur proche sur une même ligne.
// La formation figure déjà dans le parcours.
const SKILL_GRID = {
  Systèmes: Monitor,
  Microsoft: Blocks,
  Réseaux: Network,
  Support: Headset,
  Virtualisation: Server,
  Sécurité: ShieldCheck,
  Code: CodeXml,
  Méthodes: ClipboardList,
} satisfies Record<Exclude<(typeof SHEET)[number]["label"], "Formation">, typeof Monitor>;

// Limiter l'accent aux termes principaux pour garder les précisions en retrait.
const KEY_SKILLS =
  /\b(Windows Server|Linux|Active Directory|Intune|Microsoft 365|TCP\/IP|VLAN|N1\/N2|VMware|OPNsense|PowerShell|Rédaction de procédures)\b/;

function MobileSkills({ text }: { text: string }) {
  return text.split(KEY_SKILLS).map((part, index) =>
    index % 2 === 0 ? part : (
      <strong key={index} className="font-semibold text-foreground">
        {part === "Microsoft 365" ? "Microsoft\u00a0365" : part}
      </strong>
    ),
  );
}

function SkillItems({ row, mobile = false }: { row: SheetRow; mobile?: boolean }) {
  const { items, mobileItems, mobileDetails } = row;
  const aside = mobile ? row.aside : row.desktopAside ?? row.aside;
  return (
    <>
      {mobile ? <MobileSkills text={mobileItems ?? items} /> : items}
      {mobile && mobileDetails && `, ${mobileDetails}`}
      {aside && (
        <span className="font-normal text-muted-foreground compact:block">
          <span className="compact:hidden"> · </span>
          {aside}
        </span>
      )}
    </>
  );
}

function SkillGrid() {
  return (
    <div className="@container roomy:hidden">
      <div className="mb-1 rounded-xl bg-secondary px-4 py-3.5">
        <p className="type-label text-balance text-primary">{FIELD_WORK.context}</p>
        <p className="mt-1.5 text-body-sm text-balance">{FIELD_WORK.text}</p>
      </div>
      <dl className="grid gap-x-4 @min-[17rem]:grid-cols-2 @sm:gap-x-6">
        {Object.entries(SKILL_GRID).map(([label, Icon]) => {
          const row = SHEET.find((item) => item.label === label)!;
          return (
            <div key={label} className="py-3 nth-[n+3]:border-t @max-[17rem]:nth-2:border-t">
              <dt className="mb-1 flex items-center gap-1.5 text-body-sm font-bold @xs:gap-2 @xs:text-lead">
                <Icon className="size-4.5 shrink-0 text-primary @xs:size-5" aria-hidden />
                {label}
              </dt>
              <dd className="text-meta leading-snug text-pretty text-soft">
                <SkillItems row={row} mobile />
              </dd>
            </div>
          );
        })}
      </dl>
    </div>
  );
}

// Sur grand écran, toutes les familles sont visibles à côté du titre épinglé.
export function SheetSection() {
  return (
    <section
      aria-labelledby="sheet-title"
      className="grid items-start gap-6 border-t border-border px-gutter pt-10 pb-6 roomy:grid-cols-[0.78fr_1.22fr] roomy:gap-[4vw] roomy:pt-[16vh] roomy:pb-[12vh]"
      data-reveal-group
    >
      <div data-sheet-aside>
        <p className="type-label mb-[1.6vh] text-primary compact:hidden">Compétences</p>
        <h2 id="sheet-title" className="type-poster text-display-lg" data-reveal="title">
          <span className="roomy:hidden">Compétences</span>
          <span className="compact:hidden">Fiche technique</span>
        </h2>
        <p className="mt-[3vh] text-body text-soft compact:hidden roomy:max-w-[26vw]">
          Ce que je sais installer, administrer et dépanner, en production ou dans mes labs.
        </p>
      </div>
      <SkillGrid />
      <dl className="compact:hidden" data-sheet-list>
        {SHEET.map((row) => (
          <div
            key={row.label}
            className="grid items-baseline gap-1.5 border-t border-border py-4.5 last:border-b md:grid-cols-[13vw_1fr] md:gap-[2vw] md:py-[2.3vh]"
            data-reveal="row"
          >
            <dt className="type-label text-muted-foreground">{row.label}</dt>
            <dd className="text-lead">
              <SkillItems row={row} />
            </dd>
          </div>
        ))}
      </dl>
    </section>
  );
}
