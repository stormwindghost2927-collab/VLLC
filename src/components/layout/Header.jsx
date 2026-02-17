import { useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Menu, X } from "lucide-react";
import logoHex from "@/assets/logo.png";
import styles from "./Header.module.css";

const navLinks = [
  { name: "Home", href: "/" },
  { name: "About", href: "/about" },
  { name: "Services", href: "/services" },
  { name: "Case Studies", href: "/case-studies" },
  { name: "Contact", href: "/contact" },
];

export function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const location = useLocation();

  return (
    <header className={styles.header}>
      <div className="section-container">
        <nav className={styles.nav}>
          <Link to="/" className={styles.logoLink}>
            <img src={logoHex} alt="Virtuosos Logo" className={styles.logoImg} />
            <span className={styles.logoText}>Virtuosos</span>
          </Link>

          <div className={styles.desktopNav}>
            {navLinks.map((link) => (
              <Link
                key={link.name}
                to={link.href}
                className={`${styles.navLink} ${
                  location.pathname === link.href ? styles.navLinkActive : ""
                }`}
              >
                {link.name}
              </Link>
            ))}
          </div>

          <div className={styles.ctaDesktop}>
            <Button variant="hero" size="default" asChild>
              <Link to="/contact">Get Started</Link>
            </Button>
          </div>

          <button
            className={styles.mobileMenuBtn}
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          >
            {mobileMenuOpen ? (
              <X className="w-6 h-6 text-foreground" />
            ) : (
              <Menu className="w-6 h-6 text-foreground" />
            )}
          </button>
        </nav>

        {mobileMenuOpen && (
          <div className={styles.mobileMenu}>
            <div className={styles.mobileMenuInner}>
              {navLinks.map((link) => (
                <Link
                  key={link.name}
                  to={link.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className={`${styles.mobileNavLink} ${
                    location.pathname === link.href ? styles.navLinkActive : ""
                  }`}
                >
                  {link.name}
                </Link>
              ))}
              <Button variant="hero" size="default" className="mt-2" asChild>
                <Link to="/contact" onClick={() => setMobileMenuOpen(false)}>
                  Get Started
                </Link>
              </Button>
            </div>
          </div>
        )}
      </div>
    </header>
  );
}
