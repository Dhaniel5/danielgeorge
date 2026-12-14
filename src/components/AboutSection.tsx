import { motion } from "framer-motion";
import { MapPin } from "lucide-react";

const AboutSection = () => (
  <section id="about" className="scroll-mt-24 py-24 md:py-32">
    <div className="container mx-auto grid max-w-6xl gap-12 px-6 lg:grid-cols-[0.72fr_1.28fr] lg:gap-20">
      <motion.div initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.45 }}>
        <p className="mb-3 text-xs font-semibold uppercase tracking-[0.2em] text-primary">A little about me</p>
        <h2 className="font-heading text-3xl font-semibold tracking-tight text-foreground sm:text-4xl">Ideas into practical solutions.</h2>
        <p className="mt-5 inline-flex items-center gap-2 text-sm text-muted-foreground"><MapPin className="h-4 w-4 text-primary" /> Abuja, Nigeria</p>
      </motion.div>

      <motion.div initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.5, delay: 0.08 }} className="space-y-5 text-base leading-8 text-muted-foreground">
        <p>
          I&apos;m a technology entrepreneur and product builder passionate about transforming ideas into practical solutions. My work spans Web3, fintech, artificial intelligence and inclusive education.
        </p>
        <p>
          Through building and leading different initiatives, I&apos;ve developed an interest in solving real-world problems through accessible technology, innovation and collaboration.
        </p>
        <p>
          Beyond technology, my experience in education and community development has shaped my commitment to inclusion, accessibility and creating opportunities for underserved communities.
        </p>
        <div className="mt-8 border-l-2 border-primary/70 pl-5 text-sm leading-7 text-foreground">
          Founder &amp; CEO <span className="text-muted-foreground">·</span> Technology Entrepreneur <span className="text-muted-foreground">·</span> Product Builder
        </div>
      </motion.div>
    </div>
  </section>
);

export default AboutSection;