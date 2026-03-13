import { Badge } from "@/components/ui/badge";
import { BohrRutherfordDiagram } from "@/components/bohr-rutherford-diagram";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";

const physicalProperties = ["Malleable", "Ductility", "Lustrous", "Hard", "Dense"];

const chemicalProperties = ["Does not rust or oxidize.", "Powerful catalyst."];

const commonUses = [
  "Catalytic converters in cars",
  "Fuel cells",
  "Electrical contacts",
  "High-end jewelry",
];

const careers = [
  "Goldsmiths",
  "Miners",
  "Machine Operators",
  "Automotive Catalyst Producers",
  "Glass Manufacturers",
  "Hydrogen Fuel Cell Techs",
  "Refinery Operators",
  "Scrap Processors",
];

const sources = [
  "https://commons.wikimedia.org/wiki/File:78_platinum_%28Pt%29_enhanced_Bohr_model.png",
  "https://www.indeed.com/career-advice/finding-a-job/best-paying-jobs-in-precious-metals",
  "https://en.wikipedia.org/wiki/Platinum",
  "https://ptable.com/?lang=en#Properties",
  "https://thecanadianencyclopedia.ca/en/article/platinum#:~:text=In%20its%20native%20form%2C%20platinum,was%20isolated%20as%20an%20element.",
];

const subatomicParticles = [
  { label: "Protons", value: 78, accent: "Positive charge" },
  { label: "Electrons", value: 78, accent: "Negative charge" },
  { label: "Neutrons", value: 117, accent: "Neutral charge" },
];

