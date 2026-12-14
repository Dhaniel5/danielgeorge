import { motion } from "framer-motion";

const focusAreas = [
  "Web3 & blockchain",
  "Fintech & financial technology",
  "Artificial intelligence",
  "Digital innovation",
  "Inclusive education",
  "Accessibility & community",
];

const SkillsSection = () => (
  <section id="focus" className="border-y border-border/60 bg-card/35 py-20 md:py-24">
    <div className="container mx-auto flex max-w-6xl flex-col gap-8 px-6 lg:flex-row lg:items-center lg:justify-between">
      <motion.div initial={{ opacity: 0, y: 14 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.4 }} className="max-w-sm">
        <p className="mb-3 text-xs font-semibold uppercase tracking-[0.2em] text-primary">Areas of focus</p>
        <h2 className="font-heading text-2xl font-semibold tracking-tight text-foreground sm:text-3xl">Technology with a wider lens.</h2>
      </motion.div>
      <div className="grid flex-1 gap-3 sm:grid-cols-2 lg:max-w-2xl">
        {focusAreas.map((area, index) => (
          <motion.div key={area} initial={{ opacity: 0, x: 8 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ duration: 0.3, delay: index * 0.04 }} className="flex items-center gap-3 rounded-md border border-border bg-background/70 px-4 py-3 text-sm font-medium text-foreground">
            <span className="h-1.5 w-1.5 rounded-full bg-primary" />{area}
          </motion.div>
        ))}
      </div>
    </div>
  </section>
);

export default SkillsSection;