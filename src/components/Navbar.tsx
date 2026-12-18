import { useEffect, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { Menu, X } from "lucide-react";
import { useAuth } from "@/contexts/AuthContext";

const sectionLinks = [
  { label: "About", href: "/#about" },
  { label: "Ventures", href: "/#projects" },
  { label: "Experience", href: "/#experience" },
  { label: "Credentials", href: "/#credentials" },
  { label: "Contact", href: "/#contact" },
];

const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const { user, signOut } = useAuth();
  const location = useLocation();
  const isBlog = location.pathname.startsWith("/blog");

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => setOpen(false), [location.pathname, location.hash]);

  const linkStyle = (active = false) =>
    `text-sm font-medium transition-colors ${active ? "text-primary" : "text-muted-foreground hover:text-foreground"}`;

  return (
    <nav className={`fixed inset-x-0 top-0 z-50 border-b transition-all duration-200 ${scrolled ? "border-border/80 bg-background/90 backdrop-blur-xl" : "border-transparent bg-background/55 backdrop-blur-md"}`}>
      <div className="container mx-auto flex h-[72px] items-center justify-between px-6">
        <Link to="/" aria-label="Daniel George Agbo — home" className="group flex items-center gap-3">
          <span className="flex h-9 w-9 items-center justify-center rounded-md border border-primary/35 font-heading text-xs font-bold tracking-tight text-primary">DGA</span>
          <span className="hidden font-heading text-sm font-semibold text-foreground sm:block">Daniel George Agbo</span>
        </Link>

        <div className="hidden items-center gap-6 md:flex">
          {sectionLinks.map((link) => (
            <Link key={link.label} to={link.href} className={linkStyle()}>{link.label}</Link>
          ))}
          <Link to="/edvanta" className={linkStyle(location.pathname === "/edvanta")}>Edvanta</Link>
          <Link to="/blog" className={linkStyle(isBlog)}>Blog</Link>
          {user && (
            <>
              <Link to="/blog/admin" className={linkStyle(location.pathname.startsWith("/blog/admin"))}>Admin</Link>
              <button onClick={() => signOut()} className={linkStyle()}>Sign Out</button>
            </>
          )}
        </div>

        <button
          type="button"
          onClick={() => setOpen((value) => !value)}
          className="inline-flex h-10 w-10 items-center justify-center rounded-md border border-border text-foreground md:hidden"
          aria-label={open ? "Close navigation menu" : "Open navigation menu"}
          aria-expanded={open}
          aria-controls="mobile-navigation"
        >
          {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {open && (
        <div id="mobile-navigation" className="border-t border-border bg-background px-6 py-4 md:hidden">
          <div className="container mx-auto flex flex-col gap-1">
            {sectionLinks.map((link) => (
              <Link key={link.label} to={link.href} className="rounded-md px-2 py-2.5 text-sm font-medium text-muted-foreground transition-colors hover:bg-muted hover:text-foreground">{link.label}</Link>
            ))}
            <Link to="/edvanta" className="rounded-md px-2 py-2.5 text-sm font-medium text-muted-foreground transition-colors hover:bg-muted hover:text-foreground">Edvanta</Link>
            <Link to="/blog" className="rounded-md px-2 py-2.5 text-sm font-medium text-muted-foreground transition-colors hover:bg-muted hover:text-foreground">Blog</Link>
            {user && (
              <>
                <Link to="/blog/admin" className="rounded-md px-2 py-2.5 text-sm font-medium text-muted-foreground transition-colors hover:bg-muted hover:text-foreground">Admin</Link>
                <button onClick={() => { signOut(); setOpen(false); }} className="rounded-md px-2 py-2.5 text-left text-sm font-medium text-muted-foreground transition-colors hover:bg-muted hover:text-foreground">Sign Out</button>
              </>
            )}
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;