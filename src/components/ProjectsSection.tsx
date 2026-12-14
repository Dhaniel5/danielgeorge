import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { Link } from "react-router-dom";

const projects = [
  {
    name: "Sphere Of Web3",
    category: "Digital empowerment",
    description: "An initiative focused on inclusion, digital empowerment, Web3, AI and technology education.",
  },
  {
    name: "Relay",
    category: "Web3 infrastructure",
    description: "USSD-based crypto access infrastructure, with developer APIs planned.",
    note: "Developer APIs planned",
  },
  {
    name: "Spend Own Wealth (SOW)",
    category: "Fintech",
    description: "A fintech platform focused on accessible financial services, cross-border payments and multi-currency financial experiences.",
  },
  {
    name: "EthosLayer",
    category: "Financial technology",
    description: "A programmable trust and settlement platform exploring financial coordination on Solana.",
  },
  {
    name: "Edvanta",
    category: "Education & accessibility",
    description: "Smart IEP management designed to support Special Education Needs teachers.",
    href: "/edvanta",
  },
  {
    name: "VeriSure",
    category: "Digital insurance",
    description: "A digital insurance platform initially focused on vehicle and gadget protection.",
  },
];

const ProjectsSection = () => (
  <section id="projects" className="scroll-mt-24 border-y border-border/60 bg-card/35 py-24 md:py-32">
    <div className="container mx-auto max-w-6xl px-6">
      <motion.div initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.45 }} className="mb-12 flex flex-col justify-between gap-5 md:flex-row md:items-end">
        <div>
          <p className="mb-3 text-xs font-semibold uppercase tracking-[0.2em] text-primary">Ventures &amp; projects</p>
          <h2 className="font-heading text-3xl font-semibold tracking-tight text-foreground sm:text-4xl">Building across sectors.</h2>
        </div>
        <p className="max-w-md text-sm leading-6 text-muted-foreground">A portfolio of initiatives shaped around practical technology, access and new possibilities.</p>
      </motion.div>

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        {projects.map((project, index) => (
          <motion.article
            key={project.name}
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4, delay: index * 0.05 }}
            className="group flex min-h-[260px] flex-col rounded-lg border border-border bg-background/70 p-6 transition-colors duration-200 hover:border-primary/45"
          >
            <div className="mb-7 flex items-center justify-between gap-3">
              <span className="rounded-full border border-primary/25 bg-primary/[0.07] px-3 py-1 text-xs font-medium text-primary">{project.category}</span>
              <span className="font-heading text-xs font-semibold tracking-[0.12em] text-muted-foreground">{String(index + 1).padStart(2, "0")}</span>
            </div>
            <h3 className="font-heading text-xl font-semibold text-foreground">{project.name}</h3>
            <p className="mt-3 flex-1 text-sm leading-6 text-muted-foreground">{project.description}</p>
            {project.note && <p className="mt-5 border-t border-border pt-4 text-xs font-medium text-muted-foreground">{project.note}</p>}
            {project.href && (
              <Link to={project.href} className="mt-5 inline-flex items-center gap-2 text-sm font-medium text-primary transition-all group-hover:gap-3">
                View overview <ArrowUpRight className="h-4 w-4" />
              </Link>
            )}
          </motion.article>
        ))}
      </div>
    </div>
  </section>
);

export default ProjectsSection;