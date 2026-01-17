import { Button } from "@/components/ui/button";
import { ArrowRight, Phone } from "lucide-react";
import { motion } from "framer-motion";
import heroImage from "@assets/generated_images/professional_electrician_hero_background.png";

export default function Hero() {
  return (
    <section id="home" className="relative h-screen min-h-[600px] flex items-center justify-center overflow-hidden">
      {/* Background Image with Overlay */}
      <div className="absolute inset-0 z-0">
        <img 
          src={heroImage} 
          alt="Electricista profesional en Barcelona" 
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-slate-900/70 backdrop-blur-[2px]" />
      </div>

      <div className="container relative z-10 px-4 pt-20">
        <div className="max-w-3xl mx-auto text-center space-y-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <span className="inline-block py-1 px-3 rounded-full bg-primary/20 text-blue-200 border border-primary/30 text-sm font-semibold mb-6 backdrop-blur-sm">
              ⚡ Servicio 24/7 en Barcelona
            </span>
            <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold text-white leading-tight font-heading">
              Electricistas en Barcelona <br />
              <span className="text-primary">Rápidos y Confiables</span>
            </h1>
          </motion.div>

          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-lg md:text-xl text-gray-200 max-w-2xl mx-auto leading-relaxed"
          >
            Instalaciones, reparaciones y mantenimiento eléctrico para hogares y negocios. 
            Llegamos en menos de 1 hora para urgencias.
          </motion.p>

          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="flex flex-col sm:flex-row gap-4 justify-center items-center"
          >
            <Button 
              size="lg" 
              className="h-14 px-8 text-lg gap-2 w-full sm:w-auto bg-secondary hover:bg-secondary/90 text-white shadow-xl shadow-secondary/20"
              onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}
            >
              Solicitar Presupuesto
              <ArrowRight className="w-5 h-5" />
            </Button>
            <Button 
              size="lg" 
              variant="outline" 
              className="h-14 px-8 text-lg gap-2 w-full sm:w-auto border-white/20 bg-white/10 text-white hover:bg-white/20 backdrop-blur-sm"
              onClick={() => window.location.href = 'tel:+34612345678'}
            >
              <Phone className="w-5 h-5" />
              Llamar Ahora
            </Button>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
