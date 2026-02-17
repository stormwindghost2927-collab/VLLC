import { Link } from "react-router-dom";
import { Mail, Phone, MapPin } from "lucide-react";
import logo from "@/assets/logo.png";
import styles from "./Footer.module.css";

const footerLinks = {
  company: [
    { name: "About Us", href: "/about" },
    { name: "Our Team", href: "/about" },
    { name: "Careers", href: "/contact" },
    { name: "Contact", href: "/contact" },
  ],
  services: [
    { name: "Consulting", href: "/services" },
    { name: "Strategy", href: "/services" },
    { name: "Development", href: "/services" },
    { name: "Analytics", href: "/services" },
  ],
  resources: [
    { name: "Case Studies", href: "/case-studies" },
    { name: "Blog", href: "/" },
    { name: "FAQ", href: "/" },
    { name: "Support", href: "/contact" },
  ],
};

export function Footer() {
  return (
    <footer className={styles.footer}>
      <div className="section-container section-padding">
        <div className={styles.grid}>
          <div className={styles.brand}>
            <Link to="/" className={styles.logoLink}>
              <img src={logo} alt="Virtuosos Logo" className={styles.logoImg} />
              <span className={styles.logoText}>Virtuosos</span>
            </Link>
            <p className={styles.description}>
              Empowering global businesses with innovative solutions and strategic partnerships for sustainable growth.
            </p>
            <div className={styles.contactList}>
              <div className={styles.contactItem}>
                <Mail className="w-5 h-5 text-primary drop-shadow-lg transition-transform duration-300 group-hover:scale-110" />
                <span>contact@virtuososllc.com</span>
              </div>
              <div className={styles.contactItem}>
                <Phone className="w-5 h-5 text-primary drop-shadow-lg transition-transform duration-300 group-hover:scale-110" />
                <span>+1 (555) 123-4567</span>
              </div>
              <div className={styles.contactItem}>
                <MapPin className="w-5 h-5 text-primary drop-shadow-lg transition-transform duration-300 group-hover:scale-110" />
                <span>123 Business Ave, New York, NY</span>
              </div>
            </div>
          </div>

          <div>
            <h4 className={styles.columnTitle}>Company</h4>
            <ul className={styles.linkList}>
              {footerLinks.company.map((link) => (
                <li key={link.name}>
                  <Link to={link.href} className={styles.link}>{link.name}</Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className={styles.columnTitle}>Services</h4>
            <ul className={styles.linkList}>
              {footerLinks.services.map((link) => (
                <li key={link.name}>
                  <Link to={link.href} className={styles.link}>{link.name}</Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className={styles.columnTitle}>Resources</h4>
            <ul className={styles.linkList}>
              {footerLinks.resources.map((link) => (
                <li key={link.name}>
                  <Link to={link.href} className={styles.link}>{link.name}</Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className={styles.bottom}>
          <p className={styles.copyright}>© 2024 Virtuosos. All rights reserved.</p>
          <div className={styles.bottomLinks}>
            <Link to="/" className={styles.bottomLink}>Privacy Policy</Link>
            <Link to="/" className={styles.bottomLink}>Terms of Service</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
