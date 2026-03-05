import { motion } from "framer-motion";

const steps = [
  { num: "01", title: "Анализ", desc: "Изучаем бизнес-требования, проводим исследование и формируем ТЗ." },
  { num: "02", title: "Дизайн", desc: "Проектируем UX/UI, создаём прототипы и согласуем визуал." },
  { num: "03", title: "Разработка", desc: "Итеративная разработка с демо каждые 2 недели." },
  { num: "04", title: "Запуск", desc: "Тестирование, деплой и передача проекта с поддержкой." },
];

const Process = () => (
  <section id="process" className="py-20 lg:py-28">
    <div className="container">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="max-w-2xl mb-12"
      >
        <h2 className="text-3xl lg:text-4xl font-heading font-bold mb-4">
          Процесс <span className="gradient-text">работы</span>
        </h2>
        <p className="text-muted-foreground">Прозрачный процесс от первой встречи до запуска продукта.</p>
      </motion.div>

      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {steps.map((s, i) => (
          <motion.div
            key={s.num}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.1 }}
            className="relative glass rounded-xl p-6"
          >
            <span className="text-5xl font-heading font-extrabold text-primary/10 absolute top-4 right-4">
              {s.num}
            </span>
            <div className="relative z-10">
              <h3 className="font-heading font-semibold text-lg mb-2">{s.title}</h3>
              <p className="text-sm text-muted-foreground">{s.desc}</p>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  </section>
);

export default Process;
