import { createFileRoute } from "@tanstack/react-router";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { PageTitle } from "@/components/PageTitle";

const faqs: [string, string][] = [
  [
    "Quand et où se déroule le Kokowa 2026 ?",
    "La 47ᵉ édition du Sabre National se tient à l'arène de lutte traditionnelle Langa Langa de Zinder, pendant dix jours de compétition.",
  ],
  [
    "Comment soutenir un lutteur ?",
    "Rendez-vous sur la page Lutteurs ou Score et appuyez sur le cœur de votre lutteur préféré. Votre like s'ajoute immédiatement à son compteur.",
  ],
  [
    "Puis-je liker plusieurs lutteurs ?",
    "Oui, vous pouvez soutenir autant de lutteurs que vous le souhaitez. Un nouvel appui sur le cœur retire votre like.",
  ],
  [
    "Que signifie « Nouvelle ère, nouveau code » ?",
    "Cette édition introduit un nouveau code de la lutte : arbitrage modernisé, règles de pesée et déroulement des combats revus.",
  ],
  [
    "Comment est désigné le vainqueur ?",
    "Les lutteurs s'affrontent par élimination directe. Le vainqueur de la finale remporte le sabre national, plus haute distinction de la lutte traditionnelle nigérienne.",
  ],
  [
    "Où suivre les combats en direct ?",
    "La page Score affiche le combat en cours, les combats terminés et ceux à venir, avec le nombre de likes en temps réel. Elle est aussi projetée sur l'écran géant de l'arène.",
  ],
];

export const Route = createFileRoute("/faq")({
  head: () => ({
    meta: [
      { title: "FAQ — Kokowa Zinder 2026" },
      {
        name: "description",
        content: "Toutes les réponses à vos questions sur le Sabre National 2026.",
      },
      { property: "og:title", content: "FAQ — Kokowa Zinder 2026" },
      {
        property: "og:description",
        content: "Toutes les réponses à vos questions sur le Sabre National 2026.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Faq,
});

function Faq() {
  return (
    <div className="mx-auto max-w-3xl px-4">
      <PageTitle kicker="Questions fréquentes" title="FAQ" />
      <Accordion type="single" collapsible className="space-y-3">
        {faqs.map(([q, a]) => (
          <AccordionItem
            key={q}
            value={q}
            className="rounded-2xl border border-primary/20 bg-card px-6 backdrop-blur"
          >
            <AccordionTrigger className="text-left text-lg font-semibold hover:no-underline">
              {q}
            </AccordionTrigger>
            <AccordionContent className="text-base text-muted-foreground">{a}</AccordionContent>
          </AccordionItem>
        ))}
      </Accordion>
    </div>
  );
}
