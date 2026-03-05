import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { ArrowRight, ChevronDown } from "lucide-react";

const stats = [
  { value: "120+", label: "Проектов" },
  { value: "8", label: "Лет опыта" },
  { value: "98%", label: "Довольных клиентов" },
];

const Hero = () => (
  <section className="relative min-h-screen flex items-center pt-16 overflow-hidden">
    {/* Glow background */}
    <div className="absolute top-1/3 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full bg-primary/5 blur-[120px] pointer-events-none" />

    <div className="container relative z-10">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7 }}
        className="max-w-3xl"
      >
        <span className="inline-block text-sm font-medium text-primary mb-4 tracking-wider uppercase">
          IT-аутсорсинг нового поколения
        </span>
        <h1 className="text-4xl sm:text-5xl lg:text-6xl font-heading font-extrabold leading-tight mb-6">
          Создаём цифровые <br />
          <span className="gradient-text">продукты</span> для бизнеса
        </h1>

        <p className="text-lg text-muted-foreground max-w-xl mb-8">
          Разрабатываем сайты, мобильные приложения, IoT-решения и&nbsp;сложные корпоративные системы. От идеи до&nbsp;продакшена&nbsp;— быстро, надёжно, под ключ.
        </p>

        <div className="flex flex-wrap gap-4 mb-12">
          <Button variant="hero" size="lg" asChild>
            <a href="#contacts">
              Начать проект <ArrowRight className="ml-1" size={18} />
            </a>
          </Button>
          <Button variant="heroOutline" size="lg" asChild>
            <a href="#services">Наши услуги</a>
          </Button>
        </div>

        <div className="flex gap-8 sm:gap-12">
          {stats.map((s) => (
            <div key={s.label}>
              <div className="text-2xl sm:text-3xl font-heading font-bold gradient-text">{s.value}</div>
              <div className="text-xs sm:text-sm text-muted-foreground">{s.label}</div>
            </div>
          ))}
        </div>
      </motion.div>
    </div>

    <a
      href="#about"
      className="absolute bottom-8 left-1/2 -translate-x-1/2 text-muted-foreground hover:text-primary transition-colors animate-bounce"
    >
      <ChevronDown size={28} />
    </a>
  </section>
);

export default Hero;
