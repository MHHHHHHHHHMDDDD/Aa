import { useState } from "react";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { useToast } from "@/hooks/use-toast";
import { Send, MapPin, Phone, Mail } from "lucide-react";

export function Contact() {
  const { toast } = useToast();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [form, setForm] = useState({ name: "", phone: "", subject: "", message: "" });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setForm((prev) => ({ ...prev, [e.target.id]: e.target.value }));
  };

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setIsSubmitting(true);

    const to = "yonkotube67@gmail.com";
    const subject = encodeURIComponent(`[أشبال آل الصدر] ${form.subject}`);
    const body = encodeURIComponent(
      `الاسم: ${form.name}\nرقم الهاتف: ${form.phone}\n\nالرسالة:\n${form.message}`
    );
    const mailtoLink = `mailto:${to}?subject=${subject}&body=${body}`;

    window.open(mailtoLink, "_blank");

    setTimeout(() => {
      setIsSubmitting(false);
      toast({
        title: "تم فتح بريدك الإلكتروني!",
        description: "أرسل الرسالة من تطبيق البريد الإلكتروني لديك.",
        variant: "default",
      });
      setForm({ name: "", phone: "", subject: "", message: "" });
    }, 500);
  };

  return (
    <section id="contact" className="py-24 bg-background relative overflow-hidden">
      <div className="absolute top-1/2 left-0 w-[800px] h-[800px] bg-primary/5 rounded-full blur-3xl -translate-y-1/2 -translate-x-1/2" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
          
          {/* Contact Info */}
          <motion.div 
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 text-primary font-bold mb-6">
              <span className="w-2 h-2 rounded-full bg-accent" />
              تواصل معنا
            </div>
            <h2 className="text-3xl md:text-5xl font-serif font-bold text-foreground mb-6">
              نحن هنا <span className="text-primary">للإجابة</span> على استفساراتك
            </h2>
            <p className="text-lg text-muted-foreground leading-relaxed mb-10">
              يسعدنا تواصلكم معنا للتعرف أكثر على برامج المؤسسة أو للرد على أي استفسار. فريقنا مستعد دائماً لخدمتكم.
            </p>

            <div className="space-y-6">
              <div className="flex items-center gap-6 p-4 rounded-2xl bg-white border border-border shadow-sm">
                <div className="w-14 h-14 rounded-full bg-primary/10 flex items-center justify-center shrink-0">
                  <MapPin className="w-6 h-6 text-primary" />
                </div>
                <div>
                  <h4 className="font-bold text-foreground text-lg mb-1">العنوان</h4>
                  <p className="text-muted-foreground">العراق - ميسان</p>
                </div>
              </div>

              <div className="flex items-center gap-6 p-4 rounded-2xl bg-white border border-border shadow-sm">
                <div className="w-14 h-14 rounded-full bg-primary/10 flex items-center justify-center shrink-0">
                  <Phone className="w-6 h-6 text-primary" />
                </div>
                <div>
                  <h4 className="font-bold text-foreground text-lg mb-1">الهاتف</h4>
                  <p className="text-muted-foreground" dir="ltr">07777804082</p>
                </div>
              </div>

              <div className="flex items-center gap-6 p-4 rounded-2xl bg-white border border-border shadow-sm">
                <div className="w-14 h-14 rounded-full bg-primary/10 flex items-center justify-center shrink-0">
                  <Mail className="w-6 h-6 text-primary" />
                </div>
                <div>
                  <h4 className="font-bold text-foreground text-lg mb-1">البريد الإلكتروني</h4>
                  <p className="text-muted-foreground">yonkotube67@gmail.com</p>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Contact Form */}
          <motion.div 
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="bg-white p-8 md:p-10 rounded-3xl shadow-xl border border-border/50"
          >
            <h3 className="text-2xl font-bold font-serif text-primary mb-8">أرسل لنا رسالة</h3>
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label htmlFor="name" className="text-sm font-bold text-foreground">الاسم الكامل</label>
                  <input 
                    id="name" 
                    required
                    type="text"
                    value={form.name}
                    onChange={handleChange}
                    placeholder="أدخل اسمك الكريم"
                    className="w-full px-4 py-3 rounded-xl bg-background border border-border focus:outline-none focus:ring-2 focus:ring-accent focus:border-accent transition-all"
                  />
                </div>
                <div className="space-y-2">
                  <label htmlFor="phone" className="text-sm font-bold text-foreground">رقم الهاتف</label>
                  <input 
                    id="phone" 
                    required
                    type="tel" 
                    dir="ltr"
                    value={form.phone}
                    onChange={handleChange}
                    placeholder="+964 --- --- ----"
                    className="w-full px-4 py-3 rounded-xl bg-background border border-border focus:outline-none focus:ring-2 focus:ring-accent focus:border-accent transition-all text-right"
                  />
                </div>
              </div>

              <div className="space-y-2">
                <label htmlFor="subject" className="text-sm font-bold text-foreground">موضوع الرسالة</label>
                <input 
                  id="subject" 
                  required
                  type="text"
                  value={form.subject}
                  onChange={handleChange}
                  placeholder="كيف يمكننا مساعدتك؟"
                  className="w-full px-4 py-3 rounded-xl bg-background border border-border focus:outline-none focus:ring-2 focus:ring-accent focus:border-accent transition-all"
                />
              </div>

              <div className="space-y-2">
                <label htmlFor="message" className="text-sm font-bold text-foreground">نص الرسالة</label>
                <textarea 
                  id="message" 
                  required
                  rows={4}
                  value={form.message}
                  onChange={handleChange}
                  placeholder="اكتب تفاصيل رسالتك هنا..."
                  className="w-full px-4 py-3 rounded-xl bg-background border border-border focus:outline-none focus:ring-2 focus:ring-accent focus:border-accent transition-all resize-none"
                ></textarea>
              </div>

              <Button 
                type="submit" 
                variant="gold" 
                className="w-full h-14 text-lg flex items-center gap-2"
                disabled={isSubmitting}
              >
                {isSubmitting ? "جاري الإرسال..." : "إرسال الرسالة"}
                {!isSubmitting && <Send className="w-5 h-5 rtl:-scale-x-100" />}
              </Button>
            </form>
          </motion.div>

        </div>
      </div>
    </section>
  );
}


