import { Card } from "@/components/ui/card";
import { Music, Camera, Gamepad2, Drama } from "lucide-react";

const ProgrammeExtraCurricular = () => {
  const activities = [
    { title: "Music", icon: Music, description: "Vocal and instrumental music programs" },
    { title: "Drama", icon: Drama, description: "Theatre and performing arts activities" },
    { title: "Photography", icon: Camera, description: "Photography club and workshops" },
    { title: "Gaming", icon: Gamepad2, description: "Educational gaming and competitions" },
  ];

  return (
    <div className="min-h-screen">
      <section className="py-16 bg-gradient-navy text-primary-foreground">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">Extra Curricular Activities</h1>
          <p className="text-xl max-w-2xl mx-auto text-primary-foreground/90">
            Explore interests and develop talents beyond academics
          </p>
        </div>
      </section>

      <section className="py-16 bg-background">
        <div className="container mx-auto px-4">
          <div className="max-w-6xl mx-auto">
            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
              {activities.map((activity, index) => {
                const Icon = activity.icon;
                return (
                  <Card key={index} className="p-6 text-center hover:shadow-md transition-all">
                    <div className="h-12 w-12 rounded-full bg-accent/10 flex items-center justify-center mx-auto mb-3">
                      <Icon className="h-6 w-6 text-accent" />
                    </div>
                    <h4 className="font-semibold text-primary mb-2">{activity.title}</h4>
                    <p className="text-sm text-muted-foreground">{activity.description}</p>
                  </Card>
                );
              })}
            </div>

            <Card className="p-8">
              <h2 className="text-2xl font-bold text-primary mb-4">Beyond the Classroom</h2>
              <p className="text-muted-foreground leading-relaxed">
                Our extra-curricular activities provide students with opportunities to explore 
                their interests, develop new skills, and showcase their talents. These activities 
                foster creativity, teamwork, and personal growth while providing a well-rounded 
                educational experience.
              </p>
            </Card>
          </div>
        </div>
      </section>
    </div>
  );
};

export default ProgrammeExtraCurricular;

