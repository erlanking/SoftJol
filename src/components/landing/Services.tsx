import { motion } from "framer-motion";
import { Globe, Smartphone, Cpu, BarChart3, Cloud, ShieldCheck } from "lucide-react";

const services = [
  { icon: Globe, title: "Веб-разработка", desc: "Сайты, SPA, платформы и корпоративные порталы на современных фреймворках." },
  { icon: Smartphone, title: "Мобильные приложения", desc: "Нативные и кроссплатформенные приложения для iOS и Android." },
  { icon: Cpu, title: "IoT-решения", desc: "Интеграция умных устройств, embedded-разработка, IoT-платформы." },
  { icon: BarChart3, title: "Аналитика и BI", desc: "Дэшборды, ETL-процессы, визуализация данных для бизнеса." },
  { icon: Cloud, title: "Облачная инфраструктура", desc: "DevOps, CI/CD, миграция в облако, масштабирование систем." },
  { icon: ShieldCheck, title: "Аудит и консалтинг", desc: "Технический аудит кода, архитектуры и процессов разработки." },
];

const Services = () => (
  <section id="services" className="py-20 lg:py-28">
    <div className="container">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="max-w-2xl mb-12"
      >
        <h2 className="text-3xl lg:text-4xl font-heading font-bold mb-4">
          Наши <span className="gradient-text">услуги</span>
        </h2>
        <p className="text-muted-foreground">
          Полный спектр IT-услуг для вашего бизнеса — от разработки до поддержки.
        </p>
      </motion.div>

      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {services.map((s, i) => (
          <motion.div
            key={s.title}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.08 }}
            className="glass rounded-xl p-6 group hover:border-primary/30 transition-all hover:-translate-y-1"
          >
            <s.icon className="text-primary mb-4 group-hover:scale-110 transition-transform" size={28} />
            <h3 className="font-heading font-semibold text-lg mb-2">{s.title}</h3>
            <p className="text-sm text-muted-foreground">{s.desc}</p>
          </motion.div>
        ))}
      </div>
    </div>
  </section>
);

export default Services;
