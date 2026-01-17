import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { Phone, Menu, X } from "lucide-react";
import { useState } from "react";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  const NavLinks = () => (
    <>
      <a href="#home" className="text-sm font-medium hover:text-primary transition-colors">Inicio</a>
      <a href="#services" className="text-sm font-medium hover:text-primary transition-colors">Servicios</a>
      <a href="#gallery" className="text-sm font-medium hover:text-primary transition-colors">Galería</a>
      <a href="#testimonials" className="text-sm font-medium hover:text-primary transition-colors">Testimonios</a>
      <a href="#contact" className="text-sm font-medium hover:text-primary transition-colors">Contacto</a>
    </>
  );

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-background/80 backdrop-blur-md border-b border-border/50 supports-[backdrop-filter]:bg-background/60">
      <div className="container mx-auto px-4 h-20 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <Link href="/">
            <span className="text-2xl font-heading font-bold bg-gradient-to-r from-primary to-blue-600 bg-clip-text text-transparent cursor-pointer">
              ElectroPro
            </span>
          </Link>
        </div>

        {/* Desktop Nav */}
        <div className="hidden md:flex items-center gap-8">
          <NavLinks />
        </div>

        <div className="hidden md:flex items-center gap-4">
          <Button 
            variant="default" 
            className="gap-2 bg-secondary hover:bg-secondary/90 text-white shadow-lg shadow-secondary/20 font-bold"
            onClick={() => window.location.href = 'tel:+34612345678'}
          >
            <Phone className="w-4 h-4" />
            +34 612 345 678
          </Button>
        </div>

        {/* Mobile Nav */}
        <div className="md:hidden">
          <Sheet open={isOpen} onOpenChange={setIsOpen}>
            <SheetTrigger asChild>
              <Button variant="ghost" size="icon">
                <Menu className="w-6 h-6" />
              </Button>
            </SheetTrigger>
            <SheetContent>
              <div className="flex flex-col gap-6 mt-10">
                <NavLinks />
                <Button 
                  className="w-full gap-2 bg-secondary hover:bg-secondary/90 text-white font-bold"
                  onClick={() => {
                    window.location.href = 'tel:+34612345678';
                    setIsOpen(false);
                  }}
                >
                  <Phone className="w-4 h-4" />
                  Llamar Ahora
                </Button>
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </nav>
  );
}
