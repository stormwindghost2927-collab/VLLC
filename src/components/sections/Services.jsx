import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Database, Users, Settings, Layers, Headphones, Cpu, ArrowRight } from "lucide-react";
import { useScrollReveal } from "@/hooks/useScrollReveal.jsx";
import { useTilt } from "@/hooks/useTilt.jsx";
import styles from "./Services.module.css";

const services = [
  { icon: Database, title: "Infor M3 Services", description: "Complete Movex/M3 solutions for Manufacturing, Supply Chain, Sales, Distribution, and Finance modules." },
  { icon: Cpu, title: "SAP Services", description: "End-to-end SAP S/4HANA and ECC solutions including implementation, migration, and ongoing support." },
  { icon: Layers, title: "Data Migration", description: "Seamless migration from legacy ERP applications into M3 or SAP, ensuring zero data loss and business continuity." },
  { icon: Settings, title: "System Integration", description: "Integrate M3 and SAP applications with enterprise systems using MEC, ION, and custom API development." },
  { icon: Users, title: "Professional Services", description: "Expert team for software integration, user experience improvement, and business intelligence solutions." },
  { icon: Headphones, title: "Managed Services", description: "24/7 outsourced IT functions with L1/L2/L3 tech support and country-specific toll-free numbers." },
];

function ServiceCard({ service, index }) {
  const { ref, isVisible } = useScrollReveal();
  const tilt = useTilt(8);

  return (
    <div
      ref={(el) => {
        ref.current = el;
        tilt.ref.current = el;
      }}
      className={`card-service group glow-border reveal-scale ${isVisible ? 'visible' : ''}`}
      style={{ transitionDelay: `${index * 0.1}s` }}
      onMouseMove={tilt.handleMouseMove}
      onMouseLeave={tilt.handleMouseLeave}
    >
      <div className="icon-wrapper-3d">
        <service.icon className="w-7 h-7 text-primary drop-shadow-lg" />
      </div>
      <h3 className={styles.cardTitle}>{service.title}</h3>
      <p className={styles.cardDesc}>{service.description}</p>
      <Link to="/services" className={styles.cardLink}>
        Learn More <ArrowRight className="w-4 h-4" />
      </Link>
    </div>
  );
}

export function Services() {
  const { ref: headerRef, isVisible: headerVisible } = useScrollReveal();

  return (
    <section className="section-padding section-alt relative overflow-hidden">
      <div className="blob blob-primary w-[400px] h-[400px] top-0 right-0 opacity-20 float-3d" />
      
      <div className="section-container relative z-10">
        <div ref={headerRef} className={`text-center max-w-3xl mx-auto mb-16 reveal ${headerVisible ? 'visible' : ''}`}>
          <span className={styles.label}>Our Services</span>
          <h2 className={styles.heading}>
            Expert Solutions for{" "}
            <span className="gradient-text">ERP Excellence</span>
          </h2>
          <p className={styles.subtext}>
            From implementation to post-go-live support, we provide end-to-end Infor M3, LN, and SAP 
            services designed to maximize your business benefits.
          </p>
        </div>

        <div className={styles.grid}>
          {services.map((service, index) => (
            <ServiceCard key={service.title} service={service} index={index} />
          ))}
        </div>

        <div className="text-center mt-12">
          <Button variant="hero" size="lg" asChild>
            <Link to="/services">
              View All Services
              <ArrowRight className="w-5 h-5" />
            </Link>
          </Button>
        </div>
      </div>
    </section>
  );
}
