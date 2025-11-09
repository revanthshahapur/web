import { Card } from "@/components/ui/card";
import { FlaskConical, Microscope, Computer } from "lucide-react";

const ResourcesLaboratories = () => {
  const labs = [
    {
      title: "Physics Laboratory",
      description: "Equipped with modern instruments for experiments and practical learning",
      icon: FlaskConical,
    },
    {
      title: "Chemistry Laboratory",
      description: "State-of-the-art facilities for chemical experiments and analysis",
      icon: FlaskConical,
    },
    {
      title: "Biology Laboratory",
      description: "Well-equipped lab with microscopes and specimens for biological studies",
      icon: Microscope,
    },
    {
      title: "Computer Laboratory",
      description: "Modern computer labs with latest technology and software",
      icon: Computer,
    },
  ];

  return (
    <div className="min-h-screen">
      <section className="py-16 bg-gradient-navy text-primary-foreground">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">Laboratories</h1>
          <p className="text-xl max-w-2xl mx-auto text-primary-foreground/90">
            State-of-the-art laboratory facilities
          </p>
        </div>
      </section>

      <section className="py-16 bg-background">
        <div className="container mx-auto px-4">
          <div className="max-w-5xl mx-auto">
            <div className="grid md:grid-cols-2 gap-6 mb-8">
              {labs.map((lab, index) => {
                const Icon = lab.icon;
                return (
                  <Card key={index} className="p-6">
                    <div className="flex items-start gap-4">
                      <div className="h-12 w-12 rounded-full bg-accent/10 flex items-center justify-center flex-shrink-0">
                        <Icon className="h-6 w-6 text-accent" />
                      </div>
                      <div>
                        <h3 className="text-xl font-bold text-primary mb-2">
                          {lab.title}
                        </h3>
                        <p className="text-muted-foreground">
                          {lab.description}
                        </p>
                      </div>
                    </div>
                  </Card>
                );
              })}
            </div>

            <Card className="p-8">
              <h2 className="text-2xl font-bold text-primary mb-4">Laboratory Facilities</h2>
              <p className="text-muted-foreground leading-relaxed">
                Our laboratories are equipped with modern instruments and equipment to facilitate 
                hands-on learning and practical experimentation. Students have access to 
                well-maintained facilities that support their academic and research activities.
              </p>
            </Card>
          </div>
        </div>
      </section>
    </div>
  );
};

export default ResourcesLaboratories;

