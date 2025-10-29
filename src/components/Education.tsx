import { motion } from 'framer-motion';
import { GraduationCap, MapPin } from 'lucide-react';

const education = [
  {
    degree: 'M.S. Information Science',
    school: 'Trine University',
    location: 'Angola, IN',
    period: '2024 – 2026',
    description: 'Focus on Data Engineering, Cloud Computing, and Advanced Analytics',
  },
  {
    degree: 'B.Tech, Electrical & Electronics Engineering',
    school: 'JNTU Hyderabad',
    location: 'Hyderabad, India',
    period: '2017 – 2021',
    description: 'Foundation in Engineering Principles and Data Analysis',
  },
];

const Education = () => {
  return (
    <section id="education" className="py-20 bg-muted/30">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-5xl font-bold mb-4">Education</h2>
          <div className="w-20 h-1 bg-accent mx-auto rounded-full" />
        </motion.div>

        <div className="max-w-4xl mx-auto space-y-8">
          {education.map((edu, index) => (
            <motion.div
              key={index}
              className="glass-card p-6 md:p-8 rounded-xl"
              initial={{ opacity: 0, x: index % 2 === 0 ? -50 : 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: index * 0.2 }}
              viewport={{ once: true }}
            >
              <div className="flex flex-col md:flex-row gap-4">
                <div className="flex-shrink-0">
                  <div className="w-16 h-16 rounded-full bg-accent/10 flex items-center justify-center">
                    <GraduationCap className="w-8 h-8 text-accent" />
                  </div>
                </div>
                
                <div className="flex-1">
                  <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-2">
                    <h3 className="text-xl md:text-2xl font-bold">{edu.degree}</h3>
                    <span className="text-sm text-muted-foreground">{edu.period}</span>
                  </div>
                  
                  <p className="text-accent font-medium mb-1">{edu.school}</p>
                  
                  <p className="text-sm text-muted-foreground flex items-center gap-1 mb-3">
                    <MapPin className="w-4 h-4" />
                    {edu.location}
                  </p>
                  
                  <p className="text-muted-foreground">{edu.description}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Education;
