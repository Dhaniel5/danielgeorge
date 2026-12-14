import { motion } from "framer-motion";
import { Award, GraduationCap } from "lucide-react";

const credentials = [
  { label: "Decentralized Finance", type: "Certification" },
  { label: "Data Analyst", type: "Certification" },
];

const EducationSection = () => (
  <section id="credentials" className="scroll-mt-24 py-24 md:py-32">
    <div className="container mx-auto max-w-6xl px-6">
      <motion.div initial={{ opacity: 0, y: 14 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.4 }} className="mb-10">
        <p className="mb-3 text-xs font-semibold uppercase tracking-[0.2em] text-primary">Education &amp; credentials</p>
        <h2 className="font-heading text-3xl font-semibold tracking-tight text-foreground sm:text-4xl">Learning that supports the work.</h2>
      </motion.div>

      <div className="grid gap-4 md:grid-cols-3">
        <motion.article initial={{ opacity: 0, y: 12 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.35 }} className="flex items-start gap-4 rounded-lg border border-border bg-card/55 p-6">
          <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-md bg-primary/10 text-primary"><GraduationCap className="h-5 w-5" /></span>
          <div><p className="text-xs font-medium uppercase tracking-[0.14em] text-muted-foreground">Education</p><h3 className="mt-2 font-heading text-lg font-semibold text-foreground">National Diploma</h3></div>
        </motion.article>
        {credentials.map((credential, index) => (
          <motion.article key={credential.label} initial={{ opacity: 0, y: 12 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.35, delay: (index + 1) * 0.06 }} className="flex items-start gap-4 rounded-lg border border-border bg-card/55 p-6">
            <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-md bg-primary/10 text-primary"><Award className="h-5 w-5" /></span>
            <div><p className="text-xs font-medium uppercase tracking-[0.14em] text-muted-foreground">{credential.type}</p><h3 className="mt-2 font-heading text-lg font-semibold text-foreground">{credential.label}</h3></div>
          </motion.article>
        ))}
      </div>
    </div>
  </section>
);

export default EducationSection;