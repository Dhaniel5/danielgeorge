import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { ArrowLeft, ArrowUpRight, BookOpen, HeartHandshake, Lightbulb, ShieldCheck } from "lucide-react";
import Navbar from "@/components/Navbar";

const principles = [
  { icon: BookOpen, title: "Teacher-centred", description: "Shaped around the planning needs and day-to-day context of Special Education Needs teachers." },
  { icon: HeartHandshake, title: "Inclusive by intent", description: "Focused on supporting thoughtful, individualised education for learners with additional needs." },
  { icon: Lightbulb, title: "Smart IEP management", description: "Exploring a more organised approach to managing Individualized Education Plans." },
];

const Edvanta = () => (
  <div className="min-h-screen bg-background">
    <Navbar />
    <main>
      <section className="relative overflow-hidden border-b border-border/60 pt-32 pb-20 md:pt-40 md:pb-28">
        <div className="pointer-events-none absolute -right-32 top-20 h-[440px] w-[440px] rounded-full bg-primary/[0.07] blur-[120px]" />
        <div className="container relative z-10 mx-auto max-w-6xl px-6">
          <Link to="/#projects" className="mb-10 inline-flex items-center gap-2 text-sm text-muted-foreground transition-colors hover:text-primary"><ArrowLeft className="h-4 w-4" /> Back to ventures</Link>
          <motion.div initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.45 }} className="max-w-3xl">
            <p className="mb-4 text-xs font-semibold uppercase tracking-[0.2em] text-primary">Education &amp; accessibility</p>
            <h1 className="font-heading text-5xl font-semibold tracking-tight text-foreground sm:text-6xl md:text-7xl">Edvanta</h1>
            <p className="mt-6 max-w-2xl text-lg leading-8 text-muted-foreground">A smart IEP management platform designed to support Special Education Needs teachers and more inclusive educational planning.</p>
            <p className="mt-6 inline-flex items-center gap-2 rounded-full border border-border bg-card/60 px-4 py-2 text-sm text-muted-foreground"><ShieldCheck className="h-4 w-4 text-primary" /> Project overview</p>
          </motion.div>
        </div>
      </section>

      <section className="py-20 md:py-28">
        <div className="container mx-auto grid max-w-6xl gap-12 px-6 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">
          <div>
            <p className="mb-3 text-xs font-semibold uppercase tracking-[0.2em] text-primary">The initiative</p>
            <h2 className="font-heading text-3xl font-semibold tracking-tight text-foreground">Planning with every learner in mind.</h2>
          </div>
          <div className="space-y-5 text-base leading-8 text-muted-foreground">
            <p>Edvanta is a smart IEP management concept focused on supporting Special Education Needs teachers. It is informed by the need for education planning that recognises each learner&apos;s individual needs.</p>
            <p>The initiative brings Daniel&apos;s interest in technology together with his experience in special education. Its direction is grounded in inclusion, accessibility and practical support for educators.</p>
            <p>Edvanta is part of a broader commitment to building useful digital tools that help create more inclusive opportunities.</p>
          </div>
        </div>
      </section>

      <section className="border-y border-border/60 bg-card/35 py-20 md:py-24">
        <div className="container mx-auto max-w-6xl px-6">
          <div className="mb-10"><p className="mb-3 text-xs font-semibold uppercase tracking-[0.2em] text-primary">Design principles</p><h2 className="font-heading text-3xl font-semibold tracking-tight text-foreground">Built around real needs.</h2></div>
          <div className="grid gap-4 md:grid-cols-3">
            {principles.map((principle, index) => (
              <motion.article key={principle.title} initial={{ opacity: 0, y: 12 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.35, delay: index * 0.05 }} className="rounded-lg border border-border bg-background/70 p-6">
                <span className="flex h-10 w-10 items-center justify-center rounded-md bg-primary/10 text-primary"><principle.icon className="h-5 w-5" /></span>
                <h3 className="mt-5 font-heading text-lg font-semibold text-foreground">{principle.title}</h3>
                <p className="mt-2 text-sm leading-6 text-muted-foreground">{principle.description}</p>
              </motion.article>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 md:py-24">
        <div className="container mx-auto max-w-6xl px-6">
          <div className="flex flex-col gap-6 rounded-lg border border-border bg-card/55 p-8 md:flex-row md:items-center md:justify-between md:p-10">
            <div><p className="mb-2 text-xs font-semibold uppercase tracking-[0.2em] text-primary">Learn more</p><h2 className="font-heading text-2xl font-semibold text-foreground">Part of a wider commitment to inclusion.</h2><p className="mt-2 text-sm text-muted-foreground">Explore the work and experience behind the initiative.</p></div>
            <Link to="/#contact" className="inline-flex shrink-0 items-center gap-2 text-sm font-medium text-primary">Get in touch <ArrowUpRight className="h-4 w-4" /></Link>
          </div>
        </div>
      </section>
    </main>
    <footer className="border-t border-border py-8"><div className="container mx-auto max-w-6xl px-6 text-sm text-muted-foreground">© {new Date().getFullYear()} Daniel George Agbo · Edvanta</div></footer>
  </div>
);

export default Edvanta;