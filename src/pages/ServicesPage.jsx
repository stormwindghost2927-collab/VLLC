import { Layout } from "@/components/layout/Layout.jsx";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import { ArrowRight, Database, Layers, Settings, ArrowUpCircle, Users, Headphones, Smartphone, ShoppingCart, Globe, LineChart, Briefcase, Cpu, CheckCircle2 } from "lucide-react";
import styles from "./ServicesPage.module.css";

const mainServices = [
  { icon: Database, title: "Infor M3 Services", description: "Virtuosos LLC provides Movex/M3 services, which works easily with other Infor product lines delivering business applications under various domains such as Manufacturing, Supply chain management, Sales and Distribution, Finance, Service, and Rental.", features: ["Manufacturing", "Supply Chain", "Sales & Distribution", "Finance & Service"] },
  { icon: Cpu, title: "SAP Services", description: "Comprehensive SAP solutions including S/4HANA implementation, ECC support, and cloud migrations. Our certified consultants deliver end-to-end SAP services across Finance, Logistics, HR, and Analytics modules.", features: ["S/4HANA Implementation", "ECC Support", "Cloud Migration", "FICO & MM/SD"] },
  { icon: Layers, title: "Data Migration", description: "Migration of data from other legacy ERP applications into Movex/M3 or SAP, ensuring zero data loss. Migrating data from older versions in chronological order with full validation.", features: ["Legacy ERP Migration", "Version Migration", "Zero Data Loss", "Business Continuity"] },
  { icon: Settings, title: "Integration", description: "Integrate your Movex/M3 and SAP applications seamlessly with other enterprise systems to maximize your business benefits. We have expertise in MEC, ION, SAP PI/PO, and custom API development.", features: ["MEC Integration", "ION Connectivity", "SAP PI/PO", "API Development"] },
  { icon: ArrowUpCircle, title: "Upgradation", description: "We offer business consultants and provide technical support for Implementation and Version upgrades including BR Study, Design Process, Mapping, Configuration, and Training.", features: ["Version Upgrades", "Configuration", "GAP Analysis", "Training & Support"] },
  { icon: Users, title: "Professional Services", description: "Virtuosos LLC operates at the intersection of business objectives and IT strategy. Whether it's integrating new software, improving user experience, or business intelligence, we have the experts to deliver.", features: ["Software Integration", "UX Improvement", "Business Intelligence", "IT Strategy"] },
  { icon: Headphones, title: "Managed Services", description: "Outsource your IT functions to us and save on cost. Our experts can troubleshoot and manage your M3 and SAP environments with 24/7 support and country-specific toll-free numbers.", features: ["24/7 Support", "L1/L2/L3 Tech Support", "Staff Training", "System Audit"] },
];

const digitalServices = [
  { icon: Globe, title: "Salesforce", description: "Grow your business with effective Sales Force Management. We build bridges for case management and task management." },
  { icon: ShoppingCart, title: "Big Commerce", description: "Build your own e-commerce websites and develop germane software for your business websites." },
  { icon: Smartphone, title: "Hybrid Apps", description: "Hybrid app development constructed with web technologies like CSS, HTML, JavaScript hosted inside a native application." },
  { icon: Cpu, title: "iOS & Android Apps", description: "Expert mobile application development for both iOS and Android platforms with user-friendly interfaces." },
  { icon: Layers, title: "System Integration", description: "Design, build and operate practical and robust solutions ensuring IT infrastructure flexibility and business continuity." },
  { icon: Briefcase, title: "Business Consulting", description: "Leveraging global experience and deep industry insights to realign people, processes and technology to realize objectives." },
];

