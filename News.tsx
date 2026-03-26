import { motion } from "framer-motion";
import { Calendar, User } from "lucide-react";

export function News() {
  const news = [
    {
      id: 1,
      title: "انطلاق فعاليات المخيم الكشفي الصيفي للأشبال",
      date: "١٥ رجب ١٤٤٥هـ",
      author: "إدارة الإعلام",
      image: "https://images.unsplash.com/photo-1526976663112-00d5a09e144c?q=80&w=800&auto=format&fit=crop",
    },
    {
      id: 2,
      title: "ختام مسابقة حفظ وتلاوة القرآن الكريم السنوية",
      date: "٠٢ رجب ١٤٤٥هـ",
      author: "اللجنة الثقافية",
      image: "https://images.unsplash.com/photo-1584551246679-0daf3d275d0f?q=80&w=800&auto=format&fit=crop",
    },
    {
      id: 3,
      title: "حملة تنظيف وتشجير في محيط المركز الثقافي",
      date: "٢٥ جمادى الآخرة ١٤٤٥هـ",
      author: "لجنة العمل التطوعي",
      image: "https://images.unsplash.com/photo-1542601906990-b4d3fb778b09?q=80&w=800&auto=format&fit=crop",
    }
  ];

  return (
    <section id="news" className="py-24 bg-white border-y border-border/50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-3xl md:text-5xl font-serif font-bold text-foreground mb-4"
          >
            آخر <span className="text-primary">الأخبار</span>
          </motion.h2>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-lg text-muted-foreground"
          >
            تابع أحدث فعاليات وأنشطة المؤسسة ومشاركات الأشبال
          </motion.p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {news.map((item, index) => (
            <motion.article 
              key={item.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="bg-background rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-all border border-border group"
            >
              <div className="h-56 overflow-hidden relative">
                {/* News placeholders */}
                <img 
                  src={item.image} 
                  alt={item.title} 
                  className="w-full h-full object-cover transform group-hover:scale-105 transition-transform duration-500"
                />
              </div>
              <div className="p-6">
                <div className="flex items-center gap-4 text-sm text-muted-foreground mb-4 border-b border-border/50 pb-4">
                  <div className="flex items-center gap-1.5">
                    <Calendar className="w-4 h-4 text-accent" />
                    <span>{item.date}</span>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <User className="w-4 h-4 text-accent" />
                    <span>{item.author}</span>
                  </div>
                </div>
                <h3 className="text-xl font-bold font-serif text-foreground mb-4 leading-snug group-hover:text-primary transition-colors">
                  <a href="#" className="hover:underline underline-offset-4 decoration-primary/30">{item.title}</a>
                </h3>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
