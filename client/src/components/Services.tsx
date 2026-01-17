import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Zap, Home, Store, ShieldCheck, FileText, Clock } from "lucide-react";
import { motion } from "framer-motion";

const services = [
  {
    icon: <Home className="w-10 h-10 text-primary" />,
    title: "Residencial",
    description: "Instalaciones completas, iluminación LED, enchufes y reformas eléctricas para su hogar."
  },
  {
    icon: <Store className="w-10 h-10 text-primary" />,
    title: "Comercial",
    description: "Mantenimiento para oficinas y locales. Cableado estructurado y potencia."
  },
  {
    icon: <Zap className="w-10 h-10 text-secondary" />,
    title: "Urgencias 24h",
    description: "Reparación inmediata de cortocircuitos, apagones y averías urgentes."
  },
  {
    icon: <ShieldCheck className="w-10 h-10 text-primary" />,
    title: "Cuadros Eléctricos",
    description: "Cambio de diferenciales, magnetotérmicos y actualización de cuadros antiguos."
  },
  {
    icon: <FileText className="w-10 h-10 text-primary" />,
    title: "Boletines",
    description: "Emisión de Certificados de Instalación Eléctrica (CIE) y legalizaciones."
  },
  {
    icon: <Clock className="w-10 h-10 text-primary" />,
    title: "Mantenimiento",
    description: "Revisiones periódicas para garantizar la seguridad y eficiencia energética."
  }
];

export default function Services() {
  return (
    <section id="services" className="py-24 bg-muted/30">
      <div className="container px-4 mx-auto">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-3xl md:text-5xl font-bold font-heading mb-6 text-slate-900">
            Nuestros Servicios
          </h2>
          <p className="text-lg text-slate-600">
            Soluciones eléctricas integrales con garantía de calidad y seguridad.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
            >
              <Card className="h-full border-none shadow-lg hover:shadow-xl transition-shadow duration-300 group">
                <CardHeader>
                  <div className="mb-4 p-3 bg-blue-50 w-fit rounded-xl group-hover:scale-110 transition-transform duration-300">
                    {service.icon}
                  </div>
                  <CardTitle className="text-xl font-bold mb-2">{service.title}</CardTitle>
                </CardHeader>
                <CardContent>
                  <CardDescription className="text-base leading-relaxed">
                    {service.description}
                  </CardDescription>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
