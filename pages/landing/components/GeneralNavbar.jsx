import { useState } from "react";
import { Link } from "react-router-dom";
import Button from "../../../components/Button";
import CircularLoading from "../../../components/CircularLoading";
import SideBar from "../../../components/SideBar";
import { useUserContext } from "../../../contexts/UserContext";
import { menuItems } from "../../../utils/menuItems";

export default function GeneralNavbar({ centerContent }) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const { user } = useUserContext();
  return (
    <>
      <header className="fixed top-0 w-full z-50 bg-white border-b border-slate-200">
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
                className="rounded-lg items-center justify-center cursor-pointer hidden md:flex"
              >
                <img
                  src="/images/logo.png"
                  className="w-8 md:w-10"
                  alt="Logo"
                />
              </Link>
            </div>

            {/* Desktop nav links */}
            <div className="flex-1">{centerContent}</div>

            {/* Actions */}
            <div className="items-center hidden md:flex gap-3">
              {user != null ? (
                user ? (
                  <Button to={"/dashboard"} text={"Go to dashboard"} />
                ) : (
                  <>
                    <Button to="/auth/login" variant="ghost" text="Log in" />

                    <Button text={"Start Free Trial"} to={"/dashboard"} />
                  </>
                )
              ) : (
                <CircularLoading />
              )}
            </div>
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
                    <Button to="/auth/login" variant="ghost" text="Log in" />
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