const ServicesPage = () => {
  return (
    <Layout>
      <section className={styles.hero}>
        <div className="blob blob-primary w-[500px] h-[500px] -top-40 -right-40" />
        <div className="blob blob-secondary w-[400px] h-[400px] bottom-0 -left-20 opacity-30" />
        <div className="section-container relative z-10">
          <div className={styles.heroContent}>
            <span className={styles.label}>Our Services</span>
            <h1 className={styles.heroHeading}>
              Expert Solutions for{" "}
              <span className="gradient-text">ERP Excellence</span>
            </h1>
            <p className={styles.heroText}>
              Providing expert solutions and services around Infor M3, LN, and SAP, 
              from implementation to ongoing support and beyond.
            </p>
          </div>
        </div>
      </section>

      <section className="section-padding">
        <div className="section-container">
          <div className={styles.sectionHeader}>
            <span className={styles.label}>Core Services</span>
            <h2 className={styles.sectionHeading}>Infor M3, LN & SAP Expertise</h2>
          </div>
          <div className={styles.servicesList}>
            {mainServices.map((service, index) => (
              <div key={service.title} className={styles.serviceRow}>
                <div className={index % 2 === 1 ? styles.serviceContentReverse : ""}>
                  <div className="icon-wrapper mb-6">
                    <service.icon className="w-8 h-8 text-primary" />
                  </div>
                  <h3 className={styles.serviceTitle}>{service.title}</h3>
                  <p className={styles.serviceDesc}>{service.description}</p>
                  <ul className={styles.featureGrid}>
                    {service.features.map((feature) => (
                      <li key={feature} className={styles.featureItem}>
                        <CheckCircle2 className="w-5 h-5 text-primary flex-shrink-0" />
                        <span>{feature}</span>
                      </li>
                    ))}
                  </ul>
                  <Button variant="hero" asChild>
                    <Link to="/contact">
                      Learn More
                      <ArrowRight className="w-5 h-5" />
                    </Link>
                  </Button>
                </div>
                <div className={`${index % 2 === 1 ? styles.serviceVisualFirst : ""}`}>
                  <div className={styles.serviceVisual}>
                    <service.icon className={styles.serviceVisualIcon} />
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section-padding section-alt">
        <div className="section-container">
          <div className={styles.sectionHeader}>
            <span className={styles.label}>Digital Solutions</span>
            <h2 className={styles.sectionHeading}>Beyond M3 - Complete Digital Services</h2>
          </div>
          <div className={styles.digitalGrid}>
            {digitalServices.map((service) => (
              <div key={service.title} className="card-service">
                <div className="icon-wrapper mb-4">
                  <service.icon className="w-6 h-6 text-primary" />
                </div>
                <h3 className={styles.digitalTitle}>{service.title}</h3>
                <p className={styles.digitalDesc}>{service.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section-padding">
        <div className="section-container">
          <div className={styles.practiceGrid}>
            <div>
              <span className={styles.label}>M3 Expertise</span>
              <h2 className={styles.sectionHeading}>Movex/M3 Practice Highlights</h2>
              <ul className={styles.practiceList}>
                {["Ready-to-use Movex/M3 implementation templates for faster & accurate implementations", "Diligent use of Move-Up implementation methodologies", "Expertise in Business Process Re-engineering (BPR) and Business Consulting", "Technical Expertise in M3, MAK, MEC, ION, and MOM", "Support for product and equipment sales along with after-sales service processes"].map((item) => (
                  <li key={item} className={styles.practiceItem}>
                    <CheckCircle2 className="w-6 h-6 text-primary flex-shrink-0 mt-0.5" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <span className={styles.label}>SAP Expertise</span>
              <h2 className={styles.sectionHeading}>SAP Practice Highlights</h2>
              <ul className={styles.practiceList}>
                {["SAP S/4HANA implementation and migration from ECC", "SAP FICO, MM, SD, PP, and HCM module expertise", "SAP BTP (Business Technology Platform) integration", "SAP Analytics Cloud and reporting solutions", "SAP Fiori/UI5 custom application development"].map((item) => (
                  <li key={item} className={styles.practiceItem}>
                    <CheckCircle2 className="w-6 h-6 text-primary flex-shrink-0 mt-0.5" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
          
          <div className={styles.advantagesGrid}>
            <div className={styles.advantageCard1}>
              <h3 className={styles.advantageTitle}>Advantages of Movex/M3</h3>
              <ul className={styles.advantageList}>
                <li>• Complete management view of customers with sales and after-sales service</li>
                <li>• Efficient management of multiple operational units</li>
                <li>• Lot and serial number traceability management</li>
                <li>• Advanced applications to control information, material and financial flows</li>
              </ul>
            </div>
            <div className={styles.advantageCard2}>
              <h3 className={styles.advantageTitle}>Advantages of SAP</h3>
              <ul className={styles.advantageList}>
                <li>• Real-time analytics and intelligent insights with embedded AI</li>
                <li>• Seamless integration across finance, supply chain, and operations</li>
                <li>• Cloud-native architecture with S/4HANA for scalability</li>
                <li>• Industry-specific best practices and compliance standards</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      <section className="section-padding section-alt">
        <div className="section-container text-center">
          <h2 className={styles.sectionHeading}>Need a Custom Solution?</h2>
          <p className={styles.ctaText}>Every business is unique. Let's discuss how we can tailor our M3 and SAP services to your specific needs.</p>
          <Button variant="hero" size="xl" asChild>
            <Link to="/contact">
              Schedule a Consultation
              <ArrowRight className="w-5 h-5" />
            </Link>
          </Button>
        </div>
      </section>
    </Layout>
  );
};

export default ServicesPage;
