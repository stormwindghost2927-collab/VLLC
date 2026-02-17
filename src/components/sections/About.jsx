import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { CheckCircle2, ArrowRight } from "lucide-react";
import { useScrollReveal } from "@/hooks/useScrollReveal.jsx";
import { useTilt } from "@/hooks/useTilt.jsx";
import styles from "./About.module.css";

const highlights = [
  "Up to 67% cost savings by leveraging our expertise",
  "Unrivaled expertise in Infor M3 and LN systems",
  "Customer-first priority with flexible scope options",
  "24/7 support with country-specific toll-free numbers",
];

function StatCard({ children, className }) {
  const tilt = useTilt(10);
  return (
    <div
      ref={tilt.ref}
      onMouseMove={tilt.handleMouseMove}
      onMouseLeave={tilt.handleMouseLeave}
      className={`${className} glow-border cursor-default transition-all duration-500`}
      style={{ transformStyle: "preserve-3d" }}
    >
      {children}
    </div>
  );
}

export function About() {
  const { ref: leftRef, isVisible: leftVisible } = useScrollReveal();
  const { ref: rightRef, isVisible: rightVisible } = useScrollReveal();

  return (
    <section className="section-padding section-alt relative overflow-hidden">
      <div className="blob blob-primary w-[400px] h-[400px] top-20 -right-20 opacity-15 float-3d" />

      <div className="section-container relative z-10">
        <div className={styles.grid}>
          <div ref={leftRef} className={`reveal-left ${leftVisible ? 'visible' : ''}`}>
            <span className={styles.label}>About Virtuosos</span>
            <h2 className={styles.heading}>
              Your Trusted Partner in{" "}
              <span className="gradient-text">M3 Excellence</span>
            </h2>
            <p className={styles.description}>
              Virtuosos LLC offers unmatched solutions designed to address all your M3 needs 
              while achieving significant cost savings. Whether you require troubleshooting 
              and support, or functional and technical experts to execute complex integrations, 
              we can cover it all.
            </p>

            <ul className={styles.highlightList}>
              {highlights.map((item) => (
                <li key={item} className={styles.highlightItem}>
                  <div className={styles.checkWrapper}>
                    <CheckCircle2 className="w-6 h-6 text-primary flex-shrink-0 mt-0.5 transition-transform duration-300 group-hover:scale-110 drop-shadow-lg" />
                    <div className={styles.checkGlow} />
                  </div>
                  <span className={styles.highlightText}>{item}</span>
                </li>
              ))}
            </ul>

            <Button variant="hero" size="lg" asChild>
              <Link to="/about">
                Learn More About Us
                <ArrowRight className="w-5 h-5" />
              </Link>
            </Button>
          </div>

          <div ref={rightRef} className={`${styles.statsGrid} reveal-right ${rightVisible ? 'visible' : ''}`}>
            <div className={styles.statsCol}>
              <StatCard className={styles.statCard1}>
                <div className={styles.statContent}>
                  <div className={styles.statValue}>67%</div>
                  <div className={styles.statLabel}>Cost Savings</div>
                </div>
              </StatCard>
              <StatCard className={styles.statCard2}>
                <div className={styles.statContent}>
                  <div className={styles.statValue}>M3</div>
                  <div className={styles.statLabel}>Expertise</div>
                </div>
              </StatCard>
            </div>
            <div className={styles.statsColOffset}>
              <StatCard className={styles.statCard3}>
                <div className={styles.statContent}>
                  <div className={`${styles.statValue} gradient-text`}>24/7</div>
                  <div className={styles.statLabel}>Support Available</div>
                </div>
              </StatCard>
              <StatCard className={styles.statCard4}>
                <div className={styles.statContent}>
                  <div className={styles.statValue}>LN</div>
                  <div className={styles.statLabel}>Infor Expertise</div>
                </div>
              </StatCard>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
