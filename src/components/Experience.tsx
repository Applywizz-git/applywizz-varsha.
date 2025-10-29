import { motion } from 'framer-motion';
import { Briefcase } from 'lucide-react';

const experiences = [
  {
    company: 'Sarnova',
    role: 'Sr. Data Engineer',
    period: 'Oct 2024 – Jul 2025',
    achievements: [
      'Built Snowflake DW on Azure → 40% faster query performance',
      'Automated ETL with ADF + Databricks → 35% more reliable pipelines',
      'Real-time Kafka + Spark streaming → handled 2M+ daily transactions',
      'CI/CD pipelines in Azure DevOps → cut release errors by 50%',
    ],
  },
  {
    company: 'Wells Fargo',
    role: 'Azure Data Engineer',
    period: 'Dec 2022 – Sep 2024',
    achievements: [
      'Designed end-to-end ETL pipelines (ADF, Databricks, Snowflake) → 40% less reconciliation',
      'Built real-time Event Hub pipelines → 35% faster dashboard refresh',
      'Implemented Purview lineage → improved compliance by 25%',
    ],
  },
  {
    company: 'GGK Technologies',
    role: 'Sr. Hadoop Developer',
    period: 'Aug 2019 – Jul 2021',
    achievements: [
      'Spark + Hive pipelines → 30% faster ETL',
      'Kafka + Flume real-time ingestion → 35% reduced latency',
      'Airflow + Oozie orchestration → 25% better job efficiency',
    ],
  },
];

const Experience = () => {
  return (
    <section id="experience" className="py-20 bg-muted/30">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-5xl font-bold mb-4">Experience</h2>
          <div className="w-20 h-1 bg-accent mx-auto rounded-full" />
        </motion.div>

        <div className="max-w-4xl mx-auto">
          {experiences.map((exp, index) => (
            <motion.div
              key={index}
              className="relative pl-8 pb-12 last:pb-0"
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: index * 0.2 }}
              viewport={{ once: true }}
            >
              {/* Timeline line */}
              {index !== experiences.length - 1 && (
                <div className="absolute left-[11px] top-8 bottom-0 w-0.5 bg-accent/30" />
              )}

              {/* Timeline dot */}
              <div className="absolute left-0 top-1 w-6 h-6 rounded-full bg-accent flex items-center justify-center">
                <Briefcase className="w-3 h-3 text-white" />
              </div>

              <div className="glass-card p-6 rounded-xl hover:scale-[1.02] transition-transform">
                <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-4">
                  <div>
                    <h3 className="text-xl md:text-2xl font-bold">{exp.role}</h3>
                    <p className="text-accent font-medium">{exp.company}</p>
                  </div>
                  <span className="text-sm text-muted-foreground mt-2 md:mt-0">{exp.period}</span>
                </div>

                <ul className="space-y-2">
                  {exp.achievements.map((achievement, i) => (
                    <motion.li
                      key={i}
                      className="flex items-start gap-2 text-muted-foreground"
                      initial={{ opacity: 0, x: -20 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      transition={{ delay: 0.1 * i }}
                      viewport={{ once: true }}
                    >
                      <span className="text-accent mt-1.5">▸</span>
                      <span>{achievement}</span>
                    </motion.li>
                  ))}
                </ul>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Experience;
