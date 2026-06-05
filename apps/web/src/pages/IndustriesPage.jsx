
import React from 'react';
import { Helmet } from 'react-helmet';
import { motion } from 'framer-motion';
import { Route as Highway, Building2, HardHat, Landmark, TrendingUp, Users, Zap, Network } from 'lucide-react';
import Header from '@/components/Header.jsx';
import Footer from '@/components/Footer.jsx';
import SectionCard from '@/components/SectionCard.jsx';

const IndustriesPage = () => {
  const industries = [
    {
      icon: Highway,
      title: 'Highway operators',
      description: 'Software platforms for toll collection operations, traffic monitoring, and highway management across operational networks'
    },
    {
      icon: Building2,
      title: 'Toll management companies',
      description: 'Comprehensive tolling software supporting barrier-less operations, transaction management, and revenue reconciliation'
    },
    {
      icon: HardHat,
      title: 'Road concessionaires',
      description: 'Integrated platforms for toll operations, traffic management, and operational visibility across concessioned highway stretches'
    },
    {
      icon: Users,
      title: 'EPC contractors',
      description: 'Technology solutions for highway projects requiring tolling and traffic management system implementation'
    },
    {
      icon: TrendingUp,
      title: 'Infrastructure developers',
      description: 'Software platforms supporting highway infrastructure projects with tolling and monitoring requirements'
    },
    {
      icon: Landmark,
      title: 'Government road agencies',
      description: 'Indigenous software solutions aligned with government highway modernization and intelligent transport initiatives'
    },
    {
      icon: Zap,
      title: 'Smart mobility projects',
      description: 'Integration-ready platforms for intelligent transport systems and connected highway infrastructure initiatives'
    },
    {
      icon: Network,
      title: 'System integrators',
      description: 'API-based software platforms enabling integration with hardware ecosystems and third-party operational systems'
    },
    {
      icon: Building2,
      title: 'Highway command centers',
      description: 'Centralized monitoring and management platforms for multi-corridor highway operations and incident response'
    }
  ];

  return (
    <>
      <Helmet>
        <title>Industries Served - Gauravi Infrastructure Pvt Ltd</title>
        <meta name="description" content="Serving highway operators, toll management companies, road concessionaires, EPC contractors, government agencies, and infrastructure developers with indigenous software platforms." />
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
              Industries served
            </h1>
            <p className="text-xl text-secondary leading-relaxed">
              Software platforms for highway infrastructure stakeholders across India
            </p>
          </motion.div>
        </div>
      </section>

      {/* Industries Grid */}
      <section className="py-24">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="text-center mb-16"
          >
            <h2 className="text-3xl md:text-4xl font-bold mb-4 text-primary">Stakeholder groups</h2>
            <p className="text-lg text-secondary max-w-2xl mx-auto leading-relaxed">
              Our software platforms support diverse organizations involved in highway infrastructure development, operations, and management
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
            {industries.map((industry, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
              >
                <SectionCard
                  icon={industry.icon}
                  title={industry.title}
                  description={industry.description}
                />
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Context Section */}
      <section className="py-24 bg-muted/50">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="max-w-4xl mx-auto"
          >
            <h2 className="text-3xl md:text-4xl font-bold mb-6 text-primary">Industry context</h2>
            <div className="space-y-6 text-lg text-secondary leading-relaxed">
              <p>
                India's highway infrastructure is undergoing significant modernization with the adoption of barrier-less tolling, intelligent traffic management systems, and integrated command center operations. This transformation requires reliable software platforms that can support diverse operational requirements across different stakeholder groups.
              </p>
              <p>
                Gauravi Infrastructure serves this ecosystem with indigenous MLFF tolling and ATMS software platforms designed for Indian highway contexts. Our solutions support highway operators managing toll collection, traffic monitoring companies coordinating incident response, government agencies implementing intelligent transport initiatives, and infrastructure developers executing highway projects.
              </p>
              <p>
                We maintain professional documentation, capability statements, and tender-ready communication to support procurement processes, RFP responses, and project discussions across the highway infrastructure sector.
              </p>
            </div>
          </motion.div>
        </div>
      </section>

      <Footer />
    </>
  );
};

export default IndustriesPage;
