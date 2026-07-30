'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { Shield, Target, Lightbulb, Award, Users } from 'lucide-react';
import { Card, CardContent } from '@/components/ui/Card';

const fadeInUp = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0 }
};

const staggerContainer = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.2
    }
  }
};

export default function AboutPage() {
  const values = [
    { icon: <Lightbulb className="w-8 h-8 text-accent" />, title: "Innovation", desc: "Redefining real estate through modern technology." },
    { icon: <Shield className="w-8 h-8 text-accent" />, title: "Trust", desc: "Transparent dealings and secure transactions." },
    { icon: <Award className="w-8 h-8 text-accent" />, title: "Quality", desc: "Partnering only with verified professionals." },
    { icon: <Target className="w-8 h-8 text-accent" />, title: "Excellence", desc: "Delivering beyond expectations, every time." }
  ];

  const team = [
    { name: "Zainab Ali", role: "Chief Executive Officer", image: "https://i.pravatar.cc/150?img=47" },
    { name: "Ahmed Raza", role: "Chief Technology Officer", image: "https://i.pravatar.cc/150?img=11" },
    { name: "Fatima Noor", role: "Head of Design", image: "https://i.pravatar.cc/150?img=5" },
    { name: "Usman Tariq", role: "Operations Director", image: "https://i.pravatar.cc/150?img=15" }
  ];

  const stats = [
    { value: "10,000+", label: "Properties Listed" },
    { value: "500+", label: "Verified Contractors" },
    { value: "50+", label: "Cities Covered" },
    { value: "1M+", label: "Happy Customers" }
  ];

  return (
    <div className="min-h-screen bg-background">
      {/* Hero Section */}
      <section className="relative py-24 px-4 bg-primary text-primary-foreground overflow-hidden">
        <div className="absolute inset-0 bg-[url('/hero-bg.jpg')] bg-cover bg-center opacity-10 mix-blend-overlay"></div>
        <div className="container mx-auto max-w-5xl relative z-10 text-center">
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <h1 className="text-4xl md:text-6xl font-extrabold mb-6 tracking-tight">
              Building Pakistan's Future
            </h1>
            <p className="text-xl md:text-2xl text-accent font-medium mb-8">
              Find • Build • Design
            </p>
            <p className="text-lg text-slate-300 max-w-3xl mx-auto leading-relaxed">
              BuildNest Pakistan is the premier all-in-one platform revolutionizing the real estate and construction industry. We connect visionaries with builders, making dream homes a reality across the nation.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Our Story */}
      <section className="py-20 px-4 container mx-auto max-w-6xl">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            variants={fadeInUp}
          >
            <h2 className="text-3xl font-bold mb-6 text-foreground">Our Story</h2>
            <div className="space-y-4 text-muted-foreground leading-relaxed">
              <p>
                Founded in 2024, BuildNest Pakistan emerged from a simple realization: finding a home, hiring a contractor, and sourcing materials were disconnected, stressful processes in Pakistan.
              </p>
              <p>
                We set out to create a unified ecosystem. Today, we stand as the most comprehensive platform that brings together property buyers, sellers, certified architects, and verified contractors under one digital roof.
              </p>
              <p>
                Whether you are looking for an apartment in Karachi, planning to build a villa in Lahore, or sourcing premium interior items in Islamabad, BuildNest is your trusted partner.
              </p>
            </div>
          </motion.div>
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="relative h-[400px] rounded-2xl overflow-hidden shadow-2xl"
          >
            <div className="absolute inset-0 bg-gradient-to-tr from-primary to-secondary opacity-20"></div>
            <img 
              src="https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=800&q=80" 
              alt="Modern Pakistani Architecture" 
              className="w-full h-full object-cover"
            />
          </motion.div>
        </div>
      </section>

      {/* Core Values */}
      <section className="py-20 px-4 bg-muted">
        <div className="container mx-auto max-w-6xl">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold text-foreground">Our Core Values</h2>
            <p className="text-muted-foreground mt-4 max-w-2xl mx-auto">The principles that guide everything we do.</p>
          </div>
          
          <motion.div 
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6"
          >
            {values.map((val, idx) => (
              <motion.div key={idx} variants={fadeInUp}>
                <Card className="h-full glass border-none shadow-sm hover:shadow-md transition-shadow">
                  <CardContent className="p-6 text-center">
                    <div className="w-16 h-16 mx-auto bg-background rounded-full flex items-center justify-center mb-4 shadow-inner">
                      {val.icon}
                    </div>
                    <h3 className="font-bold text-lg mb-2 text-foreground">{val.title}</h3>
                    <p className="text-sm text-muted-foreground">{val.desc}</p>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Stats */}
      <section className="py-16 px-4 bg-primary text-primary-foreground">
        <div className="container mx-auto max-w-6xl">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 divide-x divide-primary-foreground/20">
            {stats.map((stat, idx) => (
              <div key={idx} className="text-center px-4">
                <p className="text-3xl md:text-4xl font-bold text-accent mb-2">{stat.value}</p>
                <p className="text-sm md:text-base font-medium opacity-90">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Team */}
      <section className="py-20 px-4 container mx-auto max-w-6xl">
        <div className="text-center mb-16">
          <h2 className="text-3xl font-bold text-foreground mb-4">Meet the Leadership</h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">The dedicated professionals driving BuildNest forward.</p>
        </div>

        <motion.div 
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8"
        >
          {team.map((member, idx) => (
            <motion.div key={idx} variants={fadeInUp} className="text-center group">
              <div className="relative w-40 h-40 mx-auto mb-6 rounded-full overflow-hidden ring-4 ring-muted group-hover:ring-secondary transition-all duration-300">
                <img src={member.image} alt={member.name} className="w-full h-full object-cover" />
              </div>
              <h3 className="font-bold text-xl text-foreground">{member.name}</h3>
              <p className="text-accent font-medium text-sm mt-1">{member.role}</p>
            </motion.div>
          ))}
        </motion.div>
      </section>
    </div>
  );
}
