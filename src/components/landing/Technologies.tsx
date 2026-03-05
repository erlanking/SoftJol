import { motion } from "framer-motion";

const techs = [
  "React", "Next.js", "TypeScript", "Node.js", "Python", "Go",
  "PostgreSQL", "MongoDB", "Redis", "Docker", "Kubernetes", "AWS",
  "Flutter", "Swift", "Kotlin", "Figma", "GraphQL", "REST API",
];

const Technologies = () => (
  <section className="py-20 lg:py-28">
    <div className="container">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="max-w-2xl mb-10"
      >
        <h2 className="text-3xl lg:text-4xl font-heading font-bold mb-4">
          <span className="gradient-text">Технологии</span>
        </h2>
        <p className="text-muted-foreground">Используем лучшие инструменты для каждой задачи.</p>
      </motion.div>

      <div className="flex flex-wrap gap-3">
        {techs.map((t, i) => (
          <motion.span
            key={t}
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.03 }}
            className="glass rounded-full px-4 py-2 text-sm text-secondary-foreground hover:border-primary/40 hover:text-foreground transition-colors cursor-default"
          >
            {t}
          </motion.span>
        ))}
      </div>
    </div>
  </section>
);

export default Technologies;
