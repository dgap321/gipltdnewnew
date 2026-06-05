
import React from 'react';
import { Helmet } from 'react-helmet';
import { motion } from 'framer-motion';
import { Code, BarChart3, Database, Network, Zap, FileText, Users, Headphones } from 'lucide-react';
import Header from '@/components/Header.jsx';
import Footer from '@/components/Footer.jsx';
import CTAButton from '@/components/CTAButton.jsx';
import IconCard from '@/components/IconCard.jsx';

const CareersPage = () => {
  const whyWorkWithUs = [
    { icon: Network, title: 'Work on infrastructure technology', description: 'Build software platforms that power India\'s highway operations' },
    { icon: Zap, title: 'Contribute to Indian highway modernization', description: 'Be part of the transition to intelligent transport systems' },
    { icon: Code, title: 'Build software for real-world operations', description: 'Develop platforms used in live tolling and traffic management' },
    { icon: Database, title: 'Learn tolling/ATMS/ITS systems', description: 'Gain expertise in specialized highway infrastructure technology' },
    { icon: Users, title: 'Be part of focused technology direction', description: 'Work with a team committed to highway software excellence' }
  ];

  const areasOfInterest = [
    { icon: Code, title: 'Software development', description: 'Backend, frontend, and full-stack development for tolling and ATMS platforms' },
    { icon: BarChart3, title: 'Dashboard development', description: 'Building operational dashboards and visualization interfaces' },
    { icon: Database, title: 'Database management', description: 'Database design, optimization, and transaction management' },
    { icon: Network, title: 'ITS/ATMS systems', description: 'Intelligent transport systems and traffic management technology' },
    { icon: Zap, title: 'Tolling technology', description: 'MLFF tolling systems, vehicle identification, and transaction processing' },
    { icon: Users, title: 'Project coordination', description: 'Technical project management and client engagement' },
    { icon: FileText, title: 'Technical documentation', description: 'Documentation, capability statements, and technical writing' },
    { icon: Headphones, title: 'Support & operations', description: 'Platform support, monitoring, and operational assistance' }
  ];

  return (
    <>
      <Helmet>
        <title>Careers - Gauravi Infrastructure Pvt Ltd</title>
        <meta name="description" content="Join our team building indigenous software platforms for MLFF tolling and ATMS highway monitoring. Work on technology for India\'s highway infrastructure modernization." />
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
              Build technology for India's highway future
            </h1>
            <p className="text-xl text-secondary leading-relaxed">
              Join our team developing indigenous software platforms for tolling and highway management
            </p>
          </motion.div>
        </div>
      </section>

      {/* Why Work With Us */}
      <section className="py-24">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="text-center mb-16"
          >
            <h2 className="text-3xl md:text-4xl font-bold mb-4 text-foreground">Why work with us</h2>
            <p className="text-lg text-secondary max-w-2xl mx-auto leading-relaxed">
              Opportunities to contribute to India's highway infrastructure modernization
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-5xl mx-auto">
            {whyWorkWithUs.map((item, index) => (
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

      {/* Areas of Interest */}
      <section className="py-24 bg-muted/50">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="text-center mb-16"
          >
            <h2 className="text-3xl md:text-4xl font-bold mb-4 text-foreground">Areas of interest</h2>
            <p className="text-lg text-secondary max-w-2xl mx-auto leading-relaxed">
              Technical and operational roles supporting our software platforms
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {areasOfInterest.map((area, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
              >
                <IconCard icon={area.icon} title={area.title} description={area.description} />
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Company Context */}
      <section className="py-24">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="max-w-4xl mx-auto"
          >
            <h2 className="text-3xl md:text-4xl font-bold mb-6 text-foreground">About Gauravi Infrastructure</h2>
            <div className="space-y-6 text-lg text-secondary leading-relaxed">
              <p>
                Gauravi Infrastructure Pvt Ltd is an Indian software company established in 2015, focused on developing indigenous platforms for MLFF tolling and ATMS highway monitoring operations.
              </p>
              <p>
                With offices in Jamshedpur, Jharkhand (headquarters) and Noida, Uttar Pradesh (regional office), we serve highway operators, toll management companies, road concessionaires, EPC contractors, and government agencies across India.
              </p>
              <p>
                Our team works on modular, secure, and integration-ready software platforms that support barrier-less tolling operations, real-time traffic monitoring, incident management, and command center visibility for modern highway infrastructure.
              </p>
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
            <h2 className="text-3xl md:text-4xl font-bold mb-6 text-[hsl(var(--primary-foreground))]">Interested in joining our team?</h2>
            <p className="text-lg text-[hsl(var(--primary-foreground))]/90 leading-relaxed mb-8">
              Connect with us through our contact form. Select "Careers" as your enquiry type and share your background, interests, and how you'd like to contribute to highway infrastructure technology.
            </p>
            <CTAButton 
              to="/contact" 
              className="bg-white text-[hsl(var(--primary))] hover:bg-gray-100 border-none shadow-md" 
              showArrow
            >
              Get in touch
            </CTAButton>
          </motion.div>
        </div>
      </section>

      <Footer />
    </>
  );
};

export default CareersPage;
