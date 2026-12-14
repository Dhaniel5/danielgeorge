import { motion } from "framer-motion";

const experiences = [
  {
    role: "Founder & CEO",
    organization: "Sphere Of Web3",
    description: "Building an initiative focused on practical technology, digital empowerment and inclusion.",
    area: "Technology entrepreneurship",
  },
  {
    role: "Director of Monitoring, Evaluation & Learning",
    organization: "Abuja Like Minds Connect",
    description: "Leading monitoring, evaluation and learning within the organisation.",
    area: "Organisational leadership",
  },
  {
    role: "Community Manager",
    organization: null,
    description: "Managed and supported online communities, facilitated engagement and helped grow Web3 ecosystems.",
    area: "Community building",
  },
  {
    role: "Ambassador",
    organization: "Kappa",
    description: "Represented the Kappa ecosystem by promoting its initiatives and engaging the community.",
    area: "Web3 ecosystem participation",
  },
  {
    role: "Administrative Officer",
    organization: null,
    description: "Provided administrative coordination, documentation and operational support within an organisational environment.",
    area: "Operations",
  },
  {
    role: "Special Education Needs Teacher",
    organization: "4 years",
    description: "Worked with individuals with additional needs, promoting inclusive education and empowerment.",
    area: "Education & inclusion",
  },
];

const ExperienceSection = () => (
  <section id="experience" className="scroll-mt-24 py-24 md:py-32">
    <div className="container mx-auto max-w-6xl px-6">
      <motion.div initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.45 }} className="mb-12 max-w-2xl">
        <p className="mb-3 text-xs font-semibold uppercase tracking-[0.2em] text-primary">Experience &amp; leadership</p>
        <h2 className="font-heading text-3xl font-semibold tracking-tight text-foreground sm:text-4xl">A perspective shaped by people and products.</h2>
        <p className="mt-4 text-sm leading-6 text-muted-foreground">Technology entrepreneurship, product development, Web3 participation, education, community building and organisational leadership.</p>
      </motion.div>

      <div className="grid gap-4 md:grid-cols-2">
        {experiences.map((item, index) => (
          <motion.article key={`${item.role}-${item.organization ?? "role"}`} initial={{ opacity: 0, y: 12 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.35, delay: index * 0.04 }} className="rounded-lg border border-border bg-card/55 p-6 transition-colors hover:border-primary/35">
            <p className="text-xs font-medium uppercase tracking-[0.14em] text-primary">{item.area}</p>
            <h3 className="mt-4 font-heading text-lg font-semibold leading-snug text-foreground">{item.role}</h3>
            {item.organization && <p className="mt-1 text-sm text-muted-foreground">{item.organization}</p>}
            <p className="mt-4 text-sm leading-6 text-muted-foreground">{item.description}</p>
          </motion.article>
        ))}
      </div>
    </div>
  </section>
);

export default ExperienceSection;