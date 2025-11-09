import { Card } from "@/components/ui/card";
import { Award, Star } from "lucide-react";

const AdmissionScholarships = () => {
  const scholarships = [
    {
      title: "Merit Scholarship",
      description: "Awarded to students with outstanding academic performance",
      icon: Star,
    },
    {
      title: "Need-Based Scholarship",
      description: "Financial assistance for deserving students based on family income",
      icon: Award,
    },
    {
      title: "Sports Scholarship",
      description: "Recognition and support for talented athletes",
      icon: Award,
    },
  ];

  return (
    <div className="min-h-screen">
      <section className="py-16 bg-gradient-navy text-primary-foreground">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">Scholarships</h1>
          <p className="text-xl max-w-2xl mx-auto text-primary-foreground/90">
            Financial support for deserving students
          </p>
        </div>
      </section>

      <section className="py-16 bg-background">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <div className="grid md:grid-cols-3 gap-6 mb-8">
              {scholarships.map((scholarship, index) => {
                const Icon = scholarship.icon;
                return (
                  <Card key={index} className="p-6 text-center">
                    <div className="h-12 w-12 rounded-full bg-accent/10 flex items-center justify-center mx-auto mb-4">
                      <Icon className="h-6 w-6 text-accent" />
                    </div>
                    <h3 className="text-xl font-semibold text-primary mb-3">
                      {scholarship.title}
                    </h3>
                    <p className="text-muted-foreground text-sm">
                      {scholarship.description}
                    </p>
                  </Card>
                );
              })}
            </div>

            <Card className="p-8">
              <h2 className="text-2xl font-bold text-primary mb-4">Scholarship Programs</h2>
              <p className="text-muted-foreground leading-relaxed mb-4">
                We believe that financial constraints should not hinder quality education. 
                Our scholarship programs are designed to support deserving students and 
                recognize excellence in academics, sports, and other areas.
              </p>
              <p className="text-muted-foreground leading-relaxed">
                For more information about eligibility criteria and application procedures, 
                please contact our admission office. We are committed to making quality 
                education accessible to all.
              </p>
            </Card>
          </div>
        </div>
      </section>
    </div>
  );
};

export default AdmissionScholarships;

