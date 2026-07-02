import React from 'react';
import SectionHeading from '../ui/SectionHeading';
import GlassCard from '../ui/GlassCard';
import Button from '../ui/Button';
import { FaEnvelope, FaPhoneAlt, FaMapMarkerAlt, FaGithub, FaLinkedin } from 'react-icons/fa';

const Contact = () => {
  return (
    <section id="contact" className="py-20 relative bg-background/50">
      <div className="container mx-auto px-6 md:px-12">
        <SectionHeading 
          title="Get In Touch" 
          subtitle="Feel free to reach out for collaborations or just a friendly hello." 
        />

        <div className="mt-16 flex flex-col lg:flex-row gap-12">
          {/* Contact Info */}
          <div className="w-full lg:w-1/3 space-y-6">
            <GlassCard className="flex items-center gap-4 hoverEffect={false}">
              <div className="w-12 h-12 rounded-full bg-primary/20 flex items-center justify-center text-primary">
                <FaEnvelope size={20} />
              </div>
              <div>
                <h4 className="text-gray-400 text-sm font-medium">Email</h4>
                <a href="mailto:karthikreddy86888@gmail.com" className="text-white font-medium hover:text-primary transition-colors">
                  karthikreddy86888@gmail.com
                </a>
              </div>
            </GlassCard>

            <GlassCard className="flex items-center gap-4 hoverEffect={false}">
              <div className="w-12 h-12 rounded-full bg-primary/20 flex items-center justify-center text-primary">
                <FaPhoneAlt size={20} />
              </div>
              <div>
                <h4 className="text-gray-400 text-sm font-medium">Phone</h4>
                <a href="tel:+918341738713" className="text-white font-medium hover:text-primary transition-colors">
                  +91 8341738713
                </a>
              </div>
            </GlassCard>

            <GlassCard className="flex items-center gap-4 hoverEffect={false}">
              <div className="w-12 h-12 rounded-full bg-primary/20 flex items-center justify-center text-primary">
                <FaMapMarkerAlt size={20} />
              </div>
              <div>
                <h4 className="text-gray-400 text-sm font-medium">Location</h4>
                <span className="text-white font-medium">
                  Hyderabad, India
                </span>
              </div>
            </GlassCard>

            <div className="flex gap-4 pt-4">
              <a href="#" className="w-12 h-12 rounded-full glass flex items-center justify-center text-gray-300 hover:text-white hover:bg-primary/50 transition-all duration-300">
                <FaGithub size={20} />
              </a>
              <a href="#" className="w-12 h-12 rounded-full glass flex items-center justify-center text-gray-300 hover:text-white hover:bg-primary/50 transition-all duration-300">
                <FaLinkedin size={20} />
              </a>
            </div>
          </div>

          {/* Contact Form & Map */}
          <div className="w-full lg:w-2/3 flex flex-col gap-8">
            <GlassCard className="p-8">
              <form className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label htmlFor="name" className="text-sm font-medium text-gray-400">Your Name</label>
                    <input 
                      type="text" 
                      id="name" 
                      className="w-full bg-black/20 border border-white/10 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-primary transition-colors"
                      placeholder="John Doe"
                    />
                  </div>
                  <div className="space-y-2">
                    <label htmlFor="email" className="text-sm font-medium text-gray-400">Your Email</label>
                    <input 
                      type="email" 
                      id="email" 
                      className="w-full bg-black/20 border border-white/10 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-primary transition-colors"
                      placeholder="john@example.com"
                    />
                  </div>
                </div>
                
                <div className="space-y-2">
                  <label htmlFor="subject" className="text-sm font-medium text-gray-400">Subject</label>
                  <input 
                    type="text" 
                    id="subject" 
                    className="w-full bg-black/20 border border-white/10 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-primary transition-colors"
                    placeholder="Project Inquiry"
                  />
                </div>

                <div className="space-y-2">
                  <label htmlFor="message" className="text-sm font-medium text-gray-400">Message</label>
                  <textarea 
                    id="message" 
                    rows="4" 
                    className="w-full bg-black/20 border border-white/10 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-primary transition-colors resize-none"
                    placeholder="Hello, I'd like to talk about..."
                  ></textarea>
                </div>

                <Button variant="primary" className="w-full">
                  Send Message
                </Button>
              </form>
            </GlassCard>

            {/* Google Map Placeholder */}
            <GlassCard className="p-0 h-64 overflow-hidden relative group">
              <div className="absolute inset-0 bg-black/50 z-10 flex items-center justify-center group-hover:bg-black/30 transition-colors duration-300">
                <span className="text-white font-medium flex items-center gap-2">
                  <FaMapMarkerAlt /> View on Google Maps
                </span>
              </div>
              <img 
                src="https://images.unsplash.com/photo-1524661135-423995f22d0b?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80" 
                alt="Map Placeholder" 
                className="w-full h-full object-cover filter grayscale"
              />
            </GlassCard>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
