import { Card } from "@/components/ui/card";
import { BookOpen, GraduationCap, School } from "lucide-react";

const ProgrammeAcademic = () => {
  const programmes = [
    {
      title: "Primary School",
      description: "Comprehensive primary education focusing on foundational skills, literacy, numeracy, and character building. CBSE curriculum with interactive learning approach.",
      icon: School,
    },
    {
      title: "High School",
      description: "Secondary education emphasizing academic excellence, critical thinking, and holistic development. CBSE curriculum preparing students for higher studies.",
      icon: BookOpen,
    },
    {
      title: "PU College (Science & Commerce)",
      description: "Pre-university education preparing students for higher education and professional success. Specialized streams in Science and Commerce with expert guidance.",
      icon: GraduationCap,
    },
  ];

  return (
    <div className="min-h-screen">
      <section className="py-16 bg-gradient-navy text-primary-foreground">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">Academic Programmes</h1>
          <p className="text-xl max-w-2xl mx-auto text-primary-foreground/90">
            Comprehensive educational programs for all levels
          </p>
        </div>
      </section>

      <section className="py-16 bg-background">
        <div className="container mx-auto px-4">
          <div className="max-w-6xl mx-auto">
            <div className="grid md:grid-cols-3 gap-8 mb-12">
              {programmes.map((program, index) => {
                const Icon = program.icon;
                return (
                  <Card key={index} className="p-6 hover:shadow-lg transition-all hover:scale-105">
                    <div className="h-16 w-16 rounded-full bg-accent/10 flex items-center justify-center mb-4">
                      <Icon className="h-8 w-8 text-accent" />
                    </div>
                    <h3 className="text-xl font-semibold text-primary mb-3">
                      {program.title}
                    </h3>
                    <p className="text-muted-foreground">
                      {program.description}
                    </p>
                  </Card>
                );
              })}
            </div>

            <Card className="p-8">
              <h2 className="text-2xl font-bold text-primary mb-4">Curriculum</h2>
              <p className="text-muted-foreground leading-relaxed">
                Our academic programmes follow the CBSE curriculum, ensuring students receive 
                a nationally recognized education. We focus on developing critical thinking, 
                problem-solving skills, and a deep understanding of subjects while maintaining 
                high academic standards.
              </p>
            </Card>
          </div>
        </div>
      </section>
    </div>
  );
};

export default ProgrammeAcademic;

