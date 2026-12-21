import type { Metadata } from "next";

import { ContactSection } from "@/components/contact/contact-section";
import { PageHeader } from "@/components/layout/page-header";
import { Catalog } from "@/components/projects/catalog";
import { getProjects } from "@/lib/content";

export const metadata: Metadata = {
  title: "Projets systèmes et réseaux",
  description:
    "Mes projets en cours : un lab Active Directory sous Windows Server 2025, un homelab Proxmox et Docker, et une app macOS.",
  alternates: { canonical: "/projets" },
};

export default async function ProjetsPage() {
  const projects = await getProjects();

  return (
    <>
      <section
        aria-labelledby="catalog-title"
        className="px-gutter pt-3 pb-8 md:pt-[12vh] md:pb-[14vh]"
      >
        <Catalog projects={projects}>
          <PageHeader
            id="catalog-title"
            title={
              <>
                <span className="max-md:sr-only">Tous les projets</span>
                <span aria-hidden className="md:hidden">Projets</span>
              </>
            }
          >
            Mes projets en entreprise, en formation et chez moi.
          </PageHeader>
        </Catalog>
      </section>

      <ContactSection page="projets" />
    </>
  );
}
