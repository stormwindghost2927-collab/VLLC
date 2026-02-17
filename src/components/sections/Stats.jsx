import { useEffect, useState, useRef } from "react";
import { useScrollReveal } from "@/hooks/useScrollReveal.jsx";
import styles from "./Stats.module.css";

const stats = [
  { value: 67, suffix: "%", label: "Cost Savings" },
  { value: 100, suffix: "+", label: "Integrations Delivered" },
  { value: 24, suffix: "/7", label: "Support Available" },
  { value: 15, suffix: "+", label: "Years Experience" },
];

function AnimatedCounter({ value, suffix }) {
  const [count, setCount] = useState(0);
  const [hasAnimated, setHasAnimated] = useState(false);
  const ref = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !hasAnimated) {
          setHasAnimated(true);
          const duration = 2000;
          const steps = 60;
          const increment = value / steps;
          let current = 0;

          const timer = setInterval(() => {
            current += increment;
            if (current >= value) {
              setCount(value);
              clearInterval(timer);
            } else {
              setCount(current);
            }
          }, duration / steps);
        }
      },
      { threshold: 0.5 }
    );

    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, [value, hasAnimated]);

  return (
    <div ref={ref} className="stat-number">
      {Math.floor(count)}
      {suffix}
    </div>
  );
}

export function Stats() {
  const { ref, isVisible } = useScrollReveal();

  return (
    <section className="section-padding relative overflow-hidden">
      <div className="blob blob-secondary w-[500px] h-[500px] -top-20 -left-20 opacity-30 float-3d" />
      <div className="blob blob-primary w-[400px] h-[400px] bottom-0 right-0 opacity-20 float-3d-delayed" />

      <div className="section-container relative z-10">
        <div ref={ref} className={`text-center max-w-3xl mx-auto mb-16 reveal ${isVisible ? 'visible' : ''}`}>
          <span className={styles.label}>Our Impact</span>
          <h2 className={styles.heading}>
            Delivering Results That{" "}
            <span className="gradient-text">Matter</span>
          </h2>
          <p className={styles.subtext}>
            By transferring tasks to Virtuosos LLC's experts, our clients achieve 
            significant savings while simplifying their operations.
          </p>
        </div>

        <div className={styles.grid}>
          {stats.map((stat) => (
            <div key={stat.label} className={styles.statCard}>
              <div className={styles.statInner}>
                <AnimatedCounter value={stat.value} suffix={stat.suffix} />
                <p className={styles.statLabel}>{stat.label}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
