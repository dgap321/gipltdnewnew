
import React from 'react';
import { Helmet } from 'react-helmet';
import { motion } from 'framer-motion';
import { FileText, CheckCircle2, Building2, Network, Shield, Users, TrendingUp } from 'lucide-react';
import Header from '@/components/Header.jsx';
import Footer from '@/components/Footer.jsx';
import CTAButton from '@/components/CTAButton.jsx';
import IconCard from '@/components/IconCard.jsx';

const TenderReadinessPage = () => {
  const tenderStrengths = [
    { icon: Building2, title: 'Established since 2015', description: 'Proven track record in highway software development' },
    { icon: Shield, title: 'Indian highway technology focus', description: 'Indigenous platforms designed for Indian infrastructure contexts' },
    { icon: Network, title: 'MLFF and ATMS software capability', description: 'Specialized expertise in tolling and traffic management systems' },
    { icon: FileText, title: 'Professional documentation readiness', description: 'Company profiles, capability statements, and technical documentation' },
    { icon: CheckCircle2, title: 'Integration-oriented approach', description: 'API-based architecture for ecosystem connectivity' },
    { icon: Users, title: 'Enterprise and government-facing communication', description: 'Professional engagement aligned with procurement processes' },
    { icon: TrendingUp, title: 'Long-term infrastructure sector orientation', description: 'Committed to sustained platform development and support' }
  ];

  return (
    <>
      <Helmet>
        <title>Tender & Government Readiness - Gauravi Infrastructure Pvt Ltd</title>
        <meta name="description" content="Government-ready documentation, tender-oriented strengths, and professional capability statements for highway infrastructure projects and RFP submissions." />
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
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold leading-tight mb-6 text-foreground" style={{ letterSpacing: '-0.02em' }}>
              Tender & government readiness
            </h1>
            <p className="text-xl text-secondary leading-relaxed">
              Professional documentation and capability positioning for highway infrastructure projects
            </p>
          </motion.div>
        </div>
      </section>

      {/* Government & Infrastructure Focus */}
      <section className="py-20">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="max-w-4xl mx-auto"
          >
            <h2 className="text-3xl md:text-4xl font-bold mb-6 text-foreground">Government & infrastructure focus</h2>
            <div className="space-y-6 text-lg text-secondary leading-relaxed">
              <p>
                Gauravi Infrastructure maintains a professional orientation toward government highway projects, infrastructure tenders, and RFP-based procurement processes. Our company documentation, capability statements, and communication practices are structured to support tender submissions and project discussions.
              </p>
              <p>
                We understand the requirements of government agencies, public sector undertakings, and infrastructure authorities seeking indigenous software solutions for MLFF tolling and ATMS operations. Our platforms are designed with government-ready features including security, auditability, compliance support, and professional documentation.
              </p>
              <p>
                As an Indian company established in 2015 with offices in Jamshedpur and Noida, we bring local presence, indigenous development capabilities, and long-term commitment to India's highway infrastructure modernization.
              </p>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Tender-Oriented Strengths */}
      <section className="py-24 bg-muted/50">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="text-center mb-16"
          >
            <h2 className="text-3xl md:text-4xl font-bold mb-4 text-foreground">Tender-oriented strengths</h2>
            <p className="text-lg text-secondary max-w-2xl mx-auto leading-relaxed">
              Key capabilities and positioning for government and infrastructure tenders
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {tenderStrengths.map((strength, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
              >
                <IconCard icon={strength.icon} title={strength.title} description={strength.description} />
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Documentation Support */}
      <section className="py-24">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="max-w-4xl mx-auto"
          >
            <h2 className="text-3xl md:text-4xl font-bold mb-6 text-foreground">Documentation support</h2>
            <div className="space-y-6 text-lg text-secondary leading-relaxed">
              <p>
                We maintain professional documentation to support tender submissions, RFP responses, and project discussions:
              </p>
              <ul className="space-y-4 ml-6">
                <li className="flex items-start gap-3">
                  <CheckCircle2 className="h-6 w-6 text-primary flex-shrink-0 mt-0.5" />
                  <span><strong className="text-foreground">Company profile:</strong> Comprehensive overview of Gauravi Infrastructure, our history, capabilities, and positioning</span>
                </li>
                <li className="flex items-start gap-3">
                  <CheckCircle2 className="h-6 w-6 text-primary flex-shrink-0 mt-0.5" />
                  <span><strong className="text-foreground">Solution overview:</strong> Detailed descriptions of MLFF tolling and ATMS software platforms</span>
                </li>
                <li className="flex items-start gap-3">
                  <CheckCircle2 className="h-6 w-6 text-primary flex-shrink-0 mt-0.5" />
                  <span><strong className="text-foreground">Capability statements:</strong> Technical and business capabilities aligned with tender requirements</span>
                </li>
                <li className="flex items-start gap-3">
                  <CheckCircle2 className="h-6 w-6 text-primary flex-shrink-0 mt-0.5" />
                  <span><strong className="text-foreground">Project discussion documents:</strong> Materials supporting capability presentations and technical discussions</span>
                </li>
                <li className="flex items-start gap-3">
                  <CheckCircle2 className="h-6 w-6 text-primary flex-shrink-0 mt-0.5" />
                  <span><strong className="text-foreground">Support and maintenance approach:</strong> Documentation of our platform support and evolution methodology</span>
                </li>
              </ul>
            </div>
          </motion.div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 bg-[hsl(var(--primary))] text-[hsl(var(--primary-foreground))]">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="text-center max-w-3xl mx-auto"
          >
            <h2 className="text-3xl md:text-4xl font-bold mb-6 text-[hsl(var(--primary-foreground))]">Need our company profile for a tender or project discussion?</h2>
            <p className="text-lg text-[hsl(var(--primary-foreground))]/90 leading-relaxed mb-8">
              Request our comprehensive company profile, capability statements, and solution documentation for your tender submission or project evaluation.
            </p>
            <CTAButton 
              to="/contact" 
              className="bg-white text-[hsl(var(--primary))] hover:bg-gray-100 border-none shadow-md" 
              showArrow
            >
              Request Company Profile
            </CTAButton>
          </motion.div>
        </div>
      </section>

      <Footer />
    </>
  );
};

export default TenderReadinessPage;
