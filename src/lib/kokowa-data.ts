import l1 from "@/assets/lutteur-1.webp";
import l2 from "@/assets/lutteur-2.webp";
import l3 from "@/assets/lutteur-3.webp";
import l4 from "@/assets/lutteur-4.webp";
import l5 from "@/assets/lutteur-5.webp";
import l6 from "@/assets/lutteur-6.webp";
import l7 from "@/assets/lutteur-7.webp";
import l8 from "@/assets/lutteur-8.webp";
import l9 from "@/assets/lutteur-9.webp";
import l10 from "@/assets/lutteur-10.webp";
import l11 from "@/assets/lutteur-11.webp";
import l12 from "@/assets/lutteur-12.webp";
import c1 from "@/assets/combat-01.webp";
import c3 from "@/assets/combat-03.webp";
import c6 from "@/assets/combat-06.webp";
import c8 from "@/assets/combat-08.webp";
import c13 from "@/assets/combat-13.webp";
import c20 from "@/assets/combat-20.webp";
import sup from "@/assets/supporters.webp";
import supporterNiger from "@/assets/supporter-niger.webp";
import combatSol from "@/assets/combat-sol.webp";
import sableProjection from "@/assets/sable-projection.webp";
import coinsRing from "@/assets/coins-du-ring.webp";
import newsNouveauCode from "@/assets/Image1.jpg";
import newsIman from "@/assets/Image2.jpg";
import newsInstallation from "@/assets/Image3.png";

export type Wrestler = {
  id: string;
  name: string;
  nickname: string;
  region: string;
  wins: number;
  losses: number;
  baseLikes: number;
  photo: string;
};

export const wrestlers: Wrestler[] = [
  {
    id: "issaka",
    name: "Issaka Issaka",
    nickname: "Le Roc de Tahoua",
    region: "Tahoua",
    wins: 42,
    losses: 6,
    baseLikes: 1840,
    photo: l1,
  },
  {
    id: "kadri",
    name: "Kadri Abdou",
    nickname: "Tonnerre du Damagaram",
    region: "Zinder",
    wins: 38,
    losses: 9,
    baseLikes: 2210,
    photo: l2,
  },
  {
    id: "salissou",
    name: "Salissou Garba",
    nickname: "Le Lion de Maradi",
    region: "Maradi",
    wins: 35,
    losses: 8,
    baseLikes: 1675,
    photo: l3,
  },
  {
    id: "moussa",
    name: "Moussa Harouna",
    nickname: "Le Mur",
    region: "Dosso",
    wins: 31,
    losses: 11,
    baseLikes: 1320,
    photo: l4,
  },
  {
    id: "hamidou",
    name: "Hamidou Seyni",
    nickname: "L'Éclair",
    region: "Tillabéri",
    wins: 29,
    losses: 10,
    baseLikes: 1190,
    photo: l5,
  },
  {
    id: "aboubacar",
    name: "Aboubacar Ali",
    nickname: "Fils du désert",
    region: "Agadez",
    wins: 27,
    losses: 7,
    baseLikes: 1045,
    photo: l6,
  },
  {
    id: "laouali",
    name: "Laouali Maman",
    nickname: "Le Baobab",
    region: "Diffa",
    wins: 25,
    losses: 12,
    baseLikes: 980,
    photo: l7,
  },
  {
    id: "souley",
    name: "Souleymane Idi",
    nickname: "Le Prince",
    region: "Niamey",
    wins: 24,
    losses: 9,
    baseLikes: 1410,
    photo: l8,
  },
  {
    id: "ibrahim",
    name: "Ibrahim Dan Kané",
    nickname: "Main de fer",
    region: "Zinder",
    wins: 22,
    losses: 8,
    baseLikes: 1530,
    photo: l9,
  },
  {
    id: "abdoulaye",
    name: "Abdoulaye Sani",
    nickname: "Le Taureau",
    region: "Maradi",
    wins: 21,
    losses: 10,
    baseLikes: 870,
    photo: l10,
  },
  {
    id: "yacouba",
    name: "Yacouba Gado",
    nickname: "Le Sage",
    region: "Tahoua",
    wins: 19,
    losses: 6,
    baseLikes: 760,
    photo: l11,
  },
  {
    id: "nassirou",
    name: "Nassirou Bako",
    nickname: "La Panthère",
    region: "Dosso",
    wins: 18,
    losses: 9,
    baseLikes: 690,
    photo: l12,
  },
];

