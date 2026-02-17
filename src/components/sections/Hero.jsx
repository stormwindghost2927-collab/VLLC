import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { ArrowRight, Play, Hexagon, Circle, Triangle } from "lucide-react";
import { useParallax } from "@/hooks/useParallax.jsx";
import { ParticleBackground } from "@/components/ParticleBackground.jsx";
import styles from "./Hero.module.css";

export function Hero() {
  const parallax = useParallax(0.15);

  return (
    <section className={`${styles.hero} grid-pattern`}>
      <ParticleBackground className="z-0" />
      <div
        className="blob blob-primary w-[600px] h-[600px] -top-40 -right-40 float-3d"
        style={{ transform: `translateY(${parallax}px)` }}
      />
      <div
        className="blob blob-secondary w-[500px] h-[500px] -bottom-32 -left-32 float-3d-delayed"
        style={{ transform: `translateY(${-parallax * 0.5}px)` }}
      />
      <div className="blob blob-primary w-[300px] h-[300px] top-1/3 left-1/4 opacity-20 float-3d-slow" />

      <div className={styles.orbitContainer}>
        <div className={styles.orbitWrapper}>
          <div className="absolute inset-0 flex items-center justify-center animate-orbit opacity-20">
            <Hexagon className="w-8 h-8 text-primary" strokeWidth={1} />
          </div>
          <div className="absolute inset-0 flex items-center justify-center animate-orbit-reverse opacity-15">
            <Circle className="w-6 h-6 text-accent" strokeWidth={1} />
          </div>
          <div className="absolute inset-0 flex items-center justify-center" style={{ animation: "orbit 30s linear infinite" }}>
            <Triangle className="w-5 h-5 text-primary opacity-10" strokeWidth={1} />
          </div>
        </div>
      </div>

      <div className="section-container relative z-10">
        <div className={styles.content}>
          <div className={styles.badge}>
            <span className={styles.badgeDot} />
            Expertise in Infor M3, LN & SAP Services
          </div>

          <h1 className={styles.heading}>
            Simplifying Your Business,{" "}
            <span className="gradient-text">Saving You Money</span>
          </h1>

          <p className={styles.subheading}>
            Virtuosos LLC provides unmatched Infor M3, LN, and SAP solutions designed to address all your 
            business needs while achieving up to 67% cost savings through our expert services.
          </p>

          <div className={styles.cta}>
            <Button variant="hero" size="xl" asChild className="group">
              <Link to="/contact">
                Get Started
                <ArrowRight className="w-5 h-5 transition-transform group-hover:translate-x-1" />
              </Link>
            </Button>
            <Button variant="heroOutline" size="xl" asChild className="group">
              <Link to="/services">
                <Play className="w-5 h-5 transition-transform group-hover:scale-110" />
                Explore Services
              </Link>
            </Button>
          </div>

          <div className={styles.trust}>
            <p className={styles.trustLabel}>Trusted expertise in enterprise solutions</p>
            <div className={styles.techList}>
              {["Infor M3", "Infor LN", "SAP S/4HANA", "SAP ECC", "MEC", "ION"].map((tech) => (
                <span key={tech} className={styles.techItem}>{tech}</span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
