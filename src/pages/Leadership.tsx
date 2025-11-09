import { Card } from "@/components/ui/card";
import { User, Award, GraduationCap } from "lucide-react";
import principalImage from "@/assets/principal.jpg";

const Leadership = () => {
  const leadershipTeam = [
    {
      name: "Principal",
      role: "Head of Institution",
      description: "Leading the institution with vision and dedication, ensuring excellence in education and student development.",
      icon: User,
    },
    {
      name: "Vice Principal",
      role: "Academic Coordinator",
      description: "Overseeing academic programs and ensuring high standards of teaching and learning.",
      icon: GraduationCap,
    },
    {
      name: "Board of Directors",
      role: "Governing Body",
      description: "Providing strategic direction and governance to ensure the institution's continued success.",
      icon: Award,
    },
  ];

  return (
    <div className="min-h-screen">
      {/* Page Header */}
      <section className="py-16 bg-gradient-navy text-primary-foreground">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">Leadership</h1>
          <p className="text-xl max-w-2xl mx-auto text-primary-foreground/90">
            Meet our dedicated leadership team
          </p>
        </div>
      </section>

      {/* Principal Message */}
      <section className="py-16 bg-background">
        <div className="container mx-auto px-4">
          <div className="max-w-5xl mx-auto">
            <div className="grid md:grid-cols-2 gap-8 items-center mb-16">
              <div>
                <img 
                  src={principalImage} 
                  alt="Principal" 
                  className="rounded-lg shadow-lg w-full h-auto"
                />
              </div>
              <div className="space-y-4">
                <h2 className="text-3xl font-bold text-primary">Message from Our Principal</h2>
                <div className="border-l-4 border-accent pl-6 py-2">
                  <p className="text-lg text-muted-foreground italic leading-relaxed">
                    "Education is not just about learning facts — it's about developing character 
                    and compassion. At Sree Vijaya, we strive to create balanced individuals ready 
                    to lead the future with integrity and wisdom. Our commitment is to provide 
                    quality education that empowers every student to reach their full potential."
                  </p>
                </div>
                <p className="text-muted-foreground">
                  Our leadership team is dedicated to creating an environment where students 
                  can excel academically while developing strong moral character and leadership skills.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Leadership Team */}
      <section className="py-16 bg-secondary">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-primary mb-4">
              Our Leadership Team
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Experienced educators and administrators committed to excellence
            </p>
          </div>
          
          <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
            {leadershipTeam.map((member, index) => {
              const Icon = member.icon;
              return (
                <Card 
                  key={index} 
                  className="p-6 text-center hover:shadow-lg transition-all hover:scale-105 border-2 hover:border-accent"
                >
                  <div className="h-16 w-16 rounded-full bg-accent/10 flex items-center justify-center mx-auto mb-4">
                    <Icon className="h-8 w-8 text-accent" />
                  </div>
                  <h3 className="text-xl font-semibold text-primary mb-2">
                    {member.name}
                  </h3>
                  <p className="text-accent font-medium mb-3">
                    {member.role}
                  </p>
                  <p className="text-muted-foreground text-sm">
                    {member.description}
                  </p>
                </Card>
              );
            })}
          </div>
        </div>
      </section>
    </div>
  );
};

export default Leadership;

