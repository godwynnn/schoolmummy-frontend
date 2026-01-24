import { ListPlus, X } from "lucide-react";
import { useState } from "react";
import { Link } from "react-router-dom";
import Button from "../../../components/Button";
import CircularLoading from "../../../components/CircularLoading";
import SideBar from "../../../components/SideBar";
import { useUserContext } from "../../../contexts/UserContext";
import { menuItems } from "../../../utils/menuItems";

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const { user } = useUserContext();
  const navLinks = [
    { label: "Features", href: "#features" },
    { label: "Solutions", href: "#solutions" },
    { label: "Pricing", href: "#pricing" },
    // { label: "Resources", href: "#resources" },
  ];

  return (
    <>
      <header className="fixed top-0 w-full z-50 backdrop-blur-lg bg-white/80 border-b border-slate-200">
        {/* {user && <QuickActions />} */}

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            {/* Logo & Mobile Menu */}
            <div className="flex items-center gap-3">
              <SideBar
                menuTitle=""
                menuItems={menuItems("main")}
                onClose={() => setMobileOpen(false)}
              />

              {/* Logo */}
              <Link
                to="/"
                className="rounded-lg flex items-center justify-center cursor-pointer"
              >
                <img
                  src="/images/logo.png"
                  className="w-8 md:w-10"
                  alt="Logo"
                />
              </Link>
            </div>

            {/* Desktop nav links */}
            <nav className="hidden md:flex items-center gap-8">
              {navLinks.map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  className="text-sm font-medium text-slate-600 hover:text-primary transition-colors"
                >
                  {link.label}
                </a>
              ))}
            </nav>

            {/* Actions */}
            <div className="items-center hidden md:flex gap-3">
              {user != null ? (
                user ? (
                  <Button to={"/dashboard"} text={"Go to dashboard"} />
                ) : (
                  <>
                    <Link
                      to="/auth/login"
                      className="hidden sm:flex text-sm font-semibold text-slate-700 hover:text-primary px-3 py-2"
                    >
                      Log In
                    </Link>
                    <Button text={"Start Free Trial"} to={"/dashboard"} />
                  </>
                )
              ) : (
                <CircularLoading />
              )}
            </div>
            {/* Mobile Menu Button */}
            <button
              className="md:hidden text-[var(--primary)] rounded-full h-10 w-10 hover:bg-gray-100 flex items-center justify-center cursor-pointer"
              onClick={() => setMobileOpen(!mobileOpen)}
              aria-label="Toggle navigation"
            >
              {mobileOpen ? (
                <X size={24} strokeWidth={1} />
              ) : (
                <ListPlus
                  size={24}
                  className="text-gray-700"
                  strokeWidth={1.5}
                />
              )}
            </button>
          </div>
        </div>

        {/* Mobile Sidebar */}
        {mobileOpen && (
          <div className=" md:hidden flex flex-col">
            <nav className="flex flex-col items-center gap-8">
              {navLinks.map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  className="text-sm font-medium text-slate-600 hover:text-primary transition-colors"
                >
                  {link.label}
                </a>
              ))}
            </nav>

            {/* Actions */}
            <div className="flex flex-col items-center gap-3 mt-5 mb-5">
              {user != null ? (
                user ? (
                  <Button to={"/dashboard"} text={"Go to dashboard"} />
                ) : (
                  <>
                    <Link
                      to="/auth/login"
                      className="hidden sm:flex text-sm font-semibold text-slate-700 hover:text-primary px-3 py-2"
                    >
                      Log In
                    </Link>
                    <Button text={"Start Free Trial"} to={"/dashboard"} />
                  </>
                )
              ) : (
                <CircularLoading />
              )}
            </div>
          </div>
        )}
      </header>

      {/* Add padding top to prevent content from being hidden under fixed header */}
      <div className="h-16"></div>
    </>
  );
}
