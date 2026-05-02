import { useState, useRef, useEffect } from "react";
import { createPortal } from "react-dom";
import { Link, useLocation } from "react-router-dom";
import { Menu, X, ChevronDown } from "lucide-react";
import { services } from "@/lib/services-data";
import { locations } from "@/lib/locations-data";
import { Button } from "@/components/ui/button";
import { useQuoteForm } from "@/components/QuoteFormContext";

const navLinks = [
  { label: "Home", href: "/" },
  { label: "Services", href: "/services", dropdown: "services" },
  { label: "Locations", href: "/locations", dropdown: "locations" },
  { label: "Gallery", href: "/gallery" },
  { label: "Blog", href: "/blog" },
  { label: "About", href: "/about" },
];

const Navbar = () => {
  const { openQuoteForm } = useQuoteForm();
  const [open, setOpen] = useState(false);
  const [activeDropdown, setActiveDropdown] = useState<string | null>(null);
  const hoverTimeout = useRef<ReturnType<typeof setTimeout>>();
  const location = useLocation();

  useEffect(() => {
    setOpen(false);
    setActiveDropdown(null);
  }, [location.pathname]);

  const openDropdown = (id: string) => {
    clearTimeout(hoverTimeout.current);
    setActiveDropdown(id);
  };

  const closeDropdown = () => {
    hoverTimeout.current = setTimeout(() => setActiveDropdown(null), 200);
  };

  return (
    <>
      <nav className="sticky top-0 z-[120] border-b border-border bg-card/75 backdrop-blur-xl">
        <div className="container-max flex items-center justify-between px-4 py-1.5 sm:py-2">
          <Link to="/" className="flex items-center gap-2">
            <img src="/ORO.png" alt="Oro Valley Painting logo" className="h-10 w-auto sm:h-12" />
          </Link>
          <ul className="hidden md:flex items-center gap-6">
            {navLinks.map((link) =>
              link.dropdown ? (
                <li key={link.href} className="relative" onMouseEnter={() => openDropdown(link.dropdown!)} onMouseLeave={closeDropdown}>
                  <Link to={link.href} className="font-heading text-[14px] text-foreground/90 inline-flex items-center gap-1">
                    {link.label}
                    <ChevronDown className={`h-3.5 w-3.5 transition-transform ${activeDropdown === link.dropdown ? "rotate-180" : ""}`} />
                  </Link>
                  {activeDropdown === link.dropdown && (
                    <div className="absolute top-full left-0 pt-2 z-[130]">
                      <div className="w-[640px] rounded-xl border border-border bg-popover p-4 shadow-xl">
                        <div className="grid grid-cols-3 gap-2">
                          {(link.dropdown === "services" ? services : locations).map((item) => (
                            <Link
                              key={item.slug}
                              to={`/${link.dropdown}/${item.slug}`}
                              onClick={() => setActiveDropdown(null)}
                              className="rounded-md px-2 py-1.5 text-[13px] text-popover-foreground hover:bg-primary/10 hover:text-primary"
                            >
                              {"title" in item ? item.title : `${item.name}, ${item.state}`}
                            </Link>
                          ))}
                        </div>
                      </div>
                    </div>
                  )}
                </li>
              ) : (
                <li key={link.href}>
                  <Link to={link.href} className="font-heading text-[14px] text-foreground/90 hover:text-primary">
                    {link.label}
                  </Link>
                </li>
              )
            )}
            <li>
              <Button variant="default" size="sm" onClick={openQuoteForm}>Get Free Estimate</Button>
            </li>
          </ul>
          <button onClick={() => setOpen(!open)} className="p-2 text-foreground md:hidden" aria-label="Toggle menu">
            <Menu className="h-6 w-6" />
          </button>
        </div>
      </nav>
      {createPortal(
        <>
          <div className={`fixed inset-0 z-[998] bg-black/50 md:hidden ${open ? "block" : "hidden"}`} onClick={() => setOpen(false)} />
          <aside className={`fixed top-0 left-0 z-[999] h-full w-[82vw] max-w-xs bg-card p-5 md:hidden transition-transform ${open ? "translate-x-0" : "-translate-x-full"}`}>
            <div className="mb-5 flex items-center justify-between">
              <img src="/ORO.png" alt="Oro Valley Painting logo" className="h-10 w-auto" />
              <button onClick={() => setOpen(false)}><X className="h-5 w-5" /></button>
            </div>
            <div className="space-y-3">
              {navLinks.map((link) => (
                <Link key={link.href} to={link.href} onClick={() => setOpen(false)} className="block text-sm font-medium">{link.label}</Link>
              ))}
              <Button className="w-full" onClick={() => { openQuoteForm(); setOpen(false); }}>Get Free Estimate</Button>
            </div>
          </aside>
        </>,
        document.body
      )}
    </>
  );
};

export default Navbar;
