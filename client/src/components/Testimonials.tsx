import { Card, CardContent } from "@/components/ui/card";
import { Star, Quote } from "lucide-react";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";

const testimonials = [
  {
    name: "Laura M.",
    location: "Eixample, Barcelona",
    text: "Vinieron en menos de una hora y resolvieron el cortocircuito. El técnico fue muy amable y limpio. Totalmente recomendados para urgencias.",
    rating: 5,
    initials: "LM"
  },
  {
    name: "Javier R.",
    location: "Gràcia, Barcelona",
    text: "Nos ayudaron con la instalación completa de iluminación para nuestra nueva tienda de ropa. Cumplieron con los plazos y el presupuesto.",
    rating: 5,
    initials: "JR"
  },
  {
    name: "Marc S.",
    location: "Poblenou, Barcelona",
    text: "Excelente servicio para actualizar el cuadro eléctrico de mi piso antiguo. Me explicaron todo el proceso y me dieron el boletín sin problemas.",
    rating: 5,
    initials: "MS"
  }
];

export default function Testimonials() {
  return (
    <section id="testimonials" className="py-24 bg-slate-900 text-white relative overflow-hidden">
      {/* Decorative background elements */}
      <div className="absolute top-0 left-0 w-full h-full opacity-10 pointer-events-none">
        <div className="absolute top-[-10%] right-[-10%] w-[500px] h-[500px] rounded-full bg-primary blur-[100px]" />
        <div className="absolute bottom-[-10%] left-[-10%] w-[500px] h-[500px] rounded-full bg-secondary blur-[100px]" />
      </div>

      <div className="container px-4 mx-auto relative z-10">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-5xl font-bold font-heading mb-6">
            Clientes Satisfechos
          </h2>
          <p className="text-lg text-slate-300">
            Lo que dicen nuestros vecinos de Barcelona sobre nosotros.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {testimonials.map((testimonial, index) => (
            <Card key={index} className="bg-white/10 border-white/10 backdrop-blur-sm text-white">
              <CardContent className="p-8">
                <Quote className="w-10 h-10 text-primary/40 mb-6" />
                <p className="text-lg mb-8 text-slate-200 italic leading-relaxed">"{testimonial.text}"</p>
                <div className="flex items-center gap-4">
                  <Avatar className="h-12 w-12 border-2 border-primary">
                    <AvatarFallback className="bg-slate-800 text-white font-bold">{testimonial.initials}</AvatarFallback>
                  </Avatar>
                  <div>
                    <h4 className="font-bold font-heading">{testimonial.name}</h4>
                    <span className="text-sm text-slate-400">{testimonial.location}</span>
                  </div>
                </div>
                <div className="flex gap-1 mt-4">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 text-yellow-500 fill-yellow-500" />
                  ))}
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
