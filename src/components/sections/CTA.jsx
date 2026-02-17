import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { ArrowRight, Mail, Sparkles } from "lucide-react";
import { useScrollReveal } from "@/hooks/useScrollReveal.jsx";
import styles from "./CTA.module.css";

export function CTA() {
  const { ref, isVisible } = useScrollReveal();

  return (
    <section className="section-padding relative overflow-hidden">
      <div className="section-container relative z-10">
        <div
          ref={ref}
          className={`${styles.ctaCard} reveal-scale ${isVisible ? 'visible' : ''}`}
        >
          <div className={styles.decorCircle1} />
          <div className={styles.decorCircle2} />
          <div className={styles.sparkle1}>
            <Sparkles className="w-12 h-12 text-primary-foreground float-3d-slow drop-shadow-lg" />
          </div>
          <div className={styles.sparkle2}>
            <Sparkles className="w-8 h-8 text-primary-foreground float-3d drop-shadow-lg" />
          </div>

          <div className={styles.gridOverlay} />

          <div className={styles.content}>
            <h2 className={styles.heading}>Ready to Transform Your Business?</h2>
            <p className={styles.subtext}>
              Let's discuss how we can help you achieve your goals. 
              Schedule a free consultation with our experts today.
            </p>
            <div className={styles.buttons}>
              <Button 
                size="xl" 
                className="bg-background text-primary hover:bg-background/90 shadow-lg hover:shadow-xl transition-all duration-300 hover:-translate-y-1"
                asChild
              >
                <Link to="/contact">
                  Get Free Consultation
                  <ArrowRight className="w-5 h-5" />
                </Link>
              </Button>
              <Button 
                variant="outline" 
                size="xl" 
                className="border-primary-foreground/30 text-primary-foreground hover:bg-primary-foreground/10 hover:border-primary-foreground/50 transition-all duration-300 hover:-translate-y-1"
              >
                <Mail className="w-5 h-5" />
                contact@virtuososllc.com
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