export const getWrestler = (id: string) => wrestlers.find((w) => w.id === id);

export const gallery = [
  { src: c1, caption: "Les arènes en ébullition" },
  { src: c3, caption: "L'empoignade, instant de vérité" },
  { src: c6, caption: "Force et technique au cœur du sable" },
  { src: c8, caption: "Chaque prise compte" },
  { src: c13, caption: "La tradition se transmet" },
  { src: c20, caption: "Le sabre attend son champion" },
  { src: supporterNiger, caption: "Aux couleurs du Niger" },
  { src: combatSol, caption: "Au sol, personne ne lâche" },
  { src: sableProjection, caption: "Le sable vole sous la prise" },
  { src: coinsRing, caption: "Les consignes entre deux combats" },
];

export const supportersPhoto = sup;

export const currentBout = {
  a: "kadri",
  b: "issaka",
  round: "Demi-finale",
  ring: "Arène Langa Langa",
};

export const upcomingBouts = [
  { a: "salissou", b: "souley", time: "16:30" },
  { a: "ibrahim", b: "aboubacar", time: "17:10" },
  { a: "hamidou", b: "moussa", time: "17:50" },
];

export const history = [
  { year: 2025, city: "Dosso", champion: "Issaka Issaka", region: "Tahoua", edition: 46 },
  { year: 2024, city: "Tillabéri", champion: "Kadri Abdou", region: "Zinder", edition: 45 },
  { year: 2023, city: "Tahoua", champion: "Issaka Issaka", region: "Tahoua", edition: 44 },
  { year: 2022, city: "Agadez", champion: "Salissou Garba", region: "Maradi", edition: 43 },
  { year: 2021, city: "Maradi", champion: "Kadri Abdou", region: "Zinder", edition: 42 },
  { year: 2019, city: "Diffa", champion: "Moussa Harouna", region: "Dosso", edition: 41 },
  { year: 2018, city: "Niamey", champion: "Hamidou Seyni", region: "Tillabéri", edition: 40 },
];

export const news = [
  {
    id: 1,
    date: "1 déc. 2026",
    tag: "Règlement",
    title: "80 lutteurs. Un seul Sabre. De nouvelles règles.",
    excerpt:
      "Nouveau code, nouvelle ère : les lutteurs ne défendent plus leur région, chacun combat en son nom. Le plateau passe de 128 à 80 lutteurs. Organisation, logistique et sécurité confirmées en Conseil des Ministres.",
    img: newsNouveauCode,
  },
  {
    id: 2,
    date: "27 nov. 2026",
    tag: "Cérémonie",
    title: "C'est parti pour la 47ᵉ édition !",
    excerpt:
      "Le Centre International de Conférences Mahatma Gandhi a accueilli l'installation officielle du Comité National d'Organisation, sous le patronage du Ministre Sidi Mohamed Almahmoud, avec une mention spéciale aux influenceurs.",
    img: newsInstallation,
  },
  {
    id: 3,
    date: "27 nov. 2026",
    tag: "Partenaires",
    title: "IMAN, partenaire du Sabre National pour la 3ᵉ année",
    excerpt:
      "Après Tahoua 2025, saluée par le Ministère, IMAN accompagne pour la 3ᵉ année consécutive le Sabre National. 50 ans d'héritage, une nouvelle ère.",
    img: newsIman,
  },
];

export const finishedBouts = [
  { a: "salissou", b: "moussa", winner: "salissou", time: "14:10", how: "Chute au sol" },
  { a: "ibrahim", b: "hamidou", winner: "hamidou", time: "14:50", how: "Décision des arbitres" },
  { a: "souley", b: "aboubacar", winner: "souley", time: "15:30", how: "Chute au sol" },
];

// Un lutteur est éliminé dès qu'il a perdu un combat terminé ; les autres
// restent en lice.
export const eliminatedWrestlerIds = new Set(
  finishedBouts.map((b) => (b.winner === b.a ? b.b : b.a)),
);

export const liveEvents = [
  { t: "00:12", text: "Les deux lutteurs entrent dans l'arène sous les tambours." },
  { t: "01:05", text: "Première empoignade, prise à la ceinture." },
  { t: "02:40", text: "Avertissement de l'arbitre pour sortie de l'arène." },
  { t: "03:18", text: "Tentative de projection, le public se lève." },
];
