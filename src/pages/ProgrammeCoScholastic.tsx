import { Card } from "@/components/ui/card";
import { Palette, Trophy, Users, Lightbulb } from "lucide-react";

const ProgrammeCoScholastic = () => {
  const programmes = [
    { title: "Arts", icon: Palette, description: "Creative expression through various art forms and mediums" },
    { title: "Physical Education", icon: Trophy, description: "Sports, fitness, and physical development activities" },
    { title: "Life Skills", icon: Users, description: "Essential life skills and personal development programs" },
    { title: "Clubs & Activities", icon: Lightbulb, description: "Various clubs and interest-based activities" },
  ];

  return (
    <div className="min-h-screen">
      <section className="py-16 bg-gradient-navy text-primary-foreground">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">Co-Scholastic Programs</h1>
          <p className="text-xl max-w-2xl mx-auto text-primary-foreground/90">
            Developing well-rounded individuals through diverse activities
          </p>
        </div>
      </section>

      <section className="py-16 bg-background">
        <div className="container mx-auto px-4">
          <div className="max-w-6xl mx-auto">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-12">
              {programmes.map((item, index) => {
                const Icon = item.icon;
                return (
                  <Card key={index} className="p-6 text-center hover:shadow-md transition-all">
                    <div className="h-12 w-12 rounded-full bg-accent/10 flex items-center justify-center mx-auto mb-3">
                      <Icon className="h-6 w-6 text-accent" />
                    </div>
                    <h4 className="font-semibold text-primary mb-2">{item.title}</h4>
                    <p className="text-sm text-muted-foreground">{item.description}</p>
                  </Card>
                );
              })}
            </div>

            <Card className="p-8">
              <h2 className="text-2xl font-bold text-primary mb-4">Co-Scholastic Excellence</h2>
              <p className="text-muted-foreground leading-relaxed">
                Our co-scholastic programs complement academic learning by providing opportunities 
                for creative expression, physical development, and skill-building. These programs 
                help students discover their talents, develop new interests, and build confidence 
                beyond the classroom.
              </p>
            </Card>
          </div>
        </div>
      </section>
    </div>
  );
};

export default ProgrammeCoScholastic;

