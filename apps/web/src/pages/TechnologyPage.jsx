
import React from 'react';
import { Helmet } from 'react-helmet';
import { motion } from 'framer-motion';
import { Blocks, Shield, Activity, Network, BarChart3, FileCheck, TrendingUp, Cpu } from 'lucide-react';
import Header from '@/components/Header.jsx';
import Footer from '@/components/Footer.jsx';
import IconCard from '@/components/IconCard.jsx';

const TechnologyPage = () => {
  const technologyApproach = [
    { icon: Blocks, title: 'Modular software design', description: 'Component-based architecture enabling flexible deployment and customization' },
    { icon: Shield, title: 'Secure workflows', description: 'Authentication, authorization, and audit trail capabilities built into platform design' },
    { icon: Activity, title: 'Real-time operational visibility', description: 'Live dashboards and monitoring interfaces for continuous operations management' },
    { icon: Network, title: 'API-based integration readiness', description: 'RESTful APIs and standard protocols for ecosystem connectivity' },
    { icon: BarChart3, title: 'Dashboard-driven management', description: 'Visual interfaces for operational control and decision support' },
    { icon: FileCheck, title: 'Auditability and traceability', description: 'Comprehensive logging and reporting for compliance and analysis' },
    { icon: TrendingUp, title: 'Scalable deployment thinking', description: 'Architecture designed to support growth in traffic volume and geographic coverage' },
    { icon: Cpu, title: 'Hardware ecosystem readiness', description: 'Integration support for RFID readers, ANPR cameras, sensors, and field equipment' }
  ];

  return (
    <>
      <Helmet>
        <title>Technology - Gauravi Infrastructure Pvt Ltd</title>
        <meta name="description" content="Modular, secure, and integration-ready software architecture for MLFF tolling and ATMS highway monitoring platforms." />
      </Helmet>

      <Header />

      {/* Hero Section */}
      <section className="py-24 bg-gradient-to-br from-primary/10 via-background to-primary/5">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="max-w-4xl mx-auto text-center"
          >
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold leading-tight mb-6 text-primary" style={{ letterSpacing: '-0.02em' }}>
              Technology approach
            </h1>
            <p className="text-xl text-secondary leading-relaxed">
              Modular, secure, and integration-ready software architecture
            </p>
          </motion.div>
        </div>
      </section>

      {/* Technology Approach */}
      <section className="py-24">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="text-center mb-16"
          >
            <h2 className="text-3xl md:text-4xl font-bold mb-4 text-primary">Platform architecture principles</h2>
            <p className="text-lg text-secondary max-w-2xl mx-auto leading-relaxed">
              Core technical characteristics of our software platforms
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {technologyApproach.map((item, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
              >
                <IconCard icon={item.icon} title={item.title} description={item.description} />
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Integration Readiness */}
      <section className="py-24 bg-muted/50">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="max-w-4xl mx-auto"
          >
            <h2 className="text-3xl md:text-4xl font-bold mb-6 text-primary">Integration readiness</h2>
            <div className="space-y-6 text-lg text-secondary leading-relaxed">
              <p>
                Our software platforms are designed with integration as a core principle. API-based architecture enables connectivity with hardware ecosystems, third-party systems, payment gateways, and operational tools.
              </p>
              <p>
                For MLFF tolling operations, integration support includes RFID readers, ANPR camera systems, FASTag infrastructure, payment processors, and banking interfaces. For ATMS operations, integration capabilities extend to traffic sensors, CCTV networks, weather monitoring systems, and emergency response coordination tools.
              </p>
              <p>
                Standard protocols, RESTful APIs, and documented interfaces facilitate system integration while maintaining security, performance, and operational reliability.
              </p>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Data & Visibility */}
      <section className="py-24">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="max-w-4xl mx-auto"
          >
            <h2 className="text-3xl md:text-4xl font-bold mb-6 text-primary">Data & visibility</h2>
            <div className="space-y-6 text-lg text-secondary leading-relaxed">
              <p>
                Operational dashboards provide real-time visibility into tolling transactions, traffic conditions, incident status, and system health. Management interfaces support decision-making with aggregated metrics, trend analysis, and performance indicators.
              </p>
              <p>
                Reporting capabilities include transaction reconciliation, revenue analysis, traffic pattern studies, incident response metrics, and operational performance summaries. Data export and API access enable integration with business intelligence tools and enterprise systems.
              </p>
              <p>
                Alert and notification mechanisms ensure timely awareness of exceptions, violations, incidents, and system events requiring operational attention.
              </p>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Future Readiness */}
      <section className="py-24 bg-muted/50">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="max-w-4xl mx-auto"
          >
            <h2 className="text-3xl md:text-4xl font-bold mb-6 text-primary">Future readiness</h2>
            <div className="space-y-6 text-lg text-secondary leading-relaxed">
              <p>
                Our platform architecture is designed to evolve with India's highway modernization trajectory. As intelligent transport systems, smart mobility initiatives, and connected vehicle technologies advance, our modular and integration-oriented approach positions us to incorporate emerging capabilities.
              </p>
              <p>
                We maintain awareness of developments in vehicle-to-infrastructure communication, advanced analytics, artificial intelligence applications in traffic management, and next-generation tolling technologies. Our software design principles support platform evolution while maintaining operational stability.
              </p>
              <p>
                Long-term infrastructure projects require technology partners committed to sustained platform development, support, and adaptation to changing requirements. Gauravi Infrastructure maintains this orientation toward continuous improvement and future-ready capabilities.
              </p>
            </div>
          </motion.div>
        </div>
      </section>

      <Footer />
    </>
  );
};

export default TechnologyPage;
