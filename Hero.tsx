import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";

export function Hero() {
  return (
    <section id="hero" className="relative min-h-screen flex items-center justify-center pt-20 overflow-hidden">
      {/* Background Image with Overlay */}
      <div className="absolute inset-0 z-0">
        <img 
          src={`${import.meta.env.BASE_URL}images/hero-bg.png`}
          alt="خلفية" 
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-primary/90 via-primary/70 to-primary/40" />
      </div>

      <div className="relative z-10 w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="flex flex-col items-center"
        >
          <motion.img 
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ delay: 0.2, duration: 0.8 }}
            src={`${import.meta.env.BASE_URL}images/logo.png`} 
            alt="أشبال آل الصدر" 
            className="w-40 md:w-48 mb-8 drop-shadow-2xl rounded-full"
          />
          
          <h1 className="text-4xl md:text-6xl lg:text-7xl font-serif font-bold text-white mb-6 leading-tight drop-shadow-lg text-balance">
            مؤسسة أشبال <span className="text-accent">آل الصدر</span>
          </h1>
          
          <p className="text-lg md:text-2xl text-white/90 max-w-3xl mx-auto mb-10 font-medium leading-relaxed drop-shadow-md">
            نحو جيلٍ واعٍ، مؤمن، وقيادي. نغرس القيم، ونبني الأخلاق، ونصنع قادة المستقبل المشرق.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center w-full sm:w-auto">
            <Button size="lg" variant="gold" onClick={() => document.getElementById('about')?.scrollIntoView({ behavior: 'smooth' })}>
              تعرف علينا أكثر
            </Button>
            <Button size="lg" variant="outline" className="bg-white/10 text-white border-white/30 hover:bg-white/20" onClick={() => document.getElementById('activities')?.scrollIntoView({ behavior: 'smooth' })}>
              برامجنا وأنشطتنا
            </Button>
          </div>
        </motion.div>
      </div>

      {/* Decorative Bottom shape */}
      <div className="absolute bottom-0 w-full overflow-hidden leading-none">
        <svg className="relative block w-full h-[60px] md:h-[100px]" data-name="Layer 1" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1200 120" preserveAspectRatio="none">
          <path d="M321.39,56.44c58-10.79,114.16-30.13,172-41.86,82.39-16.72,168.19-17.73,250.45-.39C823.78,31,906.67,72,985.66,92.83c70.05,18.48,146.53,26.09,214.34,3V120H0V95.8C79.8,114.36,157.92,108.57,230.15,90.41c30.12-7.55,60.27-16.7,91.24-33.97Z" className="fill-background"></path>
        </svg>
      </div>
    </section>
  );
}
