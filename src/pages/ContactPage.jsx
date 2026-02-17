import { useState } from "react";
import { Layout } from "@/components/layout/Layout.jsx";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Mail, Phone, MapPin, Clock, Send } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import styles from "./ContactPage.module.css";

const contactInfo = [
  { icon: Mail, title: "Email Us", content: "contact@virtuososllc.com", description: "We'll respond within 24 hours" },
  { icon: Phone, title: "Call Us", content: "+1 (555) 123-4567", description: "Mon-Fri from 9am to 6pm" },
  { icon: MapPin, title: "Visit Us", content: "United States", description: "Global operations" },
  { icon: Clock, title: "Support Hours", content: "24/7 Available", description: "Country-specific toll-free numbers" },
];

const ContactPage = () => {
  const { toast } = useToast();
  const [formData, setFormData] = useState({ name: "", email: "", company: "", message: "" });

  const handleSubmit = (e) => {
    e.preventDefault();
    toast({ title: "Message Sent!", description: "We'll get back to you within 24 hours." });
    setFormData({ name: "", email: "", company: "", message: "" });
  };

  return (
    <Layout>
      <section className={styles.hero}>
        <div className="blob blob-primary w-[500px] h-[500px] -top-40 -right-40" />
        <div className="blob blob-secondary w-[400px] h-[400px] bottom-0 -left-20 opacity-30" />
        <div className="section-container relative z-10">
          <div className={styles.heroContent}>
            <span className={styles.label}>Contact Us</span>
            <h1 className={styles.heroHeading}>
              Let's Start a{" "}
              <span className="gradient-text">Conversation</span>
            </h1>
            <p className={styles.heroText}>
              Have M3 questions or ready to get started? We'd love to hear from you. 
              Reach out and let's discuss how we can simplify your business and save you money.
            </p>
          </div>
        </div>
      </section>

      <section className="section-padding">
        <div className="section-container">
          <div className={styles.contactGrid}>
            <div className="card-service">
              <h2 className={styles.formTitle}>Send Us a Message</h2>
              <form onSubmit={handleSubmit} className={styles.form}>
                <div className={styles.formRow}>
                  <div>
                    <label className={styles.formLabel}>Your Name</label>
                    <Input placeholder="John Doe" value={formData.name} onChange={(e) => setFormData({ ...formData, name: e.target.value })} required />
                  </div>
                  <div>
                    <label className={styles.formLabel}>Email Address</label>
                    <Input type="email" placeholder="john@example.com" value={formData.email} onChange={(e) => setFormData({ ...formData, email: e.target.value })} required />
                  </div>
                </div>
                <div>
                  <label className={styles.formLabel}>Company Name</label>
                  <Input placeholder="Your Company" value={formData.company} onChange={(e) => setFormData({ ...formData, company: e.target.value })} />
                </div>
                <div>
                  <label className={styles.formLabel}>Tell Us About Your M3 Needs</label>
                  <Textarea placeholder="Describe your project, integration needs, or support requirements..." rows={6} value={formData.message} onChange={(e) => setFormData({ ...formData, message: e.target.value })} required />
                </div>
                <Button variant="hero" size="lg" type="submit" className="w-full">
                  Send Message
                  <Send className="w-5 h-5" />
                </Button>
              </form>
            </div>

            <div>
              <h2 className={styles.formTitle}>Get in Touch</h2>
              <p className={styles.contactDesc}>
                Whether you need limited support for single scope projects or multi-scope 
                support for large EDI and integration projects, our team is ready to help.
              </p>
              <div className={styles.infoGrid}>
                {contactInfo.map((info) => (
                  <div key={info.title} className={styles.infoItem}>
                    <div className="icon-wrapper flex-shrink-0">
                      <info.icon className="w-6 h-6 text-primary" />
                    </div>
                    <div>
                      <h3 className={styles.infoTitle}>{info.title}</h3>
                      <p className={styles.infoContent}>{info.content}</p>
                      <p className={styles.infoDesc}>{info.description}</p>
                    </div>
                  </div>
                ))}
              </div>
              <div className={styles.quickLinks}>
                <h3 className={styles.quickLinksTitle}>Quick Links</h3>
                <div className={styles.quickLinksGrid}>
                  {["M3 Services", "Data Migration", "Integration", "Managed Services"].map((service) => (
                    <span key={service} className={styles.quickLinkBadge}>{service}</span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="section-padding section-alt">
        <div className="section-container">
          <div className={styles.faqHeader}>
            <h2 className={styles.faqHeading}>Frequently Asked Questions</h2>
          </div>
          <div className={styles.faqList}>
            {[
              { q: "What M3 support options do you offer?", a: "We offer flexible support ranging from limited monthly support for single scope projects to multi-scope support for large EDI projects and multiple integrations. We can customize our services to match your exact needs." },
              { q: "How much can we save by working with Virtuosos?", a: "By transferring tasks from internal projects to Virtuosos LLC's experts, our clients achieve up to 67% savings while getting access to specialized M3 expertise." },
              { q: "Do you provide 24/7 support?", a: "Yes, we provide 24/7 support with L1/L2/L3 tech support options and country-specific toll-free numbers for immediate assistance." },
            ].map((faq) => (
              <div key={faq.q} className="card-service">
                <h3 className={styles.faqQuestion}>{faq.q}</h3>
                <p className={styles.faqAnswer}>{faq.a}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </Layout>
  );
};

export default ContactPage;
