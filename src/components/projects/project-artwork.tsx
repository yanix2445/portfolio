import { Blocks, CodeXml, Layers, Network, Server, ShieldCheck } from "lucide-react";

import type { ProjectDomain } from "@/lib/projects";

export const DOMAIN_ICONS = {
  systemes: Server,
  reseau: Network,
  securite: ShieldCheck,
  virtualisation: Layers,
  code: CodeXml,
  autre: Blocks,
};

// Les visuels suivent le domaine, indépendamment du rang et du nombre de projets.
export function DomainArtwork({ domain }: { domain: ProjectDomain }) {
  if (domain === "systemes") return <ServerArtwork />;
  if (domain === "virtualisation") return <LayersArtwork />;
  if (domain === "code") return <KiteArtwork />;
  const Icon = DOMAIN_ICONS[domain];
  return <Icon aria-hidden className="mx-auto size-4/5" strokeWidth={1} />;
}

function LayersArtwork() {
  return (
    <svg aria-hidden viewBox="0 0 160 140" className="size-full fill-none stroke-current" strokeWidth="2" strokeLinejoin="round">
      <path d="M5 100 80 138 155 100M5 40 80 2 155 40M21 32v76m118-76v76" strokeWidth="1" strokeDasharray="3 4" opacity=".55" />
      {[60, 33, 6].map((y, index) => (
        <g key={y} transform={`translate(0 ${y})`}>
          <path d="m23 32 57 29 57-29v9L80 70 23 41z" className="fill-background" />
          <path d="m80 61 57-29v9L80 70z" className="fill-foreground" />
          <path d="m23 32 57-29 57 29-57 29z" className={index === 1 ? "fill-primary" : "fill-foreground"} />
        </g>
      ))}
      <path d="m51.5 23.5 57 29m0-29-57 29" />
      <path d="m80 38 28.5-14.5L137 38l-28.5 14.5z" className="fill-primary" />
    </svg>
  );
}

function KiteArtwork() {
  return (
    <svg aria-hidden viewBox="0 0 160 140" className="size-full fill-none stroke-current" strokeWidth="2" strokeLinejoin="round">
      <path d="M12 128c24 5 64-9 58-26-6-15-31 6-14 16 24 13 53-10 57-26" strokeDasharray="4 5" />
      <path d="M14 54 144 9l-39 99-33-28-20 12 1-27z" className="fill-foreground stroke-background" />
      <path d="m53 65 91-56-70 70-22 13z" className="fill-primary stroke-background" />
      <path d="m52 92 13-21 7 9z" className="fill-background stroke-background" />
      <path d="m65 71 79-62-39 99z" className="fill-primary stroke-background" />
      <path d="m105 108 39-99-55 84z" className="fill-foreground stroke-background" />
    </svg>
  );
}

// Illustration de l'affiche, en trois encres comme sur l'accueil.
function ServerArtwork() {
  return (
    <svg aria-hidden viewBox="0 0 160 152" className="w-full fill-none stroke-current" strokeLinejoin="round">
      <path d="M0 104 80 144 160 104M0 90 80 130 160 90M0 76 80 116 160 76M0 62 80 102 160 62M0 48 80 88 160 48M0 34 80 74 160 34" opacity=".22" />
      {[-56, -28, 0, 28, 56].map((x) => (
        <path key={x} transform={`translate(${x})`} d="M0 112 160 32M0 32 160 112" opacity=".2" />
      ))}
      <path d="m23 105 53-27 63 31-54 28z" className="fill-current" />
      {[58, 31, 4].map((y) => (
        <g key={y} transform={`translate(0 ${y})`} strokeWidth="2">
          <path d="m29 31 51-25 51 25v18L80 74 29 49z" className="fill-primary" />
          <path d="m29 31 51 25v18L29 49z" className="fill-current" />
          <path d="m80 56 51-25v18L80 74z" className="fill-foreground" />
          <path d="m38 44 14 7m7 3.5 4 2" className="stroke-primary" strokeLinecap="round" />
          <path d="M111 48v6m5-8.5v6m5-8.5v6" strokeLinecap="round" />
        </g>
      ))}
    </svg>
  );
}
