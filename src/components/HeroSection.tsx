import { motion } from "framer-motion";
import { ArrowDown, ArrowUpRight, Linkedin, Mail, MapPin } from "lucide-react";
import danielPhoto from "@/assets/daniel-photo.jpg";

const HeroSection = () => (
  <section id="hero" className="relative flex min-h-[760px] items-center overflow-hidden border-b border-border/60 pt-24 lg:min-h-[900px]">
    <div className="pointer-events-none absolute -right-40 top-20 h-[480px] w-[480px] rounded-full bg-primary/[0.07] blur-[120px]" />
    <div className="container relative z-10 mx-auto grid items-center gap-14 px-6 py-20 lg:grid-cols-[1.15fr_0.85fr] lg:gap-20 lg:py-28">
      <motion.div
        initial={{ opacity: 0, y: 18 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.55 }}
        className="max-w-3xl"
      >
        <p className="mb-6 inline-flex items-center gap-2 text-sm font-medium tracking-wide text-primary">
          <span className="h-px w-8 bg-primary" />
          Founder &amp; CEO <span className="text-muted-foreground">/</span> Technology Entrepreneur
        </p>
        <h1 className="font-heading text-5xl font-semibold leading-[1.08] tracking-tight text-foreground sm:text-6xl lg:text-7xl">
          Building Technology.
          <br />
          <span className="text-primary">Creating Opportunities.</span>
          <br />
          Driving Impact.
        </h1>
        <p className="mt-7 max-w-2xl text-lg leading-8 text-muted-foreground">
          I&apos;m Daniel George Agbo, a Nigerian technology entrepreneur and founder building solutions across Web3, fintech, digital innovation and inclusive technology.
        </p>
        <div className="mt-9 flex flex-wrap gap-3">
          <a href="#projects" className="inline-flex min-h-12 items-center gap-2 rounded-md bg-primary px-5 py-3 text-sm font-semibold text-primary-foreground transition-transform hover:-translate-y-0.5 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ring">
            View My Work <ArrowUpRight className="h-4 w-4" />
          </a>
          <a href="#about" className="inline-flex min-h-12 items-center rounded-md border border-border px-5 py-3 text-sm font-semibold text-foreground transition-colors hover:border-primary/60 hover:text-primary focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ring">
            About Me
          </a>
        </div>
        <div className="mt-10 flex flex-wrap items-center gap-x-6 gap-y-3 text-sm text-muted-foreground">
          <span className="inline-flex items-center gap-2"><MapPin className="h-4 w-4 text-primary" /> Abuja, Nigeria</span>
          <a href="https://linkedin.com/in/daniel-agbo-a03a23281" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 transition-colors hover:text-primary">
            <Linkedin className="h-4 w-4" /> LinkedIn
          </a>
          <a href="mailto:danielgeorge557@gmail.com" className="inline-flex items-center gap-2 transition-colors hover:text-primary">
            <Mail className="h-4 w-4" /> Email
          </a>
        </div>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, x: 16 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.65, delay: 0.08 }}
        className="relative mx-auto w-full max-w-[390px] lg:ml-auto"
      >
        <div className="absolute -inset-3 rounded-2xl border border-primary/20" />
        <div className="relative overflow-hidden rounded-xl border border-border bg-card shadow-[0_30px_90px_-40px_hsl(var(--primary)/0.28)]">
          <img src={danielPhoto} alt="Daniel George Agbo" className="aspect-[4/5] w-full object-cover object-top" />
          <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-background/95 via-background/40 to-transparent px-6 pb-6 pt-16">
            <p className="font-heading text-lg font-semibold text-foreground">Daniel George Agbo</p>
            <p className="mt-1 text-sm text-muted-foreground">Founder &amp; Product Builder</p>
          </div>
        </div>
        <div className="absolute -bottom-5 -left-7 hidden rounded-lg border border-border bg-card px-4 py-3 shadow-xl sm:block">
          <p className="text-xs uppercase tracking-[0.16em] text-muted-foreground">Working across</p>
          <p className="mt-1 text-sm font-medium text-foreground">Technology · Finance · Inclusion</p>
        </div>
      </motion.div>
    </div>
    <a href="#about" aria-label="Scroll to About Me" className="absolute bottom-8 left-1/2 -translate-x-1/2 text-muted-foreground transition-colors hover:text-primary">
      <ArrowDown className="h-5 w-5" />
    </a>
  </section>
);

export default HeroSection;