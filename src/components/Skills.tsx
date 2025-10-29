import { motion } from 'framer-motion';

const skillCategories = [
  {
    category: 'Cloud & Data Platforms',
    skills: ['Azure', 'AWS', 'GCP', 'Databricks', 'Snowflake'],
  },
  {
    category: 'Data Warehousing',
    skills: ['Snowflake', 'Azure Synapse', 'Delta Lake', 'Data Vault'],
  },
  {
    category: 'Big Data & Streaming',
    skills: ['Apache Spark', 'PySpark', 'Kafka', 'Event Hubs', 'Flink'],
  },
  {
    category: 'ETL & Orchestration',
    skills: ['Azure Data Factory', 'Airflow', 'Oozie', 'SSIS'],
  },
  {
    category: 'Programming',
    skills: ['Python', 'SQL', 'Scala', 'Shell Scripting'],
  },
  {
    category: 'DevOps & Tools',
    skills: ['Azure DevOps', 'Terraform', 'Docker', 'Kubernetes', 'Git'],
  },
  {
    category: 'Analytics & BI',
    skills: ['Power BI', 'DAX', 'Tableau', 'Looker', 'Excel'],
  },
   {
    category: 'Data Management & Optimization',
    skills: ['Data Modeling', 'Performance Tuning ', 'SCD', 'Indexing', 'Query Optimization'],
  },
   {
    category: 'Monitoring & Logging',
    skills: ['Azure Monitor', 'Log Analytics', 'Prometheus', 'Grafana', 'CloudWatch'],
  },
];


const Skills = () => {
  return (
    <section id="skills" className="py-20 bg-muted/30">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-5xl font-bold mb-4">Skills & Technologies</h2>
          <div className="w-20 h-1 bg-accent mx-auto rounded-full" />
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {skillCategories.map((category, categoryIndex) => (
            <motion.div
              key={category.category}
              className="glass-card p-6 rounded-xl"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: categoryIndex * 0.1 }}
              viewport={{ once: true }}
            >
              <h3 className="text-lg font-bold mb-4 gradient-text">{category.category}</h3>
              <div className="flex flex-wrap gap-2">
                {category.skills.map((skill, skillIndex) => (
                  <motion.span
                    key={skill}
                    className="px-3 py-1.5 text-sm bg-accent/10 text-foreground rounded-lg hover:bg-accent hover:text-accent-foreground transition-all cursor-default"
                    initial={{ opacity: 0, scale: 0.8 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    transition={{ delay: categoryIndex * 0.1 + skillIndex * 0.05 }}
                    viewport={{ once: true }}
                    whileHover={{ scale: 1.1 }}
                  >
                    {skill}
                  </motion.span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Skills;
