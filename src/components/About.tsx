import { motion } from 'framer-motion';
import { useEffect, useRef, useState } from 'react';
import { Database, Code, Cloud, Zap } from 'lucide-react';

const stats = [
  { label: 'Projects', value: 10, suffix: '+' },
  { label: 'Years Experience', value: 4, suffix: '+' },
  { label: 'Data Accuracy', value: 100, suffix: '%' },
];

const skills = [
  { icon: Cloud, name: 'Cloud Platforms', color: 'text-blue-500' },
  { icon: Database, name: 'Data Warehousing', color: 'text-green-500' },
  { icon: Code, name: 'ETL & Pipelines', color: 'text-purple-500' },
  { icon: Zap, name: 'Real-time Analytics', color: 'text-yellow-500' },
];

const Counter = ({ end, suffix = '' }: { end: number; suffix?: string }) => {
  const [count, setCount] = useState(0);
  const [isVisible, setIsVisible] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        }
      },
      { threshold: 0.1 }
    );

    if (ref.current) {
      observer.observe(ref.current);
    }

    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!isVisible) return;

    const duration = 2000;
    const steps = 60;
    const increment = end / steps;
    let current = 0;

    const timer = setInterval(() => {
      current += increment;
      if (current >= end) {
        setCount(end);
        clearInterval(timer);
      } else {
        setCount(Math.floor(current));
      }
    }, duration / steps);

    return () => clearInterval(timer);
  }, [isVisible, end]);

  return (
    <div ref={ref} className="text-4xl md:text-5xl font-bold gradient-text">
      {count}{suffix}
    </div>
  );
};

const About = () => {
  return (
    <section id="about" className="py-20 relative">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-5xl font-bold mb-4">About Me</h2>
          <div className="w-20 h-1 bg-accent mx-auto rounded-full" />
        </motion.div>

        <div className="grid md:grid-cols-2 gap-12 mb-16">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="space-y-4"
          >
            <p className="text-lg text-muted-foreground leading-relaxed">
              Results-oriented Data Engineer with 4+ years of hands-on experience designing, developing, and optimizing scalable cloud-native data pipelines, ETL frameworks, and data warehouses across Azure, Snowflake, and Big Data ecosystems.
            </p>
            <p className="text-lg text-muted-foreground leading-relaxed">
              Skilled in building end-to-end workflows using ADF, Databricks, PySpark, and Delta Lake enabling 1M+ daily transactions with proven ability to enhance data accuracy, reduce processing time, and drive business insights through modern data architecture.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="grid grid-cols-2 gap-4"
          >
            {skills.map((skill, index) => (
              <motion.div
                key={skill.name}
                className="glass-card p-6 rounded-xl hover:scale-105 transition-transform cursor-pointer group"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                viewport={{ once: true }}
                whileHover={{ y: -5 }}
              >
                <skill.icon className={`w-8 h-8 mb-3 ${skill.color} group-hover:animate-float`} />
                <p className="text-sm font-medium">{skill.name}</p>
              </motion.div>
            ))}
          </motion.div>
        </div>

        {/* Stats */}
        <motion.div
          className="grid grid-cols-1 md:grid-cols-3 gap-8"
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
        >
          {stats.map((stat, index) => (
            <motion.div
              key={stat.label}
              className="glass-card p-8 rounded-xl text-center"
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ delay: index * 0.2 }}
              viewport={{ once: true }}
            >
              <Counter end={stat.value} suffix={stat.suffix} />
              <p className="text-muted-foreground mt-2">{stat.label}</p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default About;