export default function Home() {
  return (
    <div className="relative min-h-screen overflow-x-hidden px-4 py-10 sm:px-8 sm:py-14">
      <div className="pointer-events-none absolute -left-20 top-16 h-72 w-72 rounded-full bg-white/14 blur-3xl" />
      <div className="pointer-events-none absolute right-0 top-1/3 h-72 w-72 rounded-full bg-slate-200/10 blur-3xl" />
      <div className="pointer-events-none absolute -bottom-8 left-1/3 h-80 w-80 rounded-full bg-zinc-300/10 blur-3xl" />

      <main className="relative mx-auto w-full max-w-6xl space-y-8">
        <section className="reveal glass-panel rounded-3xl p-6 md:p-10">
          <div className="mb-5 flex flex-wrap items-center gap-3">
            <Badge className="border border-white/20 bg-white/10 text-zinc-100 shadow-[inset_0_1px_0_rgba(255,255,255,0.18)]">Platinum Element Research</Badge>
            <Badge className="border border-zinc-200/18 bg-zinc-300/10 text-zinc-200">Transition Metal</Badge>
          </div>
          <h1 className="bg-gradient-to-r from-white via-zinc-100 to-slate-400 bg-clip-text font-[family-name:var(--font-heading)] text-5xl leading-tight text-transparent sm:text-6xl md:text-7xl">
            Platinum
          </h1>
        </section>

        <section className="reveal reveal-delay-1 glass-panel rounded-3xl p-6 md:p-8">
          <div className="mb-5 flex items-center justify-between gap-3">
            <h2 className="font-[family-name:var(--font-heading)] text-3xl text-zinc-50">Part 1: Element Info</h2>
          </div>

          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            <Card className="border-white/12 bg-zinc-900/55 text-zinc-100 shadow-[inset_0_1px_0_rgba(255,255,255,0.08)]">
              <CardHeader className="pb-2">
                <CardTitle className="text-xs uppercase tracking-[0.18em] text-zinc-400">Symbol</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-4xl font-bold text-zinc-50">Pt</p>
              </CardContent>
            </Card>
            <Card className="border-white/12 bg-zinc-900/55 text-zinc-100 shadow-[inset_0_1px_0_rgba(255,255,255,0.08)]">
              <CardHeader className="pb-2">
                <CardTitle className="text-xs uppercase tracking-[0.18em] text-zinc-400">Atomic Number</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-4xl font-bold text-zinc-50">78</p>
              </CardContent>
            </Card>
            <Card className="border-white/12 bg-zinc-900/55 text-zinc-100 shadow-[inset_0_1px_0_rgba(255,255,255,0.08)]">
              <CardHeader className="pb-2">
                <CardTitle className="text-xs uppercase tracking-[0.18em] text-zinc-400">Atomic Mass</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-4xl font-bold text-zinc-50">195.08</p>
              </CardContent>
            </Card>
            <Card className="border-white/12 bg-zinc-900/55 text-zinc-100 shadow-[inset_0_1px_0_rgba(255,255,255,0.08)]">
              <CardHeader className="pb-2">
                <CardTitle className="text-xs uppercase tracking-[0.18em] text-zinc-400">Group</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-lg font-semibold text-zinc-100">Transition Metals</p>
              </CardContent>
            </Card>
          </div>

          <div className="mt-6 grid gap-4 md:grid-cols-3 md:items-stretch">
            <Card className="border-white/12 bg-zinc-950/40 text-zinc-100 md:h-full">
              <CardHeader>
                <CardTitle className="text-xl text-zinc-100">Subatomic Particles</CardTitle>
              </CardHeader>
              <CardContent className="grid flex-1 gap-3 md:auto-rows-fr">
                {subatomicParticles.map((particle) => (
                  <div
                    key={particle.label}
                    className="flex min-h-0 flex-col justify-between rounded-2xl border border-white/10 bg-white/6 p-4 shadow-[inset_0_1px_0_rgba(255,255,255,0.05)]"
                  >
                    <div>
                      <p className="text-[0.7rem] font-semibold uppercase tracking-[0.18em] text-zinc-400">{particle.label}</p>
                      <p className="mt-3 text-4xl font-bold leading-none text-zinc-50">{particle.value}</p>
                    </div>
                    <p className="mt-4 text-sm text-zinc-300/80">{particle.accent}</p>
                  </div>
                ))}
              </CardContent>
            </Card>

            <Card className="border-white/12 bg-zinc-950/40 text-zinc-100 md:col-span-2 md:h-full">
              <CardHeader>
                <CardTitle className="text-xl text-zinc-100">Bohr-Rutherford Diagram</CardTitle>
              </CardHeader>
              <CardContent>
                <BohrRutherfordDiagram className="rounded-xl border border-white/12 bg-zinc-950/60 p-3 shadow-[inset_0_1px_0_rgba(255,255,255,0.06)]" />
              </CardContent>
            </Card>
          </div>

          <div className="mt-6 grid gap-4 lg:grid-cols-3">
            <Card className="border-white/12 bg-zinc-950/40 text-zinc-100">
              <CardHeader>
                <CardTitle className="text-xl text-zinc-100">5 Physical Properties</CardTitle>
              </CardHeader>
              <CardContent>
                <ul className="list-disc space-y-1 pl-5 text-zinc-200/85 marker:text-zinc-300">
                  {physicalProperties.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </CardContent>
            </Card>

            <Card className="border-white/12 bg-zinc-950/40 text-zinc-100">
              <CardHeader>
                <CardTitle className="text-xl text-zinc-100">2 Chemical Properties</CardTitle>
              </CardHeader>
              <CardContent>
                <ul className="list-disc space-y-1 pl-5 text-zinc-200/85 marker:text-zinc-300">
                  {chemicalProperties.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </CardContent>
            </Card>

            <Card className="border-white/12 bg-zinc-950/40 text-zinc-100">
              <CardHeader>
                <CardTitle className="text-xl text-zinc-100">Common Uses</CardTitle>
              </CardHeader>
              <CardContent>
                <ul className="list-disc space-y-1 pl-5 text-zinc-200/85 marker:text-zinc-300">
                  {commonUses.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </CardContent>
            </Card>
          </div>

          <div className="mt-6 grid gap-4 md:grid-cols-2">
            <Card className="border-white/12 bg-zinc-950/40 text-zinc-100">
              <CardHeader>
                <CardTitle className="text-xl text-zinc-100">Element Discovery</CardTitle>
              </CardHeader>
              <CardContent className="space-y-2 text-zinc-200/85">
                <p>
                  <span className="font-semibold text-zinc-100">Who:</span> Antonio de Ulloa wrote the first known reference in 1557.
                </p>
                <p>
                  <span className="font-semibold text-zinc-100">When:</span> 1750 was when it was first documented as a new element.
                </p>
                <p>
                  <span className="font-semibold text-zinc-100">Where:</span> Found as white nuggets in Colombia and Peru.
                </p>
              </CardContent>
            </Card>

            <Card className="border-white/12 bg-zinc-950/40 text-zinc-100">
              <CardHeader>
                <CardTitle className="text-xl text-zinc-100">Common Compounds</CardTitle>
              </CardHeader>
              <CardContent className="space-y-2 text-zinc-200/85">
                <p>Adams Catalyst (PtO2)</p>
                <p>Sperrylite (Pt As2)</p>
                <p>Platinum cyanide (Pt(CN)2)</p>
              </CardContent>
            </Card>
          </div>
        </section>

        <section className="reveal reveal-delay-2 glass-panel rounded-3xl p-6 md:p-8">
          <h2 className="font-[family-name:var(--font-heading)] text-3xl text-zinc-50">Part 2: Impacts of the Element</h2>
          <div className="mt-6 grid gap-4 md:grid-cols-2">
            <Card className="border-white/12 bg-zinc-950/40 text-zinc-100">
              <CardHeader>
                <CardTitle className="text-xl text-zinc-100">Where It Is Found and How It Is Extracted</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3 text-zinc-200/85">
                <p>
                  80% of the world&apos;s platinum comes from the Bushveld Complex in South Africa. It is found deep in bedrock.
                </p>
                <p>
                  It is mined underground 1 km deep and then crushed and milled into fine powder.
                </p>
              </CardContent>
            </Card>

            <Card className="border-white/12 bg-zinc-950/40 text-zinc-100">
              <CardHeader>
                <CardTitle className="text-xl text-zinc-100">Environmental Impacts</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3 text-zinc-200/85">
                <p>
                  Smelting requires lots of fuel, so burning fuel to make heat also has deposits and side effects, such as carbon deposits and lots of gas emissions.
                </p>
                <p>
                  Acid from the mines can go into the water supply and damage it.
                </p>
                <p>
                  You also lose lots of trees and land to mining, because to dig deep, you need to go down in a cone shape to make sure you can get out easily and rocks do not collapse onto you while mining.
                </p>
                <p>
                  Mining also gives off lots of greenhouse gases, as you need fuel for everything, like running trucks, running machines, heating, cooling, and smelting.
                </p>
              </CardContent>
            </Card>
          </div>

          <Card className="mt-4 border-white/12 bg-zinc-950/40 text-zinc-100">
            <CardHeader>
              <CardTitle className="text-xl text-zinc-100">Careers Related to Element Use, Production, or Disposal</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="flex flex-wrap gap-2">
                {careers.map((career) => (
                  <Badge key={career} className="border border-white/14 bg-white/8 text-zinc-100 hover:bg-white/14">
                    {career}
                  </Badge>
                ))}
              </div>
            </CardContent>
          </Card>
        </section>

        <section className="reveal reveal-delay-3 glass-panel rounded-3xl p-6 md:p-8">
          <h2 className="font-[family-name:var(--font-heading)] text-2xl text-zinc-50">Sources</h2>
          <p className="mt-2 text-sm text-zinc-400">List of websites used:</p>
          <Separator className="my-4 bg-white/10" />
          <ul className="space-y-2 break-words text-sm text-zinc-200/85 sm:text-base">
            {sources.map((source) => (
              <li key={source}>
                <a
                  href={source}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="underline decoration-zinc-300/70 underline-offset-4 transition-colors hover:text-white"
                >
                  {source}
                </a>
              </li>
            ))}
          </ul>
        </section>
      </main>
    </div>
  );
}
