
import React from 'react';
import { Helmet } from 'react-helmet';
import { motion } from 'framer-motion';
import { Mail, Phone, MapPin, Building2 } from 'lucide-react';
import Header from '@/components/Header.jsx';
import Footer from '@/components/Footer.jsx';
import ContactForm from '@/components/ContactForm.jsx';

const ContactPage = () => {
  return (
    <>
      <Helmet>
        <title>Contact Us - Gauravi Infrastructure Pvt Ltd</title>
        <meta name="description" content="Connect with Gauravi Infrastructure for company profile requests, capability discussions, tender support, or project enquiries. Offices in Jamshedpur and Noida." />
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
              Connect with Gauravi Infrastructure Pvt Ltd
            </h1>
            <p className="text-xl text-secondary leading-relaxed">
              Company profile requests, capability discussions, tender support, and project enquiries
            </p>
          </motion.div>
        </div>
      </section>

      {/* Contact Form & Details */}
      <section className="py-24">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
            {/* Contact Form */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
              className="lg:col-span-2"
            >
              <div className="bg-card rounded-2xl p-8 shadow-sm border border-border/50">
                <h2 className="text-2xl font-bold mb-6 text-primary">Send us an enquiry</h2>
                <ContactForm />
              </div>
            </motion.div>

            {/* Company Details */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="space-y-6"
            >
              <div className="bg-card rounded-2xl p-6 shadow-sm border border-border/50 hover:shadow-md transition-shadow">
                <div className="inline-flex items-center justify-center w-12 h-12 rounded-xl bg-primary/10 mb-4 border border-primary/20">
                  <Building2 className="h-6 w-6 text-primary" />
                </div>
                <h3 className="text-lg font-bold mb-2 text-primary">Company</h3>
                <p className="text-secondary text-sm leading-relaxed">
                  Gauravi Infrastructure Pvt Ltd<br />
                  Established 2015
                </p>
              </div>

              <div className="bg-card rounded-2xl p-6 shadow-sm border border-border/50 hover:shadow-md transition-shadow">
                <div className="inline-flex items-center justify-center w-12 h-12 rounded-xl bg-primary/10 mb-4 border border-primary/20">
                  <MapPin className="h-6 w-6 text-primary" />
                </div>
                <h3 className="text-lg font-bold mb-2 text-primary">Head Office</h3>
                <p className="text-secondary text-sm leading-relaxed">
                  Jamshedpur, Jharkhand
                </p>
              </div>

              <div className="bg-card rounded-2xl p-6 shadow-sm border border-border/50 hover:shadow-md transition-shadow">
                <div className="inline-flex items-center justify-center w-12 h-12 rounded-xl bg-primary/10 mb-4 border border-primary/20">
                  <MapPin className="h-6 w-6 text-primary" />
                </div>
                <h3 className="text-lg font-bold mb-2 text-primary">Regional Office</h3>
                <p className="text-secondary text-sm leading-relaxed">
                  Noida, Uttar Pradesh
                </p>
              </div>

              <div className="bg-card rounded-2xl p-6 shadow-sm border border-border/50 hover:shadow-md transition-shadow">
                <div className="inline-flex items-center justify-center w-12 h-12 rounded-xl bg-primary/10 mb-4 border border-primary/20">
                  <Mail className="h-6 w-6 text-primary" />
                </div>
                <h3 className="text-lg font-bold mb-2 text-primary">Email</h3>
                <a
                  href="mailto:info@gauraviinfra.com"
                  className="text-secondary text-sm font-medium hover:text-primary hover:underline transition-colors duration-200"
                >
                  info@gauraviinfra.com
                </a>
              </div>

              <div className="bg-card rounded-2xl p-6 shadow-sm border border-border/50 hover:shadow-md transition-shadow">
                <div className="inline-flex items-center justify-center w-12 h-12 rounded-xl bg-primary/10 mb-4 border border-primary/20">
                  <Phone className="h-6 w-6 text-primary" />
                </div>
                <h3 className="text-lg font-bold mb-2 text-primary">Phone</h3>
                <p className="text-secondary text-sm font-medium">
                  +91-XXXXXXXXXX
                </p>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      <Footer />
    </>
  );
};

export default ContactPage;
