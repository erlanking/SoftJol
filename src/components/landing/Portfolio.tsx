import { motion } from "framer-motion";
import { ExternalLink } from "lucide-react";

const projects = [
  {
    title: "FinTech Dashboard",
    category: "Веб-платформа",
    desc: "Аналитическая платформа для финансовой компании с real-time данными и кастомными дэшбордами.",
    color: "from-primary/20 to-primary/5",
  },
  {
    title: "HealthCare App",
    category: "Мобильное приложение",
    desc: "Кроссплатформенное приложение для телемедицины с видеозвонками и электронными рецептами.",
    color: "from-blue-500/20 to-blue-500/5",
  },
  {
    title: "SmartFactory IoT",
    category: "IoT-платформа",
    desc: "Система мониторинга промышленного оборудования с 500+ датчиков и предиктивной аналитикой.",
    color: "from-amber-500/20 to-amber-500/5",
  },
];

const Portfolio = () => (
  <section id="portfolio" className="py-20 lg:py-28">
    <div className="container">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="max-w-2xl mb-12"
      >
        <h2 className="text-3xl lg:text-4xl font-heading font-bold mb-4">
          <span className="gradient-text">Портфолио</span>
        </h2>
        <p className="text-muted-foreground">Некоторые из наших недавних проектов.</p>
      </motion.div>

      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {projects.map((p, i) => (
          <motion.div
            key={p.title}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.1 }}
            className="glass rounded-xl overflow-hidden group hover:-translate-y-1 transition-all"
          >
            <div className={`h-40 bg-gradient-to-br ${p.color} flex items-center justify-center`}>
              <ExternalLink className="text-foreground/20 group-hover:text-foreground/40 transition-colors" size={40} />
            </div>
            <div className="p-6">
              <span className="text-xs text-primary font-medium uppercase tracking-wider">{p.category}</span>
              <h3 className="font-heading font-semibold text-lg mt-1 mb-2">{p.title}</h3>
              <p className="text-sm text-muted-foreground">{p.desc}</p>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  </section>
);

export default Portfolio;
