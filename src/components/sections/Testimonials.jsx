import { Quote } from "lucide-react";
import { useScrollReveal } from "@/hooks/useScrollReveal.jsx";
import { useTilt } from "@/hooks/useTilt.jsx";
import styles from "./Testimonials.module.css";

const testimonials = [
  {
    quote: "Virtuosos transformed our M3 implementation process. Their expertise in data migration ensured zero data loss and seamless transition from our legacy systems.",
    author: "Manufacturing Director",
    role: "Fortune 500 Company",
  },
  {
    quote: "The team's deep knowledge of MEC and ION integration helped us connect our M3 applications with enterprise systems efficiently. Truly unmatched service.",
    author: "IT Manager",
    role: "Supply Chain Enterprise",
  },
  {
    quote: "By transferring our M3 support tasks to Virtuosos, we achieved significant cost savings while getting 24/7 expert support. Highly recommended!",
    author: "Operations Lead",
    role: "Distribution Company",
  },
];

function TestimonialCard({ testimonial, index }) {
  const { ref: scrollRef, isVisible } = useScrollReveal();
  const tilt = useTilt(6);

  return (
    <div
      ref={(el) => {
        scrollRef.current = el;
        tilt.ref.current = el;
      }}
      className={`testimonial-card relative glow-border reveal-scale ${isVisible ? 'visible' : ''}`}
      style={{ transitionDelay: `${index * 0.15}s` }}
      onMouseMove={tilt.handleMouseMove}
      onMouseLeave={tilt.handleMouseLeave}
    >
      <div className={styles.quoteWrapper}>
        <Quote className="w-10 h-10 text-primary/20 mb-4 drop-shadow-lg" />
        <div className={styles.quoteGlow} />
      </div>
      <p className={styles.quoteText}>"{testimonial.quote}"</p>
      <div className={styles.author}>
        <div className={styles.avatar}>
          <span className={styles.avatarLetter}>{testimonial.author.charAt(0)}</span>
        </div>
        <div>
          <div className={styles.authorName}>{testimonial.author}</div>
          <div className={styles.authorRole}>{testimonial.role}</div>
        </div>
      </div>
    </div>
  );
}

export function Testimonials() {
  const { ref, isVisible } = useScrollReveal();

  return (
    <section className="section-padding relative overflow-hidden">
      <div className="blob blob-primary w-[500px] h-[500px] -top-40 -left-40 opacity-20 float-3d" />
      <div className="blob blob-secondary w-[400px] h-[400px] bottom-0 right-20 opacity-15 float-3d-delayed" />

      <div className="section-container relative z-10">
        <div ref={ref} className={`text-center max-w-3xl mx-auto mb-16 reveal ${isVisible ? 'visible' : ''}`}>
          <span className={styles.label}>Client Success</span>
          <h2 className={styles.heading}>
            What Our Clients{" "}
            <span className="gradient-text">Say About Us</span>
          </h2>
          <p className={styles.subtext}>
            Hear from the enterprises who have partnered with us to simplify their 
            M3 operations and achieve extraordinary results.
          </p>
        </div>

        <div className={styles.grid}>
          {testimonials.map((testimonial, index) => (
            <TestimonialCard key={testimonial.author} testimonial={testimonial} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
}
