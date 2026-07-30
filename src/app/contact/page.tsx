'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { MapPin, Phone, Mail, Building2, Globe, Send, MessageSquare } from 'lucide-react';
import Button from '@/components/ui/Button';
import Input from '@/components/ui/Input';
import { Card, CardContent } from '@/components/ui/Card';

const fadeIn = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0 }
};

export default function ContactPage() {
  const offices = [
    {
      city: "Islamabad (Head Office)",
      address: "14th Floor, ISE Towers, Jinnah Avenue, Blue Area",
      phone: "+92 51 111 222 333",
      email: "info.isb@buildnest.pk"
    },
    {
      city: "Lahore",
      address: "85-C, M.M. Alam Road, Gulberg III",
      phone: "+92 42 111 222 333",
      email: "info.lhr@buildnest.pk"
    },
    {
      city: "Karachi",
      address: "Suite 405, Dolmen Executive Tower, Clifton",
      phone: "+92 21 111 222 333",
      email: "info.khi@buildnest.pk"
    }
  ];

  const faqs = [
    {
      q: "How can I register as a contractor?",
      a: "You can apply through our 'For Professionals' page. We'll verify your PEC registration and previous portfolio before approval."
    },
    {
      q: "Are the property prices updated regularly?",
      a: "Yes, our team ensures that all property listings have accurate and up-to-date pricing."
    },
    {
      q: "Do you provide construction financing?",
      a: "We have partnered with major banks like HBL and Meezan Bank to facilitate construction loans for our clients."
    }
  ];

  return (
    <div className="min-h-screen bg-background pb-20">
      {/* Hero Section */}
      <section className="bg-primary py-20 px-4 text-primary-foreground relative overflow-hidden">
        <div className="absolute inset-0 opacity-10 bg-[url('/grid.svg')] bg-center [mask-image:linear-gradient(180deg,white,rgba(255,255,255,0))]"></div>
        <div className="container mx-auto max-w-5xl relative z-10 text-center">
          <motion.h1 
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-4xl md:text-5xl font-bold mb-6"
          >
            Get in Touch
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-lg md:text-xl text-slate-300 max-w-2xl mx-auto"
          >
            Whether you have a question about properties, construction services, or anything else, our team is ready to answer all your questions.
          </motion.p>
        </div>
      </section>

      <div className="container mx-auto max-w-7xl px-4 -mt-10 relative z-20">
        <div className="grid lg:grid-cols-3 gap-8">
          
          {/* Contact Form */}
          <motion.div 
            initial="hidden"
            animate="visible"
            variants={fadeIn}
            className="lg:col-span-2 bg-card rounded-xl shadow-lg border border-border p-6 md:p-8"
          >
            <h2 className="text-2xl font-bold mb-6 flex items-center gap-2">
              <MessageSquare className="text-accent" />
              Send us a Message
            </h2>
            
            <form className="space-y-6" onSubmit={(e) => e.preventDefault()}>
              <div className="grid md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label htmlFor="name" className="text-sm font-medium">Full Name</label>
                  <Input id="name" placeholder="Ali Khan" />
                </div>
                <div className="space-y-2">
                  <label htmlFor="email" className="text-sm font-medium">Email Address</label>
                  <Input id="email" type="email" placeholder="ali@example.com" />
                </div>
              </div>

              <div className="grid md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label htmlFor="phone" className="text-sm font-medium">Phone Number</label>
                  <Input id="phone" placeholder="+92 3XX XXXXXXX" />
                </div>
                <div className="space-y-2">
                  <label htmlFor="subject" className="text-sm font-medium">Subject</label>
                  <select id="subject" className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50">
                    <option value="general">General Inquiry</option>
                    <option value="property">Property Related</option>
                    <option value="construction">Construction Services</option>
                    <option value="tech">Technical Support</option>
                    <option value="partner">Partnership</option>
                  </select>
                </div>
              </div>

              <div className="space-y-2">
                <label htmlFor="message" className="text-sm font-medium">Message</label>
                <textarea 
                  id="message" 
                  rows={6}
                  className="flex w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
                  placeholder="How can we help you today?"
                ></textarea>
              </div>

              <Button type="submit" size="lg" className="w-full md:w-auto gap-2">
                <Send size={18} />
                Send Message
              </Button>
            </form>
          </motion.div>

          {/* Office Information */}
          <motion.div 
            initial="hidden"
            animate="visible"
            variants={fadeIn}
            transition={{ delay: 0.2 }}
            className="space-y-6"
          >
            {offices.map((office, idx) => (
              <Card key={idx} className="glass border-border hover:border-primary/50 transition-colors">
                <CardContent className="p-6">
                  <h3 className="font-bold text-lg mb-4 flex items-center gap-2">
                    <Building2 className="text-secondary" size={20} />
                    {office.city}
                  </h3>
                  <div className="space-y-3 text-sm text-muted-foreground">
                    <p className="flex items-start gap-3">
                      <MapPin size={18} className="shrink-0 mt-0.5 text-slate-400" />
                      <span>{office.address}</span>
                    </p>
                    <p className="flex items-center gap-3">
                      <Phone size={18} className="shrink-0 text-slate-400" />
                      <span>{office.phone}</span>
                    </p>
                    <p className="flex items-center gap-3">
                      <Mail size={18} className="shrink-0 text-slate-400" />
                      <span>{office.email}</span>
                    </p>
                  </div>
                </CardContent>
              </Card>
            ))}

            <div className="bg-muted rounded-xl p-6 flex items-center justify-center gap-4">
               <a href="#" className="p-2 bg-background rounded-full hover:text-secondary transition-colors"><Globe size={24} /></a>
               <a href="#" className="p-2 bg-background rounded-full hover:text-blue-600 transition-colors">
                 <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                    <path fillRule="evenodd" d="M22 12c0-5.523-4.477-10-10-10S2 6.477 2 12c0 4.991 3.657 9.128 8.438 9.878v-6.987h-2.54V12h2.54V9.797c0-2.506 1.492-3.89 3.777-3.89 1.094 0 2.238.195 2.238.195v2.46h-1.26c-1.243 0-1.63.771-1.63 1.562V12h2.773l-.443 2.89h-2.33v6.988C18.343 21.128 22 16.991 22 12z" clipRule="evenodd" />
                 </svg>
               </a>
               <a href="#" className="p-2 bg-background rounded-full hover:text-pink-600 transition-colors">
                 <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                    <path fillRule="evenodd" d="M12.315 2c2.43 0 2.784.013 3.808.06 1.064.049 1.791.218 2.427.465a4.902 4.902 0 011.772 1.153 4.902 4.902 0 011.153 1.772c.247.636.416 1.363.465 2.427.048 1.067.06 1.407.06 4.123v.08c0 2.643-.012 2.987-.06 4.043-.049 1.064-.218 1.791-.465 2.427a4.902 4.902 0 01-1.153 1.772 4.902 4.902 0 01-1.772 1.153c-.636.247-1.363.416-2.427.465-1.067.048-1.407.06-4.123.06h-.08c-2.643 0-2.987-.012-4.043-.06-1.064-.049-1.791-.218-2.427-.465a4.902 4.902 0 01-1.772-1.153 4.902 4.902 0 01-1.153-1.772c-.247-.636-.416-1.363-.465-2.427-.047-1.024-.06-1.379-.06-3.808v-.63c0-2.43.013-2.784.06-3.808.049-1.064.218-1.791.465-2.427a4.902 4.902 0 011.153-1.772A4.902 4.902 0 015.45 2.525c.636-.247 1.363-.416 2.427-.465C8.901 2.013 9.256 2 11.685 2h.63zm-.081 1.802h-.468c-2.456 0-2.784.011-3.807.058-.975.045-1.504.207-1.857.344-.467.182-.8.398-1.15.748-.35.35-.566.683-.748 1.15-.137.353-.3.882-.344 1.857-.047 1.023-.058 1.351-.058 3.807v.468c0 2.456.011 2.784.058 3.807.045.975.207 1.504.344 1.857.182.466.399.8.748 1.15.35.35.683.566 1.15.748.353.137.882.3 1.857.344 1.054.048 1.37.058 4.041.058h.08c2.597 0 2.917-.01 3.96-.058.976-.045 1.505-.207 1.858-.344.466-.182.8-.398 1.15-.748.35-.35.566-.683.748-1.15.137-.353.3-.882.344-1.857.048-1.055.058-1.37.058-4.041v-.08c0-2.597-.01-2.917-.058-3.96-.045-.976-.207-1.505-.344-1.858a3.097 3.097 0 00-.748-1.15 3.098 3.098 0 00-1.15-.748c-.353-.137-.882-.3-1.857-.344-1.023-.047-1.351-.058-3.807-.058zM12 6.865a5.135 5.135 0 110 10.27 5.135 5.135 0 010-10.27zm0 1.802a3.333 3.333 0 100 6.666 3.333 3.333 0 000-6.666zm5.338-3.205a1.2 1.2 0 110 2.4 1.2 1.2 0 010-2.4z" clipRule="evenodd" />
                 </svg>
               </a>
            </div>
          </motion.div>
        </div>

        {/* Map Placeholder */}
        <motion.div 
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={fadeIn}
          className="mt-16 bg-muted rounded-xl h-[400px] w-full flex items-center justify-center border border-border relative overflow-hidden"
        >
          <div className="absolute inset-0 bg-[url('https://maps.googleapis.com/maps/api/staticmap?center=Islamabad,Pakistan&zoom=12&size=1200x400&sensor=false')] bg-cover bg-center opacity-30 grayscale"></div>
          <div className="relative z-10 flex flex-col items-center p-6 bg-background/80 backdrop-blur-sm rounded-xl">
            <MapPin size={40} className="text-secondary mb-3" />
            <p className="font-semibold text-lg text-foreground">Interactive Map Integration</p>
            <p className="text-sm text-muted-foreground">Google Maps / Mapbox placeholder</p>
          </div>
        </motion.div>

        {/* FAQs */}
        <motion.div 
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={fadeIn}
          className="mt-20 max-w-3xl mx-auto"
        >
          <h2 className="text-3xl font-bold text-center mb-10 text-foreground">Frequently Asked Questions</h2>
          <div className="space-y-4">
            {faqs.map((faq, idx) => (
              <div key={idx} className="bg-card border border-border p-5 rounded-xl hover:shadow-md transition-shadow">
                <h4 className="font-semibold text-lg mb-2 text-foreground">{faq.q}</h4>
                <p className="text-muted-foreground">{faq.a}</p>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </div>
  );
}
