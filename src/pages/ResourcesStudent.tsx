import { Card } from "@/components/ui/card";
import { GraduationCap, BookOpen, Award } from "lucide-react";

const ResourcesStudent = () => {
  const resources = [
    {
      title: "Academic Resources",
      description: "Study materials, past papers, and academic support resources",
      icon: BookOpen,
    },
    {
      title: "Career Guidance",
      description: "Counseling and guidance for career planning and higher education",
      icon: GraduationCap,
    },
    {
      title: "Awards & Recognition",
      description: "Recognition programs and awards for academic and extracurricular excellence",
      icon: Award,
    },
  ];

  return (
    <div className="min-h-screen">
      <section className="py-16 bg-gradient-navy text-primary-foreground">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">Student Resources</h1>
          <p className="text-xl max-w-2xl mx-auto text-primary-foreground/90">
            Resources and support for student success
          </p>
        </div>
      </section>

      <section className="py-16 bg-background">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <div className="grid md:grid-cols-3 gap-6 mb-8">
              {resources.map((resource, index) => {
                const Icon = resource.icon;
                return (
                  <Card key={index} className="p-6 text-center">
                    <div className="h-12 w-12 rounded-full bg-accent/10 flex items-center justify-center mx-auto mb-4">
                      <Icon className="h-6 w-6 text-accent" />
                    </div>
                    <h3 className="text-xl font-semibold text-primary mb-3">
                      {resource.title}
                    </h3>
                    <p className="text-muted-foreground text-sm">
                      {resource.description}
                    </p>
                  </Card>
                );
              })}
            </div>

            <Card className="p-8">
              <h2 className="text-2xl font-bold text-primary mb-4">Student Support</h2>
              <p className="text-muted-foreground leading-relaxed">
                We provide comprehensive resources and support services to help students excel 
                academically and personally. From study materials to career guidance, we ensure 
                students have access to all the resources they need for success.
              </p>
            </Card>
          </div>
        </div>
      </section>
    </div>
  );
};

export default ResourcesStudent;

