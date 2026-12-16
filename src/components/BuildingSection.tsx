import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { Link } from "react-router-dom";

const BuildingSection = () => (
  <section className="border-y border-border/60 bg-card/35 py-16">
    <div className="container mx-auto flex max-w-6xl flex-col gap-6 px-6 md:flex-row md:items-center md:justify-between">
      <motion.div initial={{ opacity: 0, y: 12 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.4 }}>
        <p className="mb-2 text-xs font-semibold uppercase tracking-[0.2em] text-primary">Product focus</p>
        <h2 className="font-heading text-2xl font-semibold text-foreground">From ideas to useful experiences.</h2>
        <p className="mt-2 max-w-2xl text-sm leading-6 text-muted-foreground">My work explores tools for financial access, trustworthy digital systems, inclusive education and protection.</p>
      </motion.div>
      <Link to="/edvanta" className="inline-flex shrink-0 items-center gap-2 text-sm font-medium text-primary transition-all hover:gap-3">Explore Edvanta <ArrowUpRight className="h-4 w-4" /></Link>
    </div>
  </section>
);

export default BuildingSection;