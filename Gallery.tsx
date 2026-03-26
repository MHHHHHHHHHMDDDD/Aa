import { motion } from "framer-motion";

export function Gallery() {
  // Using some placeholder cultural/islamic stock images for the gallery
  const images = [
    { id: 1, url: "https://images.unsplash.com/photo-1565552643982-2d1bb08010ba?q=80&w=1000&auto=format&fit=crop", span: "md:col-span-2 md:row-span-2" },
    { id: 2, url: "https://images.unsplash.com/photo-1542042161784-26ab9e041e89?q=80&w=1000&auto=format&fit=crop", span: "md:col-span-1 md:row-span-1" },
    { id: 3, url: "https://images.unsplash.com/photo-1584551246679-0daf3d275d0f?q=80&w=1000&auto=format&fit=crop", span: "md:col-span-1 md:row-span-1" },
    { id: 4, url: "https://images.unsplash.com/photo-1604871000636-074fa5117945?q=80&w=1000&auto=format&fit=crop", span: "md:col-span-1 md:row-span-2" },
    { id: 5, url: "https://images.unsplash.com/photo-1564121211835-e88c852648ab?q=80&w=1000&auto=format&fit=crop", span: "md:col-span-1 md:row-span-1" },
  ];

  return (
    <section id="gallery" className="py-24 bg-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row justify-between items-end mb-12 gap-6">
          <div>
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 text-primary font-bold mb-4">
              <span className="w-2 h-2 rounded-full bg-accent" />
              عدسة الأشبال
            </div>
            <h2 className="text-3xl md:text-5xl font-serif font-bold text-foreground">
              معرض <span className="text-primary">الصور</span>
            </h2>
          </div>
          <button className="px-6 py-2 rounded-full border-2 border-primary text-primary font-bold hover:bg-primary hover:text-white transition-colors">
            مشاهدة كل الصور
          </button>
        </div>

        {/* Gallery Grid */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 auto-rows-[200px]">
          {images.map((img, i) => (
            <motion.div 
              key={img.id}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className={`relative rounded-2xl overflow-hidden group cursor-pointer ${img.span}`}
            >
              {/* Islamic architecture/culture placeholders */}
              <img 
                src={img.url} 
                alt={`معرض ${img.id}`} 
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-primary/60 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                <span className="text-white font-bold text-lg px-6 py-2 border-2 border-white rounded-full">
                  تكبير الصورة
                </span>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
