import React from 'react';
import SectionHeading from '../ui/SectionHeading';
import GlassCard from '../ui/GlassCard';
import Button from '../ui/Button';
import { FaDownload, FaEye } from 'react-icons/fa';

const Resume = () => {
  return (
    <section id="resume" className="py-20 relative">
      <div className="container mx-auto px-6 md:px-12">
        <SectionHeading 
          title="Resume" 
          subtitle="A comprehensive overview of my professional qualifications and experience." 
        />

        <div className="mt-16 max-w-3xl mx-auto">
          <GlassCard className="text-center p-12">
            <h3 className="text-2xl font-bold text-white mb-4">Professional Summary</h3>
            <p className="text-gray-400 mb-8 leading-relaxed">
              Dedicated and results-driven Artificial Intelligence and Data Science Engineering student with a strong foundation in Full Stack Web Development. Passionate about leveraging cutting-edge technologies to build scalable web applications and solve complex problems. Proven ability to quickly learn new skills and apply them in practical scenarios, demonstrated through various successful academic and personal projects.
            </p>

            <div className="flex flex-col sm:flex-row justify-center items-center gap-4">
              <a href="#" download>
                <Button variant="primary" className="w-full sm:w-auto">
                  <FaDownload /> Download Resume
                </Button>
              </a>
              <a href="#" target="_blank" rel="noopener noreferrer">
                <Button variant="outline" className="w-full sm:w-auto">
                  <FaEye /> View Resume
                </Button>
              </a>
            </div>
          </GlassCard>
        </div>
      </div>
    </section>
  );
};

export default Resume;
