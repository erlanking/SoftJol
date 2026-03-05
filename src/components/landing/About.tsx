import { motion } from "framer-motion";
import { Shield, Zap, Users } from "lucide-react";

const features = [
  { icon: Zap, title: "Скорость", desc: "Гибкие процессы и опытная команда — запуск MVP за 4–8 недель." },
  { icon: Shield, title: "Надёжность", desc: "Прозрачная коммуникация, фиксированные сроки и гарантия качества." },
  { icon: Users, title: "Команда", desc: "Опытные инженеры, дизайнеры и менеджеры с экспертизой в enterprise-проектах." },
];

const About = () => (
  <section id="about" className="py-20 lg:py-28">
    <div className="container">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5 }}
        className="max-w-2xl mb-12"
      >
        <h2 className="text-3xl lg:text-4xl font-heading font-bold mb-4">
          О <span className="gradient-text">компании</span>
        </h2>
        <p className="text-muted-foreground">
          SoftJol — это команда профессионалов, которая превращает бизнес-идеи в цифровые решения мирового уровня. Мы работаем с&nbsp;стартапами и корпорациями, предоставляя полный цикл IT-разработки.
        </p>
      </motion.div>

      <div className="grid sm:grid-cols-3 gap-6">
        {features.map((f, i) => (
          <motion.div
            key={f.title}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4, delay: i * 0.1 }}
            className="glass rounded-xl p-6 hover:border-primary/30 transition-colors"
          >
            <f.icon className="text-primary mb-4" size={28} />
            <h3 className="font-heading font-semibold text-lg mb-2">{f.title}</h3>
            <p className="text-sm text-muted-foreground">{f.desc}</p>
          </motion.div>
        ))}
      </div>
    </div>
  </section>
);

export default About;
