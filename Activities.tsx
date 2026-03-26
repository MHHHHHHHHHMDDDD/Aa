import { motion } from "framer-motion";
import { ArrowLeft } from "lucide-react";

export function Activities() {
  const activities = [
    {
      id: 1,
      title: "الدروس القرآنية والعقائدية",
      desc: "دورات متخصصة في تلاوة وتفسير القرآن الكريم وتعليم المبادئ العقائدية الإسلامية.",
      img: "activity-quran.png",
      tag: "تعليمي وروحي"
    },
    {
      id: 2,
      title: "الأنشطة الكشفية والرياضية",
      desc: "برامج رياضية ومخيمات كشفية تعزز اللياقة البدنية والاعتماد على النفس.",
      img: "activity-scout.png",
      tag: "بدني وترفيهي"
    },
    {
      id: 3,
      title: "الخدمة المجتمعية",
      desc: "حملات تطوعية وزيارات إنسانية لتعزيز روح المبادرة والشعور بالمسؤولية.",
      img: "activity-community.png",
      tag: "عمل تطوعي"
    }
  ];

  return (
    <section id="activities" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 text-primary font-bold mb-4"
          >
            <span className="w-2 h-2 rounded-full bg-accent" />
            مجالات عملنا
          </motion.div>
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-3xl md:text-5xl font-serif font-bold text-foreground mb-6"
          >
            برامجنا و <span className="text-primary">أنشطتنا</span>
          </motion.h2>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="text-lg text-muted-foreground"
          >
            نقدم مجموعة متكاملة من البرامج والأنشطة المصممة خصيصاً لتنمية مهارات الأشبال وصقل مواهبهم في بيئة آمنة وملهمة.
          </motion.p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {activities.map((activity, index) => (
            <motion.div
              key={activity.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.2 }}
              className="group relative bg-background rounded-3xl overflow-hidden border border-border shadow-sm hover:shadow-xl transition-all duration-300 hover:-translate-y-2 flex flex-col"
            >
              <div className="relative h-64 overflow-hidden">
                <div className="absolute inset-0 bg-primary/20 group-hover:bg-primary/0 transition-colors z-10" />
                <img 
                  src={`${import.meta.env.BASE_URL}images/${activity.img}`} 
                  alt={activity.title}
                  className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-700"
                />
                <div className="absolute top-4 right-4 z-20">
                  <span className="px-4 py-1.5 bg-white/90 backdrop-blur-sm text-primary font-bold text-sm rounded-full shadow-sm">
                    {activity.tag}
                  </span>
                </div>
              </div>
              <div className="p-8 flex-1 flex flex-col">
                <h3 className="text-2xl font-serif font-bold text-foreground mb-4 group-hover:text-primary transition-colors">
                  {activity.title}
                </h3>
                <p className="text-muted-foreground leading-relaxed flex-1 mb-6">
                  {activity.desc}
                </p>
                <button className="flex items-center gap-2 text-accent font-bold group/btn self-start">
                  اكتشف المزيد
                  <ArrowLeft className="w-5 h-5 transform group-hover/btn:-translate-x-2 transition-transform" />
                </button>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
