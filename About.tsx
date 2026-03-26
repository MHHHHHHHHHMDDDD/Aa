import { motion } from "framer-motion";
import { Shield, BookOpen, HeartHandshake } from "lucide-react";

export function About() {
  const features = [
    {
      icon: <BookOpen className="w-6 h-6 text-accent" />,
      title: "التنشئة الثقافية",
      desc: "نغرس حب العلم والمعرفة والوعي الثقافي والديني في نفوس الأشبال."
    },
    {
      icon: <Shield className="w-6 h-6 text-accent" />,
      title: "البناء الأخلاقي",
      desc: "ترسيخ القيم والمبادئ الأخلاقية المستمدة من سيرة أهل البيت عليهم السلام."
    },
    {
      icon: <HeartHandshake className="w-6 h-6 text-accent" />,
      title: "المسؤولية المجتمعية",
      desc: "تدريب النشء على المبادرة وخدمة المجتمع وروح العمل الجماعي."
    }
  ];

  return (
    <section id="about" className="py-24 bg-background relative overflow-hidden">
      {/* Decorative background elements */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-primary/5 rounded-full blur-3xl -translate-y-1/2 translate-x-1/3" />
      <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-accent/5 rounded-full blur-3xl translate-y-1/3 -translate-x-1/4" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          
          {/* Text Content */}
          <motion.div 
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6 }}
          >
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 text-primary font-bold mb-6">
              <span className="w-2 h-2 rounded-full bg-accent animate-pulse" />
              من نحن
            </div>
            <h2 className="text-3xl md:text-5xl font-serif font-bold text-foreground mb-6">
              حاضنة <span className="text-primary">ثقافية وتربوية</span> تصنع قادة المستقبل
            </h2>
            <p className="text-lg text-muted-foreground leading-relaxed mb-8">
              مؤسسة أشبال آل الصدر هي كيان مجتمعي يهدف إلى احتضان ورعاية الطاقات الشابة، عبر برامج تنموية متكاملة تشمل الجوانب الروحية، والثقافية، والبدنية. نحن نؤمن بأن الشباب هم عماد الأمة وسر نهضتها، ولذلك نسعى جاهدين لتوفير البيئة       
           الصالحة لنمو 
              صنعت بحب من خادم ال الصدر محمد رضا حيدر .
            </p>

            <div className="grid gap-6">
              {features.map((item, index) => (
                <motion.div 
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  className="flex items-start gap-4 p-4 rounded-2xl bg-white border border-border shadow-sm hover:shadow-md transition-shadow"
                >
                  <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center shrink-0">
                    {item.icon}
                  </div>
                  <div>
                    <h3 className="text-xl font-bold text-primary mb-2 font-serif">{item.title}</h3>
                    <p className="text-muted-foreground">{item.desc}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* Image Content */}
          <motion.div 
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6 }}
            className="relative"
          >
            <div className="relative rounded-3xl overflow-hidden shadow-2xl border-8 border-white">
              <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent z-10" />
              <img 
                src={`${import.meta.env.BASE_URL}images/about-illustration.png`} 
                alt="عن المؤسسة" 
                className="w-full h-auto object-cover transform hover:scale-105 transition-transform duration-700"
              />
            </div>
            
          </motion.div>

        </div>
      </div>
    </section>
  );
}
