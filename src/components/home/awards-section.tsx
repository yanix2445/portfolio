import Image from "next/image";

import { CERTIFICATIONS, type Certification } from "@/lib/profile";

import { Laurel } from "./laurel";

const BODY = "relative grid w-[52%] justify-items-center";

// Sur téléphone, chaque organisme apparaît une seule fois, avec tous ses titres.
function AwardsByIssuer() {
  const groups = Map.groupBy(CERTIFICATIONS, (certificate) => certificate.issuer);

  return (
    <dl className="divide-y divide-border roomy:hidden">
      {Array.from(groups, ([issuer, certificates]) => (
        <div key={issuer} className="relative py-3.5 pl-16">
          <dt className="mb-1 text-lead font-semibold">
            <span className="absolute top-3.5 left-0 grid w-12 justify-items-center">
              {certificates.some(({ badge }) => badge) ? (
                certificates.map(({ badge, title }) =>
                  badge ? (
                    <Image
                      key={title}
                      src={badge}
                      alt=""
                      width={96}
                      height={96}
                      className="size-9 object-contain only:size-12"
                    />
                  ) : null,
                )
              ) : (
                <Laurel className="size-12 text-soft" />
              )}
            </span>
            {issuer}
          </dt>
          {certificates.map(({ title, verifyUrl }) => (
            <dd key={title} className="text-meta leading-snug text-soft not-first:mt-1">
              {verifyUrl ? (
                <a href={verifyUrl} target="_blank" rel="noopener noreferrer" className="underline underline-offset-4">
                  {title}
                </a>
              ) : (
                title
              )}
            </dd>
          ))}
        </div>
      ))}
    </dl>
  );
}

function Award({ certification }: { certification: Certification }) {
  const { issuer, title, badge, verifyUrl } = certification;
  const body = (
    <>
      {badge ? (
        <Image
          src={badge}
          // Décoratif : l'émetteur et le titre sont écrits juste dessous.
          alt=""
          width={96}
          height={96}
          className="aspect-square w-[30%] object-contain @2xs:mb-[1vh] @2xs:w-1/2"
        />
      ) : null}
      <span className="font-display text-wreath uppercase">{issuer}</span>
      <span className="mt-[1.1vh] text-caption text-soft">{title}</span>
    </>
  );

  return (
    <li
      className="@container relative grid aspect-[1.08] shrink-0 grow-0 place-items-center text-center basis-[calc((100%-3vw)/4)]"
      data-reveal="laurel"
    >
      <Laurel className="absolute inset-0 size-full text-foreground opacity-90" />
      {verifyUrl ? (
        <a href={verifyUrl} target="_blank" rel="noopener noreferrer" className={BODY} data-laurel-body>
          {body}
        </a>
      ) : (
        <div className={BODY} data-laurel-body>
          {body}
        </div>
      )}
    </li>
  );
}

// Une couronne de laurier par certification. Sans badge fourni : organisme et intitulé.
export function AwardsSection() {
  return (
    <section
      aria-labelledby="awards-title"
      className="px-gutter pt-10 pb-8 compact:border-t roomy:pt-[4vh] roomy:pb-[16vh]"
      data-reveal-group
    >
      <h2 id="awards-title" className="mb-4 compact:type-poster compact:text-display-lg roomy:type-label roomy:mb-[5vh] roomy:text-center roomy:text-primary">
        Certifications
      </h2>
      <AwardsByIssuer />
      <ul className="hidden flex-wrap justify-center gap-x-[1vw] gap-y-[2vh] roomy:flex">
        {CERTIFICATIONS.map((certification) => (
          <Award key={`${certification.issuer}-${certification.title}`} certification={certification} />
        ))}
      </ul>
    </section>
  );
}
