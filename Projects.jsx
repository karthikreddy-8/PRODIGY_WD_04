import React from 'react';
import SectionHeading from '../ui/SectionHeading';
import GlassCard from '../ui/GlassCard';
import Button from '../ui/Button';
import { FaGithub, FaExternalLinkAlt } from 'react-icons/fa';
import { motion } from 'framer-motion';

const projectsData = [
  {
    title: 'AI Chatbot',
    description: 'An intelligent chatbot providing automated customer support and answering queries using Natural Language Processing.',
    features: ['User Authentication', 'AI Chat Interface', 'Responsive Design', 'API Integration'],
    techStack: ['React.js', 'Python', 'Flask', 'OpenAI API'],
    image: 'https://images.unsplash.com/photo-1531746790731-6c087fecd65a?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
    githubLink: '#',
    liveLink: '#'
  },
  {
    title: 'Crop Aura - Smart Agricultural Decision System',
    description: 'A comprehensive agricultural platform helping farmers make data-driven decisions based on weather and soil analysis.',
    features: ['Crop Recommendation', 'Weather Prediction', 'Market Price Analysis', 'Farmer Dashboard'],
    techStack: ['Python', 'Machine Learning', 'React.js', 'Node.js'],
    image: 'https://images.unsplash.com/photo-1625246333195-78d9c38ad449?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
    githubLink: '#',
    liveLink: '#'
  },
  {
    title: 'Tic Tac Toe Multiplayer Game',
    description: 'A classic interactive multiplayer game with real-time updates and an intuitive user interface.',
    features: ['Two Player Gameplay', 'Responsive UI', 'Winner Detection', 'Restart Game'],
    techStack: ['HTML5', 'CSS3', 'JavaScript'],
    image: 'https://images.unsplash.com/photo-1611996575749-79a3a250f563?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
    githubLink: '#',
    liveLink: '#'
  }
];

const Projects = () => {
  return (
    <section id="projects" className="py-20 relative">
      <div className="container mx-auto px-6 md:px-12">
        <SectionHeading 
          title="Projects" 
          subtitle="A selection of my recent work demonstrating my skills in AI and Full Stack Development." 
        />

        <div className="mt-16 grid grid-cols-1 lg:grid-cols-3 gap-8">
          {projectsData.map((project, index) => (
            <GlassCard 
              key={index} 
              delay={index * 0.2}
              className="group overflow-hidden p-0 flex flex-col"
              hoverEffect={false}
            >
              {/* Project Image */}
              <div className="relative h-48 overflow-hidden">
                <img 
                  src={project.image} 
                  alt={project.title} 
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-background via-transparent to-transparent opacity-80" />
              </div>

              {/* Project Details */}
              <div className="p-6 flex-grow flex flex-col">
                <h3 className="text-xl font-bold text-white mb-3 group-hover:text-primary transition-colors">
                  {project.title}
                </h3>
                <p className="text-gray-400 text-sm mb-4 line-clamp-3">
                  {project.description}
                </p>

                {/* Features */}
                <div className="mb-4">
                  <h4 className="text-xs font-semibold uppercase tracking-wider text-gray-500 mb-2">Key Features</h4>
                  <ul className="text-sm text-gray-300 space-y-1">
                    {project.features.map((feature, i) => (
                      <li key={i} className="flex items-center gap-2">
                        <span className="w-1.5 h-1.5 rounded-full bg-accent"></span>
                        {feature}
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Tech Stack */}
                <div className="flex flex-wrap gap-2 mb-6 mt-auto">
                  {project.techStack.map((tech, i) => (
                    <span key={i} className="text-xs font-medium px-2.5 py-1 rounded-md bg-primary/20 text-primary border border-primary/20">
                      {tech}
                    </span>
                  ))}
                </div>

                {/* Actions */}
                <div className="flex gap-4 mt-auto">
                  <a href={project.githubLink} target="_blank" rel="noopener noreferrer" className="flex-1">
                    <Button variant="outline" className="w-full py-2 text-sm">
                      <FaGithub /> GitHub
                    </Button>
                  </a>
                  <a href={project.liveLink} target="_blank" rel="noopener noreferrer" className="flex-1">
                    <Button variant="primary" className="w-full py-2 text-sm">
                      <FaExternalLinkAlt /> Live Demo
                    </Button>
                  </a>
                </div>
              </div>
            </GlassCard>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;
