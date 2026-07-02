import React, { useEffect, useState, useRef } from 'react';
import { motion, useInView } from 'framer-motion';

const AchievementCounter = ({ value, label, delay = 0 }) => {
  const [count, setCount] = useState(0);
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-50px" });

  useEffect(() => {
    if (isInView) {
      let start = 0;
      const end = parseInt(value);
      if (start === end) return;

      const totalDuration = 2000;
      const incrementTime = (totalDuration / end);
      
      const timer = setInterval(() => {
        start += 1;
        setCount(start);
        if (start === end) clearInterval(timer);
      }, incrementTime);

      return () => clearInterval(timer);
    }
  }, [value, isInView]);

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay }}
      className="flex flex-col items-center justify-center p-6 text-center"
    >
      <div className="text-4xl md:text-5xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-primary to-accent mb-2">
        {count}+
      </div>
      <div className="text-gray-400 font-medium tracking-wide uppercase text-sm">
        {label}
      </div>
    </motion.div>
  );
};

const Achievements = () => {
  const stats = [
    { value: 10, label: 'Projects Completed' },
    { value: 15, label: 'Technologies Learned' },
    { value: 5, label: 'Certifications Earned' },
    { value: 200, label: 'Coding Problems Solved' },
  ];

  return (
    <section className="py-12 border-y border-white/10 bg-background relative overflow-hidden">
      {/* Background elements */}
      <div className="absolute top-1/2 left-1/4 w-64 h-64 bg-primary/5 rounded-full blur-3xl transform -translate-y-1/2"></div>
      <div className="absolute top-1/2 right-1/4 w-64 h-64 bg-accent/5 rounded-full blur-3xl transform -translate-y-1/2"></div>
      
      <div className="container mx-auto px-6 md:px-12 relative z-10">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 divide-x divide-white/10">
          {stats.map((stat, index) => (
            <AchievementCounter key={index} value={stat.value} label={stat.label} delay={index * 0.1} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default Achievements;
