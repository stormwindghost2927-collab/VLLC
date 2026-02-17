import { Layout } from "@/components/layout/Layout.jsx";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import { ArrowRight, Database, Layers, Settings, ArrowUpCircle } from "lucide-react";
import styles from "./CaseStudiesPage.module.css";

const caseStudies = [
  { icon: Database, title: "Global Manufacturing M3 Implementation", category: "Infor M3 Services", result: "67% Cost Reduction", description: "Complete M3 implementation for a Fortune 500 manufacturing company, covering Supply Chain, Finance, and Distribution modules with zero downtime.", metrics: [{ label: "Cost Savings", value: "67%" }, { label: "Modules", value: "12" }, { label: "Downtime", value: "0hrs" }] },
  { icon: Layers, title: "Legacy ERP to M3 Migration", category: "Data Migration", result: "Zero Data Loss", description: "Successfully migrated data from legacy ERP systems to Movex/M3 for a distribution company with operations across 15 countries.", metrics: [{ label: "Data Integrity", value: "100%" }, { label: "Countries", value: "15" }, { label: "Records", value: "5M+" }] },
  { icon: Settings, title: "Enterprise Integration Project", category: "Integration", result: "10+ Systems Connected", description: "Integrated M3 with multiple enterprise systems using MEC, ION, and custom APIs for a supply chain management company.", metrics: [{ label: "Integrations", value: "10+" }, { label: "APIs Built", value: "25" }, { label: "Efficiency", value: "+45%" }] },
  { icon: ArrowUpCircle, title: "M3 Version Upgrade", category: "Upgradation", result: "Seamless Transition", description: "Upgraded from Movex 11.3 to M3 10.1 for a rental services company with complete training and documentation.", metrics: [{ label: "Upgrade Time", value: "3mo" }, { label: "Staff Trained", value: "200+" }, { label: "Issues", value: "0" }] },
];

const CaseStudiesPage = () => {
  return (
    <Layout>
      <section className={styles.hero}>
        <div className="blob blob-primary w-[500px] h-[500px] -top-40 -right-40" />
        <div className="blob blob-secondary w-[400px] h-[400px] bottom-0 -left-20 opacity-30" />
        <div className="section-container relative z-10">
          <div className={styles.heroContent}>
            <span className={styles.label}>Case Studies</span>
            <h1 className={styles.heroHeading}>
              Real Results for{" "}
              <span className="gradient-text">Real Enterprises</span>
            </h1>
            <p className={styles.heroText}>
              Discover how we've helped leading companies transform their M3 operations, 
              achieve cost savings, and simplify their business processes.
            </p>
          </div>
        </div>
      </section>

      <section className="section-padding">
        <div className="section-container">
          <div className={styles.casesGrid}>
            {caseStudies.map((study) => (
              <div key={study.title} className="card-service group">
                <div className={styles.caseHeader}>
                  <span className={styles.caseBadge}>{study.category}</span>
                  <div className="icon-wrapper">
                    <study.icon className="w-6 h-6 text-primary" />
                  </div>
                </div>
                <h3 className={styles.caseTitle}>{study.title}</h3>
                <p className={styles.caseDesc}>{study.description}</p>
                <div className={styles.metricsRow}>
                  {study.metrics.map((metric) => (
                    <div key={metric.label} className={styles.metric}>
                      <div className={styles.metricValue}>{metric.value}</div>
                      <div className={styles.metricLabel}>{metric.label}</div>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section-padding section-alt">
        <div className="section-container">
          <div className={styles.sectionHeader}>
            <h2 className={styles.sectionHeading}>Areas of Excellence</h2>
            <p className={styles.sectionDesc}>Our deep expertise spans the entire Infor M3 ecosystem</p>
          </div>
          <div className={styles.areasGrid}>
            {["Manufacturing", "Supply Chain", "Sales & Distribution", "Finance", "Service", "Rental"].map((area) => (
              <div key={area} className={styles.areaCard}>{area}</div>
            ))}
          </div>
        </div>
      </section>

      <section className="section-padding">
        <div className="section-container">
          <div className={styles.statsGrid}>
            {[{ value: "67%", label: "Average Cost Savings" }, { value: "100+", label: "Successful Projects" }, { value: "24/7", label: "Support Available" }, { value: "Zero", label: "Data Loss Incidents" }].map((stat) => (
              <div key={stat.label} className={styles.statItem}>
                <div className="stat-number">{stat.value}</div>
                <p className={styles.statLabel}>{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section-padding section-alt">
        <div className="section-container text-center">
          <h2 className={styles.sectionHeading}>Ready to Be Our Next Success Story?</h2>
          <p className={styles.ctaText}>Let's discuss how we can help you achieve similar results with your M3 implementation.</p>
          <Button variant="hero" size="xl" asChild>
            <Link to="/contact">
              Start Your Journey
              <ArrowRight className="w-5 h-5" />
            </Link>
          </Button>
        </div>
      </section>
    </Layout>
  );
};

export default CaseStudiesPage;
