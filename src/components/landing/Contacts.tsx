import { useState } from "react";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { toast } from "sonner";
import { Mail, MapPin, Phone, Send } from "lucide-react";
import { supabase } from "@/integrations/supabase/client";

const serviceOptions = [
  { value: "site", label: "Сайт / Веб-платформа" },
  { value: "app", label: "Мобильное приложение" },
  { value: "iot", label: "IoT-решение" },
  { value: "other", label: "Другое" },
];

const Contacts = () => {
  const [loading, setLoading] = useState(false);
  const [form, setForm] = useState({
    name: "",
    contact: "",
    service: "",
    message: "",
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!form.name.trim()) return toast.error("Введите ваше имя");
    if (!form.contact.trim()) return toast.error("Введите телефон или email");
    if (!form.message.trim()) return toast.error("Введите сообщение");

    setLoading(true);
    try {
      const { error } = await supabase.functions.invoke("send-lead", {
        body: {
          name: form.name.trim(),
          contact: form.contact.trim(),
          service: form.service || "Не указано",
          message: form.message.trim(),
          page: window.location.href,
          time: new Date().toLocaleString("ru-RU"),
        },
      });

      if (error) throw error;

      toast.success("✅ Сообщение отправлено!");
      setForm({ name: "", contact: "", service: "", message: "" });
    } catch {
      toast.error("Ошибка отправки. Попробуйте позже.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <section id="contacts" className="py-20 lg:py-28">
      <div className="container">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="max-w-2xl mb-12"
        >
          <h2 className="text-3xl lg:text-4xl font-heading font-bold mb-4">
            <span className="gradient-text">Контакты</span>
          </h2>
          <p className="text-muted-foreground">Оставьте заявку — мы свяжемся в течение 24 часов.</p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-10">
          {/* Info */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="space-y-6"
          >
            <div className="flex items-start gap-4">
              <Mail className="text-primary mt-1" size={20} />
              <div>
                <div className="font-medium">Email</div>
                <div className="text-sm text-muted-foreground">hello@devflow.io</div>
              </div>
            </div>
            <div className="flex items-start gap-4">
              <Phone className="text-primary mt-1" size={20} />
              <div>
                <div className="font-medium">Телефон</div>
                <div className="text-sm text-muted-foreground">+7 (999) 123-45-67</div>
              </div>
            </div>
            <div className="flex items-start gap-4">
              <MapPin className="text-primary mt-1" size={20} />
              <div>
                <div className="font-medium">Офис</div>
                <div className="text-sm text-muted-foreground">Москва, ул. Примерная, 42</div>
              </div>
            </div>
          </motion.div>

          {/* Form */}
          <motion.form
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            onSubmit={handleSubmit}
            className="glass rounded-xl p-6 space-y-4"
          >
            <Input
              name="name"
              placeholder="Ваше имя *"
              value={form.name}
              onChange={handleChange}
              className="bg-background/50 border-border/60"
              maxLength={100}
            />
            <Input
              name="contact"
              placeholder="Телефон или Email *"
              value={form.contact}
              onChange={handleChange}
              className="bg-background/50 border-border/60"
              maxLength={255}
            />
            <select
              name="service"
              value={form.service}
              onChange={handleChange}
              className="w-full h-10 rounded-lg border border-border/60 bg-background/50 px-3 text-sm text-foreground focus:outline-none focus:ring-2 focus:ring-ring"
            >
              <option value="">Тип услуги (необязательно)</option>
              {serviceOptions.map((o) => (
                <option key={o.value} value={o.label}>{o.label}</option>
              ))}
            </select>
            <Textarea
              name="message"
              placeholder="Сообщение *"
              value={form.message}
              onChange={handleChange}
              className="bg-background/50 border-border/60 min-h-[100px]"
              maxLength={1000}
            />
            <Button type="submit" variant="hero" size="lg" disabled={loading} className="w-full">
              {loading ? "Отправка..." : <>Отправить <Send size={16} className="ml-1" /></>}
            </Button>
          </motion.form>
        </div>
      </div>
    </section>
  );
};

export default Contacts;
