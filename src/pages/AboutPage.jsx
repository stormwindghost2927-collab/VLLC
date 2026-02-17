import { Layout } from "@/components/layout/Layout.jsx";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import { ArrowRight, DollarSign, Zap, Heart, Layers } from "lucide-react";
import styles from "./AboutPage.module.css";

const values = [
  { icon: DollarSign, title: "Save Money", description: "By transferring tasks from internal projects to Virtuosos LLC's experts, our clients achieve up to 67% savings." },
  { icon: Zap, title: "Simplify", description: "We leverage our unrivaled expertise to reduce your headaches and simplify your operations." },
  { icon: Heart, title: "Unmatched Service", description: "The customer is always our priority. It's our goal to make your day to day business operations easier." },
  { icon: Layers, title: "Flexible Scope", description: "20 hours of troubleshooting and support, or functional and technical experts to execute +10 integrations, we can cover it all." },
];

const supportTypes = [
  { title: "Limited Support", items: ["Single scope projects", "Limited monthly support", "Does not warrant a full-time resource"] },
  { title: "Multi-Scope Support", items: ["Large EDI projects", "Multiple integration projects, including troubleshooting and support", "Requires experts with technical knowledge to quickly solve complex problems"] },
];

const AboutPage = () => {
  return (
    <Layout>
      <section className={styles.hero}>
        <div className="blob blob-primary w-[500px] h-[500px] -top-40 -right-40" />
        <div className="blob blob-secondary w-[400px] h-[400px] bottom-0 -left-20 opacity-30" />
        <div className="section-container relative z-10">
          <div className={styles.heroContent}>
            <span className={styles.label}>About Us</span>
            <h1 className={styles.heroHeading}>
              Simplifying Your Business,{" "}
              <span className="gradient-text">Saving You Money</span>
            </h1>
            <p className={styles.heroText}>
              Virtuosos offers unmatched solutions designed to address all your M3 needs 
              while achieving significant cost savings. Whether you require troubleshooting 
              and support, or functional and technical experts to execute complex integrations, 
              we can cover it all.
            </p>
          </div>
        </div>
      </section>

      <section className="section-padding section-alt">
        <div className="section-container">
          <div className={styles.sectionHeader}>
            <span className={styles.label}>What We Offer</span>
            <h2 className={styles.sectionHeading}>Why Choose Virtuosos</h2>
          </div>
          <div className={styles.valuesGrid}>
            {values.map((value) => (
              <div key={value.title} className={styles.valueCard}>
                <div className="icon-wrapper mx-auto mb-4">
                  <value.icon className="w-7 h-7 text-primary" />
                </div>
                <h3 className={styles.valueTitle}>{value.title}</h3>
                <p className={styles.valueDesc}>{value.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section-padding">
        <div className="section-container">
          <div className={styles.sectionHeader}>
            <span className={styles.label}>Your M3 Needs</span>
            <h2 className={styles.sectionHeading}>For Most IT Practices, M3 Needs Fall Into Two Buckets</h2>
          </div>
          <div className={styles.supportGrid}>
            {supportTypes.map((type) => (
              <div key={type.title} className="card-service">
                <h3 className={styles.supportTitle}>{type.title}</h3>
                <ul className={styles.supportList}>
                  {type.items.map((item) => (
                    <li key={item} className={styles.supportItem}>
                      <div className={styles.dot} />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section-padding section-alt">
        <div className="section-container">
          <div className={styles.sectionHeader}>
            <h2 className={styles.sectionHeading}>Our Technology Stack</h2>
            <p className={styles.sectionDesc}>Deep expertise across the Infor ecosystem and modern technologies</p>
          </div>
          <div className={styles.techGrid}>
            {["Infor M3", "Infor LN", "MEC", "ION", "MAK", "MOM", "Java", "JavaScript", "Node.js", "Birst BI", "Salesforce", "Big Commerce"].map((tech) => (
              <div key={tech} className={styles.techBadge}>{tech}</div>
            ))}
          </div>
        </div>
      </section>

      <section className="section-padding">
        <div className="section-container text-center">
          <h2 className={styles.sectionHeading}>Ready to Work With Us?</h2>
          <p className={styles.ctaText}>Let us help you simplify your M3 operations and achieve significant cost savings.</p>
          <Button variant="hero" size="xl" asChild>
            <Link to="/contact">
              Get in Touch
              <ArrowRight className="w-5 h-5" />
            </Link>
          </Button>
        </div>
      </section>
    </Layout>
  );
};

export default AboutPage;
