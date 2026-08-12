import { readFileSync, writeFileSync } from "node:fs";

const ex = JSON.parse(
  readFileSync("docs/research/orkin.com/pest-control/extracted.json", "utf8")
);
const slugify = (s) =>
  s.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "");

const pests = ex.pests.map((p) => {
  const name = p.slug || slugify(p.label) || "pest";
  const href = p.slug
    ? "/pest-control/" + p.slug
    : p.label.toLowerCase().includes("termite")
      ? "/termite-control"
      : "/pest-control";
  return { label: p.label, href, icon: "/images/pest-control/pest-" + name + ".png" };
});

const steps = ex.steps.map((s, i) => ({
  num: String(i + 1).padStart(2, "0"),
  title: s.title,
  desc: s.desc,
}));

const g = ex.guarantee;

let out = `// Content extracted from https://www.orkin.com/pest-control (Contentful).\n\n`;
out += `export interface PestCard { label: string; href: string; icon: string; }\n`;
out += `export interface ProcessStep { num: string; title: string; desc: string; }\n`;
out += `export interface Faq { question: string; answer: string; }\n\n`;
out += `export const PC_PESTS: PestCard[] = ${JSON.stringify(pests, null, 2)};\n\n`;
out += `export const PC_STEPS: ProcessStep[] = ${JSON.stringify(steps, null, 2)};\n\n`;
out += `export const PC_GUARANTEE = {\n`;
out += `  eyebrow: "The Orkin Guarantee",\n`;
out += `  headline: "Your Satisfaction Guaranteed — or Your Money Back",\n`;
out += `  description: ${JSON.stringify(g.desc)},\n`;
out += `  image: "/images/pest-control/guarantee-pro.webp",\n`;
out += `  ctaLabel: ${JSON.stringify(g.cta)},\n`;
out += `  ctaHref: ${JSON.stringify("/" + (g.ctaSlug || "the-orkin-guarantee"))},\n`;
out += `  stats: ${JSON.stringify(
  g.stats.map(([value, label]) => ({ value, label })),
  null,
  2
)},\n};\n\n`;

// FAQ content (verbatim from the QandAList section)
const faqs = [
  {
    question: "How much is an Orkin home inspection?",
    answer:
      "Orkin’s goal is to give each customer a customized plan that takes the home, problem, and surrounding environment into consideration. In short, prices will vary based on the infestation. Contact your local Orkin Pest Control Branch office for a quote.",
  },
  {
    question: "Does Orkin give free inspections?",
    answer:
      "Orkin does not give free inspections, but you can get a quote from Orkin with no obligation. Call 877-819-5061, and a team member will be in touch with quotes as soon as possible.",
  },
  {
    question: "How much does pest control cost?",
    answer:
      "Pest control varies by the degree of infestation plus its surrounding environment, so it's best to contact your local Orkin Pest Control Branch office for pricing. Your local office will be familiar with the landscape and can consider your unique pricing needs.",
  },
  {
    question: "Why are there dead bugs after pest treatment?",
    answer:
      "Yes, it is normal (and even good news!) to see dead bugs showing up several days after treatment. That means the pest control is working.",
  },
  {
    question: "How does Orkin treat bed bugs?",
    answer:
      "Bed bug treatments are very involved and often involve a variety of treatment products. An Orkin bed bug specialist will conduct a thorough inspection of your home, and then provide a customized solution for your problem. Depending on your unique situation, bed bug control can include conventional treatments with pesticides or heat treatments.",
  },
];
out += `export const PC_FAQS: Faq[] = ${JSON.stringify(faqs, null, 2)};\n`;

writeFileSync("src/lib/pest-control-content.ts", out);
console.log("wrote src/lib/pest-control-content.ts");
console.log("pests:", pests.length, "steps:", steps.length, "faqs:", faqs.length);
