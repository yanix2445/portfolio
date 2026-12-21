import { frenchSpacing } from "@/lib/typography";
import { VEILLE } from "@/lib/veille";

const VIEWS = [
  { id: "articles", label: "Articles", panel: "veille-articles" },
  { id: "method", label: "Ma méthode", panel: "veille-intro" },
];

export function VeilleIntro() {
  const { intro, question, position, method } = VEILLE;
  return (
    <>
      <header className="md:grid md:grid-cols-[1.15fr_0.85fr] md:items-end md:gap-[6vw]">
        <h1 id="veille-title" className="type-poster pt-[0.1em] text-display-xl max-md:text-display-fit">
          Veille
        </h1>
        <p className="mt-3 text-lead text-soft md:hidden">L’IA dans l’administration réseau</p>
        <p className="hidden max-w-[46ch] pb-[1vw] text-body text-soft md:block">
          {frenchSpacing(intro)}
        </p>
      </header>

      {/* Les deux vues mobiles restent accessibles au clavier et sans JavaScript. */}
      <div role="radiogroup" aria-label="Veille technologique" className="mt-6 flex gap-6 border-b border-border md:hidden">
        {VIEWS.map(({ id, label, panel }) => (
          <label key={id} className="min-h-11 cursor-pointer">
            <input
              type="radio"
              name="veille-view"
              id={`veille-view-${id}`}
              aria-controls={panel}
              defaultChecked={id === "articles"}
              className="peer sr-only"
            />
            <span className="flex min-h-11 items-center border-b-2 border-transparent text-button text-muted-foreground transition-colors active:text-primary peer-checked:border-primary peer-checked:text-foreground peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-ring">
              {label}
            </span>
          </label>
        ))}
      </div>

      <section
        id="veille-intro"
        aria-label="Présentation de la veille"
        className="max-md:hidden max-md:py-6 max-md:group-has-[#veille-view-method:checked]/veille:block md:mt-[7vh] md:border-t md:border-border md:pt-[6vh]"
        data-veille-intro
      >
        <blockquote className="max-w-[38ch] text-synopsis text-balance">
          <p>« {frenchSpacing(question)} »</p>
        </blockquote>
        <p className="mt-4 max-w-[60ch] text-lead md:mt-[4vh]">
          {position.ai} <span className="text-primary">{position.admin}</span>
        </p>
        <div className="mt-6 max-w-[60ch] space-y-4 text-body text-soft md:hidden">
          <p>{frenchSpacing(intro)}</p>
          <p>{frenchSpacing(method)}</p>
        </div>
      </section>
    </>
  );
}
