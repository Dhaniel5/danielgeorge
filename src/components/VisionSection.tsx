import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";

const VisionSection = () => {
  return (
    <section id="vision" className="border-y border-border/60 py-24 md:py-28">
      <div className="container relative z-10 mx-auto max-w-4xl px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="rounded-lg border border-border bg-card/55 p-8 text-left md:p-12"
        >
          <p className="mb-3 text-xs font-semibold uppercase tracking-[0.2em] text-primary">Guiding principle</p>
          <h2 className="font-heading mb-6 text-3xl font-semibold tracking-tight text-foreground md:text-4xl">
            My vision
          </h2>
          <p className="max-w-3xl text-lg leading-8 text-muted-foreground md:text-xl">
            The future of technology must be ethical, transparent and inclusive. My goal is to build digital systems that empower people, promote trust and create global opportunities through technology.
          </p>
          <a href="#contact" className="mt-8 inline-flex items-center gap-2 text-sm font-medium text-primary">Start a conversation <ArrowUpRight className="h-4 w-4" /></a>
        </motion.div>
      </div>
    </section>
  );
};

export default VisionSection;
