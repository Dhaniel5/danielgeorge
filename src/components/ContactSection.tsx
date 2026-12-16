import { motion } from "framer-motion";
import { ArrowUpRight, Linkedin, Mail, Send } from "lucide-react";

const socialLinks = [
  { name: "LinkedIn", href: "https://linkedin.com/in/daniel-agbo-a03a23281", icon: Linkedin },
  { name: "X", href: "https://x.com/0xbeastbillion", label: "X / Twitter" },
  { name: "Telegram", href: "https://t.me/Beastbillion", icon: Send },
];

const ContactSection = () => (
  <section id="contact" className="scroll-mt-24 py-24 md:py-32">
    <div className="container mx-auto max-w-6xl px-6">
      <motion.div initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.45 }} className="grid gap-10 rounded-xl border border-border bg-card/55 p-8 md:p-12 lg:grid-cols-[1fr_auto] lg:items-end">
        <div>
          <p className="mb-3 text-xs font-semibold uppercase tracking-[0.2em] text-primary">Contact</p>
          <h2 className="font-heading text-3xl font-semibold tracking-tight text-foreground sm:text-4xl">Let&apos;s build what&apos;s next.</h2>
          <p className="mt-4 max-w-xl text-sm leading-6 text-muted-foreground">For collaboration, thoughtful conversations or opportunities, reach out directly.</p>
          <a href="mailto:danielgeorge557@gmail.com" className="mt-7 inline-flex items-center gap-2 text-base font-medium text-foreground transition-colors hover:text-primary">
            <Mail className="h-4 w-4 text-primary" /> danielgeorge557@gmail.com <ArrowUpRight className="h-4 w-4" />
          </a>
        </div>

        <div className="flex flex-wrap gap-3 lg:justify-end">
          {socialLinks.map((link) => (
            <a key={link.name} href={link.href} target="_blank" rel="noopener noreferrer" aria-label={link.label ?? link.name} className="inline-flex min-h-11 items-center gap-2 rounded-md border border-border px-4 py-2 text-sm font-medium text-muted-foreground transition-colors hover:border-primary/50 hover:text-primary">
              {link.icon ? <link.icon className="h-4 w-4" /> : <span className="font-heading font-bold">X</span>}
              {link.label ?? link.name}
            </a>
          ))}
        </div>
      </motion.div>
    </div>
  </section>
);

export default ContactSection;