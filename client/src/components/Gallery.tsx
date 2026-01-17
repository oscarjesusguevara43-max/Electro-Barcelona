import { motion } from "framer-motion";
import panelImage from "@assets/generated_images/neatly_wired_electrical_panel.png";
import kitchenImage from "@assets/generated_images/modern_kitchen_lighting_installation.png";
import officeImage from "@assets/generated_images/commercial_office_electrical_wiring.png";

const images = [
  {
    src: panelImage,
    alt: "Cuadro eléctrico profesional",
    category: "Instalación"
  },
  {
    src: kitchenImage,
    alt: "Iluminación LED cocina",
    category: "Iluminación"
  },
  {
    src: officeImage,
    alt: "Instalación oficina comercial",
    category: "Comercial"
  }
];

export default function Gallery() {
  return (
    <section id="gallery" className="py-24 bg-background">
      <div className="container px-4 mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-5xl font-bold font-heading mb-6 text-slate-900">
            Proyectos Recientes
          </h2>
          <p className="text-lg text-slate-600">
            Calidad y atención al detalle en cada trabajo.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {images.map((image, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.2 }}
              className="group relative overflow-hidden rounded-2xl aspect-[4/3] cursor-pointer"
            >
              <img 
                src={image.src} 
                alt={image.alt} 
                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-6">
                <div>
                  <span className="text-primary font-bold text-sm mb-1 block">{image.category}</span>
                  <h3 className="text-white font-bold text-xl">{image.alt}</h3>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
