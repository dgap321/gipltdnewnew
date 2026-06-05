
import React from 'react';
import { Helmet } from 'react-helmet';
import { motion } from 'framer-motion';
import { Target, Eye, Shield, Users, Award, TrendingUp, MapPin } from 'lucide-react';
import Header from '@/components/Header.jsx';
import Footer from '@/components/Footer.jsx';
import IconCard from '@/components/IconCard.jsx';

const AboutPage = () => {
  const values = [
    { icon: Shield, title: 'Reliability', description: 'Dependable software platforms built for continuous highway operations' },
    { icon: Users, title: 'Transparency', description: 'Clear communication and professional documentation practices' },
    { icon: Award, title: 'Technical excellence', description: 'Quality-focused development with operational efficiency in mind' },
    { icon: Target, title: 'Indian innovation', description: 'Indigenous platforms designed for Indian highway contexts' },
    { icon: TrendingUp, title: 'Long-term partnership', description: 'Committed to sustained support and platform evolution' },
    { icon: Eye, title: 'Operational efficiency', description: 'Software designed to streamline highway management workflows' }
  ];

  return (
    <>
      <Helmet>
        <title>About Us - Gauravi Infrastructure Pvt Ltd</title>
        <meta name="description" content="Established 2015, Gauravi Infrastructure develops indigenous software platforms for MLFF tolling and ATMS highway monitoring across India." />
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
              About Gauravi Infrastructure
            </h1>
            <p className="text-xl text-secondary leading-relaxed">
              Indigenous software development for India's highway infrastructure modernization
            </p>
          </motion.div>
        </div>
      </section>

      {/* Company Overview */}
      <section className="py-20">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="max-w-4xl mx-auto"
          >
            <h2 className="text-3xl md:text-4xl font-bold mb-6 text-primary">Company overview</h2>
            <div className="space-y-6 text-lg text-secondary leading-relaxed">
              <p>
                Gauravi Infrastructure Pvt Ltd is an Indian software development company established in 2015, focused on building indigenous platforms for tolling and highway traffic management operations.
              </p>
              <p>
                With headquarters in Jamshedpur, Jharkhand, and a regional office in Noida, Uttar Pradesh, we specialize in MLFF (Multi-Lane Free Flow) tolling software and ATMS (Advanced Traffic Management System) platforms designed for Indian highway infrastructure needs.
              </p>
              <p>
                Our software platforms support barrier-less tolling operations, real-time highway monitoring, incident management, and command center visibility. We maintain an integration-oriented approach, enabling connectivity with hardware ecosystems, third-party systems, and operational workflows.
              </p>
              <p>
                Gauravi Infrastructure serves highway operators, toll management companies, road concessionaires, EPC contractors, infrastructure developers, and government road agencies with professional documentation, capability statements, and tender-ready communication.
              </p>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="py-20 bg-muted/50">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
              className="bg-card rounded-2xl p-8 shadow-sm border border-border/50"
            >
              <div className="inline-flex items-center justify-center w-14 h-14 rounded-xl bg-primary/10 mb-6 border border-primary/20">
                <Target className="h-7 w-7 text-primary" />
              </div>
              <h2 className="text-2xl md:text-3xl font-bold mb-4 text-primary">Mission</h2>
              <p className="text-lg text-secondary leading-relaxed">
                To develop reliable, indigenous, and scalable digital platforms that support India's transition toward smarter, safer, faster, and more efficient highway operations.
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="bg-card rounded-2xl p-8 shadow-sm border border-border/50"
            >
              <div className="inline-flex items-center justify-center w-14 h-14 rounded-xl bg-primary/10 mb-6 border border-primary/20">
                <Eye className="h-7 w-7 text-primary" />
              </div>
              <h2 className="text-2xl md:text-3xl font-bold mb-4 text-primary">Vision</h2>
              <p className="text-lg text-secondary leading-relaxed">
                To become a trusted Indian technology partner for next-generation tolling, traffic management, and intelligent highway infrastructure.
              </p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="py-24">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="text-center mb-16"
          >
            <h2 className="text-3xl md:text-4xl font-bold mb-4 text-primary">Our values</h2>
            <p className="text-lg text-secondary max-w-2xl mx-auto leading-relaxed">
              Principles that guide our software development and business approach
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {values.map((value, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
              >
                <IconCard icon={value.icon} title={value.title} description={value.description} />
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Office Presence */}
      <section className="py-20 bg-muted/50">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="text-center mb-16"
          >
            <h2 className="text-3xl md:text-4xl font-bold mb-4 text-primary">Office presence</h2>
            <p className="text-lg text-secondary max-w-2xl mx-auto leading-relaxed">
              Strategic locations supporting our operations and client engagement
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
              className="bg-card rounded-2xl p-8 shadow-sm border border-border/50"
            >
              <div className="inline-flex items-center justify-center w-14 h-14 rounded-xl bg-primary/10 mb-6 border border-primary/20">
                <MapPin className="h-7 w-7 text-primary" />
              </div>
              <h3 className="text-xl font-semibold mb-2 text-primary">Head Office</h3>
              <p className="text-secondary font-medium mb-4">Jamshedpur, Jharkhand</p>
              <p className="text-sm text-secondary leading-relaxed">
                Our headquarters in Jamshedpur serves as the primary development and operations center for our software platforms.
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="bg-card rounded-2xl p-8 shadow-sm border border-border/50"
            >
              <div className="inline-flex items-center justify-center w-14 h-14 rounded-xl bg-primary/10 mb-6 border border-primary/20">
                <MapPin className="h-7 w-7 text-primary" />
              </div>
              <h3 className="text-xl font-semibold mb-2 text-primary">Regional Office</h3>
              <p className="text-secondary font-medium mb-4">Noida, Uttar Pradesh</p>
              <p className="text-sm text-secondary leading-relaxed">
                Our Noida office supports client engagement, project coordination, and regional business development activities.
              </p>
            </motion.div>
          </div>
        </div>
      </section>

      <Footer />
    </>
  );
};

export default AboutPage;
