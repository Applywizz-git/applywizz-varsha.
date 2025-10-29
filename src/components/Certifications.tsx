import { motion } from 'framer-motion';
import { Award } from 'lucide-react';

const certifications = [
  {
    title: 'Microsoft Azure Data Engineer Associate',
    issuer: 'Coursera',
    icon: '🏆',
  },
  {
    title: 'Google Cloud Professional Data Engineer',
    issuer: 'Coursera',
    icon: '🎓',
  },
  {
    title: 'IBM Data Engineering Professional Certificate',
    issuer: 'Coursera',
    icon: '📜',
  },
  {
    title: 'Data Engineering with Python and SQL',
    issuer: 'DataCamp',
    icon: '⚡',
  },
  {
    title: 'Big Data Analysis with Spark',
    issuer: 'LinkedIn Learning',
    icon: '💡',
  },
  {
    title: 'Streaming Data with Apache Kafka',
    issuer: 'LinkedIn Learning',
    icon: '🚀',
  },
];

const Certifications = () => {
  return (
    <section id="certifications" className="py-20">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-5xl font-bold mb-4">Certifications</h2>
          <div className="w-20 h-1 bg-accent mx-auto rounded-full" />
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl mx-auto">
          {certifications.map((cert, index) => (
            <motion.div
              key={index}
              className="glass-card p-6 rounded-xl hover:scale-105 transition-transform cursor-pointer group"
              initial={{ opacity: 0, rotateY: 90 }}
              whileInView={{ opacity: 1, rotateY: 0 }}
              transition={{ delay: index * 0.1, duration: 0.6 }}
              viewport={{ once: true }}
              whileHover={{ y: -5 }}
            >
              <div className="flex items-start gap-4">
                <div className="text-4xl">{cert.icon}</div>
                <div className="flex-1">
                  <h3 className="font-bold mb-2 group-hover:text-accent transition-colors">
                    {cert.title}
                  </h3>
                  <p className="text-sm text-muted-foreground flex items-center gap-1">
                    <Award className="w-4 h-4" />
                    {cert.issuer}
                  </p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Certifications;
