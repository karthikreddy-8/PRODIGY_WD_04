import React, { useEffect, useRef } from 'react';
import { Typewriter } from 'react-simple-typewriter';
import { motion } from 'framer-motion';
import { FaReact, FaPython, FaNodeJs, FaHtml5, FaDatabase, FaBrain } from 'react-icons/fa';
import Button from '../ui/Button';

// Lightweight canvas-based particle effect
const ParticleCanvas = () => {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    let animationId;

    const resize = () => {
      canvas.width = canvas.offsetWidth;
      canvas.height = canvas.offsetHeight;
    };
    resize();
    window.addEventListener('resize', resize);

    const particleCount = 80;
    const particles = Array.from({ length: particleCount }, () => ({
      x: Math.random() * canvas.width,
      y: Math.random() * canvas.height,
      vx: (Math.random() - 0.5) * 0.5,
      vy: (Math.random() - 0.5) * 0.5,
      radius: Math.random() * 2 + 1,
      opacity: Math.random() * 0.4 + 0.1,
    }));

    const draw = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      // Draw connections
      for (let i = 0; i < particles.length; i++) {
        for (let j = i + 1; j < particles.length; j++) {
          const dx = particles[i].x - particles[j].x;
          const dy = particles[i].y - particles[j].y;
          const dist = Math.sqrt(dx * dx + dy * dy);
          if (dist < 120) {
            ctx.beginPath();
            ctx.strokeStyle = `rgba(37, 99, 235, ${0.15 * (1 - dist / 120)})`;
            ctx.lineWidth = 0.5;
            ctx.moveTo(particles[i].x, particles[i].y);
            ctx.lineTo(particles[j].x, particles[j].y);
            ctx.stroke();
          }
        }
      }

      // Draw particles
      particles.forEach((p) => {
        p.x += p.vx;
        p.y += p.vy;
        if (p.x < 0 || p.x > canvas.width) p.vx *= -1;
        if (p.y < 0 || p.y > canvas.height) p.vy *= -1;

        ctx.beginPath();
        ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(6, 182, 212, ${p.opacity})`;
        ctx.fill();
      });

      animationId = requestAnimationFrame(draw);
    };

    draw();
    return () => {
      cancelAnimationFrame(animationId);
      window.removeEventListener('resize', resize);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="absolute inset-0 w-full h-full"
      style={{ zIndex: 0 }}
    />
  );
};

const floatingIcons = [
  { icon: FaReact,    color: '#61DAFB', top: '15%', left: '8%',  delay: 0 },
  { icon: FaPython,   color: '#3776AB', top: '20%', right: '8%', delay: 0.5 },
  { icon: FaNodeJs,   color: '#68A063', top: '70%', left: '6%',  delay: 1 },
  { icon: FaHtml5,    color: '#E34F26', top: '75%', right: '6%', delay: 1.5 },
  { icon: FaDatabase, color: '#7C3AED', top: '45%', left: '3%',  delay: 0.8 },
  { icon: FaBrain,    color: '#06B6D4', top: '40%', right: '3%', delay: 1.2 },
];

const Hero = () => {
  return (
    <section id="home" className="relative min-h-screen flex items-center justify-center overflow-hidden pt-20"
      style={{ background: 'linear-gradient(135deg, #0F172A 0%, #1e1b4b 50%, #0F172A 100%)' }}
    >
      {/* Canvas particle background */}
      <ParticleCanvas />

      {/* Radial glow */}
      <div className="absolute inset-0 pointer-events-none" style={{ zIndex: 1 }}>
        <div style={{
          position: 'absolute', top: '30%', left: '50%', transform: 'translate(-50%,-50%)',
          width: '600px', height: '600px',
          background: 'radial-gradient(circle, rgba(37,99,235,0.12) 0%, transparent 70%)',
          borderRadius: '50%',
        }} />
      </div>

      {/* Floating tech icons */}
      {floatingIcons.map(({ icon: Icon, color, top, left, right, delay }, i) => (
        <motion.div
          key={i}
          animate={{ y: [0, -15, 0] }}
          transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut', delay }}
          className="absolute hidden lg:flex items-center justify-center"
          style={{ top, left, right, zIndex: 2, opacity: 0.25 }}
        >
          <Icon size={40} color={color} />
        </motion.div>
      ))}

      {/* Main content */}
      <div className="container mx-auto px-6 md:px-12 relative flex flex-col md:flex-row items-center gap-12"
        style={{ zIndex: 3 }}
      >
        {/* Text side */}
        <div className="w-full md:w-1/2 flex flex-col items-center md:items-start text-center md:text-left">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            style={{ color: '#94a3b8', fontSize: '1.25rem', marginBottom: '0.5rem', fontWeight: 500 }}
          >
            Hello, I'm
          </motion.h2>

          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            style={{
              fontSize: 'clamp(2.5rem, 6vw, 4rem)',
              fontWeight: 700,
              background: 'linear-gradient(90deg, #2563EB, #06B6D4, #7C3AED)',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
              backgroundClip: 'text',
              marginBottom: '1rem',
              lineHeight: 1.1,
            }}
          >
            Karthik Reddy
          </motion.h1>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.4 }}
            style={{ fontSize: '1.25rem', fontWeight: 600, color: '#06B6D4', marginBottom: '1.5rem', minHeight: '2rem' }}
          >
            <Typewriter
              words={['Web Developer', 'React Developer', 'Python Programmer', 'AI & Data Science Student']}
              loop={0}
              cursor
              cursorStyle="_"
              typeSpeed={70}
              deleteSpeed={50}
              delaySpeed={1500}
            />
          </motion.div>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.6 }}
            style={{ color: '#94a3b8', marginBottom: '2rem', maxWidth: '480px', lineHeight: 1.7, fontSize: '1rem' }}
          >
            I am passionate about developing modern web applications, solving real-world problems using Artificial Intelligence, and creating responsive user-friendly websites.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.8 }}
            style={{ display: 'flex', flexWrap: 'wrap', gap: '1rem', justifyContent: 'center' }}
            className="md:justify-start"
          >
            <a href="#projects"><Button variant="primary">View Projects</Button></a>
            <a href="#resume"><Button variant="outline">Download Resume</Button></a>
            <a href="#contact"><Button variant="glass">Contact Me</Button></a>
          </motion.div>
        </div>

        {/* Avatar side */}
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.5 }}
          className="w-full md:w-1/2 flex justify-center"
        >
          <div style={{ position: 'relative', width: '300px', height: '300px' }}>
            {/* Outer glow ring */}
            <div style={{
              position: 'absolute', inset: 0,
              background: 'linear-gradient(135deg, #2563EB, #7C3AED)',
              borderRadius: '50%',
              filter: 'blur(30px)',
              opacity: 0.4,
            }} />
            {/* Avatar circle */}
            <div style={{
              position: 'absolute', inset: '8px',
              background: '#1e1b4b',
              borderRadius: '50%',
              border: '2px solid rgba(255,255,255,0.1)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              overflow: 'hidden',
            }}>
              <span style={{
                fontSize: '5rem', fontWeight: 700,
                background: 'linear-gradient(135deg, #2563EB, #06B6D4)',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
                backgroundClip: 'text',
              }}>KR</span>
            </div>
            {/* Orbit ring */}
            <motion.div
              animate={{ rotate: 360 }}
              transition={{ duration: 20, repeat: Infinity, ease: 'linear' }}
              style={{
                position: 'absolute', inset: '-4px',
                borderRadius: '50%',
                border: '2px dashed rgba(6, 182, 212, 0.3)',
              }}
            />
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Hero;
