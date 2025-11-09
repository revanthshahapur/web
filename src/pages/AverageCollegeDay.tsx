import { Card } from "@/components/ui/card";
import { Clock, BookOpen, Users, Utensils, GraduationCap } from "lucide-react";

const AverageCollegeDay = () => {
  const schedule = [
    { time: "8:00 AM - 8:30 AM", activity: "Morning Assembly & Prayer", icon: Users },
    { time: "8:30 AM - 9:15 AM", activity: "First Period", icon: BookOpen },
    { time: "9:15 AM - 10:00 AM", activity: "Second Period", icon: BookOpen },
    { time: "10:00 AM - 10:15 AM", activity: "Short Break", icon: Clock },
    { time: "10:15 AM - 11:00 AM", activity: "Third Period", icon: BookOpen },
    { time: "11:00 AM - 11:45 AM", activity: "Fourth Period", icon: BookOpen },
    { time: "11:45 AM - 12:30 PM", activity: "Lunch Break", icon: Utensils },
    { time: "12:30 PM - 1:15 PM", activity: "Fifth Period", icon: BookOpen },
    { time: "1:15 PM - 2:00 PM", activity: "Sixth Period", icon: BookOpen },
    { time: "2:00 PM - 2:15 PM", activity: "Short Break", icon: Clock },
    { time: "2:15 PM - 3:00 PM", activity: "Seventh Period", icon: BookOpen },
    { time: "3:00 PM - 4:00 PM", activity: "Extra-Curricular Activities", icon: GraduationCap },
  ];

  return (
    <div className="min-h-screen">
      {/* Page Header */}
      <section className="py-16 bg-gradient-navy text-primary-foreground">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">Average College Day</h1>
          <p className="text-xl max-w-2xl mx-auto text-primary-foreground/90">
            A typical day at Sree Vijaya PU College
          </p>
        </div>
      </section>

      {/* Daily Schedule */}
      <section className="py-16 bg-background">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <Card className="p-8 mb-8">
              <h2 className="text-3xl font-bold text-primary mb-6">Daily Schedule</h2>
              <p className="text-muted-foreground mb-8 leading-relaxed">
                Our college day is structured to provide a balanced mix of academic learning, 
                co-curricular activities, and personal development. Each day is designed to 
                maximize learning while ensuring students have time for recreation and growth.
              </p>
              
              <div className="space-y-4">
                {schedule.map((item, index) => {
                  const Icon = item.icon;
                  return (
                    <div
                      key={index}
                      className="flex items-start gap-4 p-4 rounded-lg border border-border hover:bg-secondary transition-colors"
                    >
                      <div className="h-10 w-10 rounded-full bg-accent/10 flex items-center justify-center flex-shrink-0">
                        <Icon className="h-5 w-5 text-accent" />
                      </div>
                      <div className="flex-1">
                        <div className="font-semibold text-primary mb-1">{item.time}</div>
                        <div className="text-muted-foreground">{item.activity}</div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </Card>

            <div className="grid md:grid-cols-2 gap-6">
              <Card className="p-6">
                <h3 className="text-2xl font-bold text-primary mb-4">Academic Focus</h3>
                <p className="text-muted-foreground">
                  Our daily schedule includes dedicated periods for core subjects, ensuring 
                  comprehensive coverage of the curriculum while allowing time for revision 
                  and practice.
                </p>
              </Card>
              <Card className="p-6">
                <h3 className="text-2xl font-bold text-primary mb-4">Holistic Development</h3>
                <p className="text-muted-foreground">
                  Beyond academics, we allocate time for extra-curricular activities, sports, 
                  and personal development programs to ensure well-rounded growth of every student.
                </p>
              </Card>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default AverageCollegeDay;

