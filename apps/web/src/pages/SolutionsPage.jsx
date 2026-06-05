
import React from 'react';
import { Helmet } from 'react-helmet';
import { motion } from 'framer-motion';
import { Zap, Network, CheckCircle2, BarChart3, Shield, Database } from 'lucide-react';
import Header from '@/components/Header.jsx';
import Footer from '@/components/Footer.jsx';
import CTAButton from '@/components/CTAButton.jsx';

const SolutionsPage = () => {
  const mlffCapabilities = [
    { icon: Zap, title: 'Barrier-less tolling support', description: 'Software workflows for free-flow toll collection operations' },
    { icon: Network, title: 'Vehicle identification workflow support', description: 'Integration-ready design for RFID, ANPR, and FASTag systems' },
    { icon: Database, title: 'Toll transaction management', description: 'Transaction recording, validation, and reconciliation capabilities' },
    { icon: Shield, title: 'Exception and enforcement support', description: 'Violation detection, blacklist management, and enforcement workflows' },
    { icon: BarChart3, title: 'Operational dashboard and reporting', description: 'Real-time visibility and management information for toll operations' },
    { icon: CheckCircle2, title: 'Integration-oriented design', description: 'API-based connectivity for payment gateways, banks, and third-party systems' }
  ];

  const atmsCapabilities = [
    { icon: Network, title: 'Real-time traffic monitoring support', description: 'Software platform for continuous highway traffic visibility' },
    { icon: Shield, title: 'Incident and alert management', description: 'Event detection, classification, and notification workflows' },
    { icon: BarChart3, title: 'Command center visibility', description: 'Centralized dashboards for highway operations management' },
    { icon: Zap, title: 'Emergency response coordination support', description: 'Incident response workflows and communication tools' },
    { icon: Database, title: 'Highway asset and event visibility', description: 'Equipment status tracking and operational event logging' },
    { icon: CheckCircle2, title: 'Analytics and reporting support', description: 'Traffic pattern analysis and operational performance metrics' }
  ];

  return (
    <>
      <Helmet>
        <title>Solutions - Gauravi Infrastructure Pvt Ltd</title>
        <meta name="description" content="MLFF tolling software and ATMS highway monitoring platforms. Indigenous solutions for barrier-less tolling and intelligent traffic management." />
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
              Software solutions for modern highway operations
            </h1>
            <p className="text-xl text-secondary leading-relaxed">
              Indigenous platforms for MLFF tolling and ATMS highway monitoring
            </p>
          </motion.div>
        </div>
      </section>

      {/* MLFF Tolling Software */}
      <section className="py-24">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center mb-16">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
            >
              <h2 className="text-3xl md:text-4xl font-bold mb-4 text-foreground">MLFF tolling software</h2>
              <p className="text-xl text-secondary font-medium mb-6 leading-relaxed">
                Software for barrier-less tolling operations
              </p>
              <p className="text-secondary leading-relaxed mb-8">
                Our MLFF tolling platform provides comprehensive software support for barrier-less toll collection operations. The system is designed to integrate with vehicle identification hardware, manage toll transactions, handle exceptions and enforcement workflows, and provide operational visibility through dashboards and reports.
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
              className="relative h-96 rounded-2xl overflow-hidden shadow-lg border border-primary/10"
            >
              <img
                src="https://horizons-cdn.hostinger.com/7038c288-3635-4816-a4a7-e3fd770c294e/7a2b6c5eb54017d05c812f0cc7ae0d73.png"
                alt="Highway tolling gantry system with electronic toll collection infrastructure"
                className="w-full h-full object-cover"
              />
            </motion.div>
          </div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            <h3 className="text-2xl font-semibold mb-8 text-foreground">Business capabilities</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {mlffCapabilities.map((capability, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  className="bg-card rounded-xl p-6 shadow-sm hover:shadow-md transition-shadow duration-300 border border-border/50"
                >
                  <div className="inline-flex items-center justify-center w-12 h-12 rounded-xl bg-primary/10 mb-4 border border-primary/20">
                    <capability.icon className="h-6 w-6 text-primary" />
                  </div>
                  <h4 className="text-lg font-semibold mb-2 text-foreground">{capability.title}</h4>
                  <p className="text-sm text-secondary leading-relaxed">{capability.description}</p>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      {/* ATMS Software */}
      <section className="py-24 bg-muted/50">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center mb-16">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
              className="relative h-96 rounded-2xl overflow-hidden shadow-lg border border-primary/10 lg:order-first"
            >
              <img
                src="https://horizons-cdn.hostinger.com/7038c288-3635-4816-a4a7-e3fd770c294e/a09ad218ee1691fe78130551d92a905f.png"
                alt="FASTag toll plaza with express lanes and electronic toll collection system"
                className="w-full h-full object-cover"
              />
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
            >
              <h2 className="text-3xl md:text-4xl font-bold mb-4 text-foreground">ATMS software for highways</h2>
              <p className="text-xl text-secondary font-medium mb-6 leading-relaxed">
                Software for intelligent highway monitoring
              </p>
              <p className="text-secondary leading-relaxed mb-8">
                Our ATMS platform delivers software capabilities for real-time highway traffic monitoring, incident management, and command center operations. The system supports integration with traffic sensors, CCTV networks, and field equipment to provide comprehensive visibility and operational control.
              </p>
            </motion.div>
          </div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            <h3 className="text-2xl font-semibold mb-8 text-foreground">Business capabilities</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {atmsCapabilities.map((capability, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  className="bg-card rounded-xl p-6 shadow-sm hover:shadow-md transition-shadow duration-300 border border-border/50"
                >
                  <div className="inline-flex items-center justify-center w-12 h-12 rounded-xl bg-primary/10 mb-4 border border-primary/20">
                    <capability.icon className="h-6 w-6 text-primary" />
                  </div>
                  <h4 className="text-lg font-semibold mb-2 text-foreground">{capability.title}</h4>
                  <p className="text-sm text-secondary leading-relaxed">{capability.description}</p>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="text-center max-w-3xl mx-auto"
          >
            <h2 className="text-3xl md:text-4xl font-bold mb-6 text-foreground">Need a capability discussion?</h2>
            <p className="text-lg text-secondary leading-relaxed mb-8">
              Connect with us to discuss how our software platforms can support your tolling or highway monitoring requirements.
            </p>
            <CTAButton to="/contact" variant="primary" showArrow>
              Connect with us
            </CTAButton>
          </motion.div>
        </div>
      </section>

      <Footer />
    </>
  );
};

export default SolutionsPage;
