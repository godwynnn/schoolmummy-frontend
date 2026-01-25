import { Menu, X } from "lucide-react";
import { useState } from "react";
import MobileSideBar from "../../../components/MobileSideBar";
import { ENDPOINT } from "../../../utils/env";
import { menuItems } from "../../../utils/menuItems";

export default function Navigation({ school, branding }) {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 bg-white/80 backdrop-blur border-b border-gray-200">
      <div className="mx-auto px-6 h-16 flex items-center justify-between">
        {/* Logo + Name */}
        <div className="flex items-center gap-3">
          <MobileSideBar menuTitle={""} menuItems={menuItems("main")} />

          {branding?.logo ? (
            <img
              src={ENDPOINT + branding.logo.file}
              alt={school.name}
              className="h-8 w-8 rounded object-cover"
            />
          ) : (
            <div className="h-8 w-8 rounded bg-[var(--primary)]" />
          )}

          <h2 className="font-extrabold text-lg md:text-xl text-[var(--primary)]">
            {school?.name}
          </h2>
        </div>

        {/* Desktop Navigation */}
        <nav className="hidden md:flex gap-8 text-sm font-semibold text-[var(--secondary)]">
          <a href="#about" className="hover:text-[var(--primary)]">
            About
          </a>
          <a href="#facilities" className="hover:text-[var(--primary)]">
            Facilities
          </a>
          <a href="#gallery" className="hover:text-[var(--primary)]">
            Gallery
          </a>
        </nav>

        {/* Mobile Menu Button */}
        <button
          className="md:hidden text-[var(--primary)] rounded-full h-10 w-10 hover:bg-gray-100 flex items-center justify-center cursor-pointer"
          onClick={() => setOpen(!open)}
          aria-label="Toggle navigation"
        >
          {open ? (
            <X size={24} strokeWidth={3} />
          ) : (
            <Menu size={24} strokeWidth={3} />
          )}
        </button>
      </div>

      {/* Mobile Navigation */}
      {open && (
        <nav className="md:hidden border-t bg-white">
          <div className="px-6 py-4 flex flex-col gap-4 text-sm font-semibold text-[var(--secondary)]">
            <a
              href="#about"
              onClick={() => setOpen(false)}
              className="hover:text-[var(--primary)]"
            >
              About
            </a>
            <a
              href="#facilities"
              onClick={() => setOpen(false)}
              className="hover:text-[var(--primary)]"
            >
              Facilities
            </a>
            <a
              href="#gallery"
              onClick={() => setOpen(false)}
              className="hover:text-[var(--primary)]"
            >
              Gallery
            </a>
          </div>
        </nav>
      )}
    </header>
  );
}
