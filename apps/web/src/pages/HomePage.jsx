
import React from 'react';
import { Helmet } from 'react-helmet';
import { motion } from 'framer-motion';
import { Building2, MapPin, Target, Zap, Shield, Network, TrendingUp, CheckCircle2 } from 'lucide-react';
import Header from '@/components/Header.jsx';
import Footer from '@/components/Footer.jsx';
import CTAButton from '@/components/CTAButton.jsx';
import IconCard from '@/components/IconCard.jsx';

const HomePage = () => {
  const companySnapshot = [
    { icon: Building2, label: 'Established', value: '2015' },
    { icon: MapPin, label: 'Head Office', value: 'Jamshedpur, Jharkhand' },
    { icon: MapPin, label: 'Regional Office', value: 'Noida, Uttar Pradesh' },
    { icon: Target, label: 'Focus', value: 'MLFF & ATMS' }
  ];

  const whyGauravi = [
    { icon: Zap, title: 'Indigenous software development', description: 'Built in India for Indian highway infrastructure needs' },
    { icon: MapPin, title: 'Built for Indian highways', description: 'Designed for diverse traffic patterns and operational contexts' },
    { icon: Network, title: 'Integration-oriented', description: 'API-ready architecture for seamless ecosystem connectivity' },
    { icon: Shield, title: 'Government-ready', description: 'Documentation and processes aligned with tender requirements' },
    { icon: CheckCircle2, title: 'Secure & scalable', description: 'Enterprise-grade security with growth-ready infrastructure' },
    { icon: TrendingUp, title: 'Future-ready', description: 'Positioned for smart mobility and intelligent transport systems' }
  ];

  return (
    <>
      <Helmet>
        <title>Gauravi Infrastructure Pvt Ltd - Intelligent Tolling & Highway Management Software</title>
        <meta name="description" content="Indigenous software platforms for MLFF tolling and ATMS highway monitoring. Established 2015, serving modern India's highway infrastructure needs." />
      </Helmet>

      <Header />

      {/* Hero Section */}
      <section className="relative min-h-[90vh] flex items-center bg-gradient-to-br from-primary/10 via-background to-primary/5">
        <div className="absolute inset-0 overflow-hidden">
          <img
            src="https://images.unsplash.com/photo-1559969735-5dd466978807"
            alt="Modern highway infrastructure"
            className="w-full h-full object-cover opacity-5 mix-blend-multiply"
          />
        </div>
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="max-w-4xl">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
            >
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold leading-tight mb-6 text-foreground" style={{ letterSpacing: '-0.02em' }}>
                Intelligent tolling & highway management software for modern India
              </h1>
              <p className="text-xl md:text-2xl text-secondary leading-relaxed mb-8 max-w-3xl">
                Indigenous software platforms for MLFF tolling operations and ATMS highway monitoring, built to support India's highway infrastructure modernization.
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <CTAButton to="/contact" variant="primary" showArrow>
                  Request Company Profile
                </CTAButton>
                <CTAButton to="/solutions" variant="outline">
                  Explore Solutions
                </CTAButton>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Company Snapshot */}
      <section className="py-20 bg-muted/50">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6 lg:gap-8">
              {companySnapshot.map((item, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  className="bg-card rounded-xl p-6 shadow-sm hover:shadow-md transition-shadow duration-300 border border-border/50"
                >
                  <item.icon className="h-8 w-8 text-primary mb-4" />
                  <p className="text-sm font-medium text-secondary mb-1">{item.label}</p>
                  <p className="text-lg font-semibold text-foreground">{item.value}</p>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      {/* Business Focus */}
      <section className="py-24">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="text-center mb-16"
          >
            <h2 className="text-3xl md:text-4xl font-bold mb-4 text-foreground">Business focus</h2>
            <p className="text-lg text-secondary max-w-2xl mx-auto leading-relaxed">
              Specialized software platforms for tolling and highway traffic management
            </p>
          </motion.div>

          <div className="space-y-16 lg:space-y-24">
            {/* MLFF Tolling */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
              className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center"
            >
              <div>
                <h3 className="text-2xl md:text-3xl font-semibold mb-4 text-foreground">MLFF tolling</h3>
                <p className="text-secondary leading-relaxed mb-6">
                  Software platform supporting barrier-less tolling operations with vehicle identification workflow, transaction management, exception handling, and operational dashboards for modern highway toll collection.
                </p>
                <CTAButton to="/solutions" variant="outline" showArrow>
                  Learn more
                </CTAButton>
              </div>
              <div className="relative h-64 sm:h-72 lg:h-80 rounded-2xl overflow-hidden shadow-lg border border-primary/10">
                <img
                  src="https://horizons-cdn.hostinger.com/7038c288-3635-4816-a4a7-e3fd770c294e/b29892499c56f48e70427466fc6b3c1d.png"
                  alt="Highway tolling gantry system with multiple lanes of vehicles"
                  className="w-full h-full object-cover"
                />
              </div>
            </motion.div>

            {/* ATMS */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center"
            >
              <div className="relative h-64 sm:h-72 lg:h-80 rounded-2xl overflow-hidden shadow-lg border border-primary/10 md:order-first">
                <img
                  src="https://horizons-cdn.hostinger.com/7038c288-3635-4816-a4a7-e3fd770c294e/26eac2ea48e28c225b9e8c3451466320.png"
                  alt="FASTag toll plaza with express lanes and payment options"
                  className="w-full h-full object-cover"
                />
              </div>
              <div>
                <h3 className="text-2xl md:text-3xl font-semibold mb-4 text-foreground">ATMS</h3>
                <p className="text-secondary leading-relaxed mb-6">
                  Software platform for intelligent highway monitoring with real-time traffic visibility, incident management, command center operations, emergency response coordination, and analytics support.
                </p>
                <CTAButton to="/solutions" variant="outline" showArrow>
                  Learn more
                </CTAButton>
              </div>
            </motion.div>

            {/* Highway Command & Monitoring */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center"
            >
              <div>
                <h3 className="text-2xl md:text-3xl font-semibold mb-4 text-foreground">Highway command & monitoring</h3>
                <p className="text-secondary leading-relaxed mb-6">
                  Integrated visibility platforms combining tolling data, traffic monitoring, incident alerts, and operational dashboards for comprehensive highway management and decision support.
                </p>
                <CTAButton to="/technology" variant="outline" showArrow>
                  Learn more
                </CTAButton>
              </div>
              <div className="relative h-64 sm:h-72 lg:h-80 rounded-2xl overflow-hidden shadow-lg border border-primary/10">
                <img
                  src="https://horizons-cdn.hostinger.com/7038c288-3635-4816-a4a7-e3fd770c294e/302cf79ab28992b743084e2eeedf1d30.png"
                  alt="Central Command Dashboard interface showing traffic monitoring"
                  className="w-full h-full object-cover"
                />
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Why Gauravi Infrastructure */}
      <section className="py-24 bg-muted/50">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="text-center mb-16"
          >
            <h2 className="text-3xl md:text-4xl font-bold mb-4 text-foreground">Why Gauravi Infrastructure</h2>
            <p className="text-lg text-secondary max-w-2xl mx-auto leading-relaxed">
              Strategic advantages for highway infrastructure projects
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {whyGauravi.map((item, index) => (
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

      {/* Business & Tender Positioning */}
      <section className="py-24">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="max-w-4xl mx-auto text-center"
          >
            <h2 className="text-3xl md:text-4xl font-bold mb-6 text-foreground">Business & tender positioning</h2>
            <p className="text-lg text-secondary leading-relaxed mb-8">
              Gauravi Infrastructure is positioned to support highway operators, toll management companies, road concessionaires, EPC contractors, and government agencies with indigenous software platforms for MLFF tolling and ATMS operations. Our documentation, capability statements, and professional communication are structured to support tender submissions, RFP responses, and project discussions.
            </p>
            <CTAButton to="/tender-readiness" variant="primary" showArrow>
              View tender readiness
            </CTAButton>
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
            <h2 className="text-3xl md:text-4xl font-bold mb-6 text-[hsl(var(--primary-foreground))]">Ready to discuss your project?</h2>
            <p className="text-lg text-[hsl(var(--primary-foreground))]/90 leading-relaxed mb-8">
              Connect with us for company profile requests, capability discussions, tender support, or project enquiries.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <CTAButton 
                to="/contact" 
                className="bg-white text-[hsl(var(--primary))] hover:bg-gray-100 border-none shadow-md" 
                showArrow
              >
                Request Company Profile
              </CTAButton>
              <CTAButton 
                to="/contact" 
                className="border border-white text-white hover:bg-white/10 shadow-sm"
              >
                Discuss a Project
              </CTAButton>
            </div>
          </motion.div>
        </div>
      </section>

      <Footer />
    </>
  );
};

export default HomePage;
