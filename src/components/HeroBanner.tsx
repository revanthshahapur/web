import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import heroImage from "@/assets/hero-banner.jpg";

const HeroBanner = () => {
  return (
    <section className="relative h-[600px] lg:h-[700px] overflow-hidden">
      <div 
        className="absolute inset-0 bg-cover bg-center"
        style={{ backgroundImage: `url(${heroImage})` }}
      >
        <div className="absolute inset-0 bg-gradient-to-r from-primary/90 via-primary/70 to-transparent" />
      </div>
      
      <div className="relative container mx-auto px-4 h-full flex items-center">
        <div className="max-w-2xl text-primary-foreground space-y-6 animate-fade-in">
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold leading-tight">
            Welcome to <span className="text-accent">Sree Vijaya</span>
          </h1>
          <h2 className="text-2xl md:text-3xl font-semibold">
            PU College & Public School
          </h2>
          <p className="text-lg md:text-xl text-primary-foreground/90 max-w-xl">
            Empowering Education for Tomorrow's Leaders
          </p>
          <div className="flex flex-wrap gap-4 pt-4">
            <Button 
              asChild 
              size="lg" 
              className="bg-accent text-accent-foreground hover:bg-accent/90 shadow-gold font-semibold"
            >
              <Link to="/admissions">Apply Now</Link>
            </Button>
            <Button 
              asChild 
              size="lg" 
              variant="outline"
              className="border-2 border-primary-foreground bg-primary-foreground/10 backdrop-blur-sm text-primary-foreground hover:bg-primary-foreground hover:text-primary font-semibold"
            >
              <Link to="/about">Learn More</Link>
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroBanner;
