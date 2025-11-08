import HeroBanner from "@/components/HeroBanner";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import { BookOpen, Users, Lightbulb, Trophy, Palette, Heart } from "lucide-react";
import principalImage from "@/assets/principal.jpg";
import studentsImage from "@/assets/students-learning.jpg";

const Index = () => {
  const programs = [
    {
      title: "Montessori & Kindergarten",
      description: "Nurturing young minds through play-based learning and discovery.",
      icon: Heart,
    },
    {
      title: "Primary & High School",
      description: "Comprehensive education focusing on academic excellence and character building.",
      icon: BookOpen,
    },
    {
      title: "PU College (Science & Commerce)",
      description: "Preparing students for higher education and professional success.",
      icon: Lightbulb,
    },
  ];

  const coScholastic = [
    { title: "Arts", icon: Palette },
    { title: "Physical Education", icon: Trophy },
    { title: "Life Skills", icon: Users },
    { title: "Clubs & Activities", icon: Lightbulb },
  ];

  return (
    <div className="min-h-screen">
      <HeroBanner />

      {/* Welcome Section */}
      <section className="py-16 bg-background">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center space-y-6">
            <h2 className="text-3xl md:text-4xl font-bold text-primary">
              Welcome to Sree Vijaya PU College & Public School
            </h2>
            <p className="text-lg text-muted-foreground leading-relaxed">
              Sree Vijaya PU College & Public School aims to nurture young minds through value-based, 
              holistic education. Our institution focuses on academic excellence, moral development, 
              and co-curricular growth in a secure and encouraging environment.
            </p>
          </div>
        </div>
      </section>

      {/* Our Philosophy */}
      <section className="py-16 bg-gradient-navy text-primary-foreground relative overflow-hidden">
        <div className="absolute top-0 right-0 w-64 h-64 bg-accent/10 rounded-full -translate-y-1/2 translate-x-1/2" />
        <div className="absolute bottom-0 left-0 w-96 h-96 bg-accent/10 rounded-full translate-y-1/2 -translate-x-1/2" />
        
        <div className="container mx-auto px-4 relative z-10">
          <div className="max-w-4xl mx-auto text-center space-y-6">
            <h2 className="text-3xl md:text-4xl font-bold">Our Philosophy</h2>
            <p className="text-lg leading-relaxed text-primary-foreground/90">
              At Sree Vijaya, we believe education is about igniting curiosity, compassion, 
              and confidence in every student. Our programs encourage lifelong learning and 
              moral responsibility, preparing students to become thoughtful leaders and 
              contributing members of society.
            </p>
          </div>
        </div>
      </section>

      {/* Message from Leadership */}
      <section className="py-16 bg-secondary">
        <div className="container mx-auto px-4">
          <div className="max-w-5xl mx-auto">
            <div className="grid md:grid-cols-2 gap-8 items-center">
              <div className="order-2 md:order-1">
                <img 
                  src={principalImage} 
                  alt="Principal" 
                  className="rounded-lg shadow-lg w-full h-auto"
                />
              </div>
              <div className="space-y-4 order-1 md:order-2">
                <h2 className="text-3xl font-bold text-primary">Message from Our Principal</h2>
                <div className="border-l-4 border-accent pl-6 py-2">
                  <p className="text-lg text-muted-foreground italic leading-relaxed">
                    "Education is not just about learning facts — it's about developing character 
                    and compassion. At Sree Vijaya, we strive to create balanced individuals ready 
                    to lead the future with integrity and wisdom."
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Academic Programmes */}
      <section className="py-16 bg-background">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-primary mb-4">
              Academic Programmes
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Comprehensive education from early childhood to pre-university
            </p>
          </div>
          
          <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
            {programs.map((program, index) => {
              const Icon = program.icon;
              return (
                <Card 
                  key={index} 
                  className="p-6 hover:shadow-lg transition-all duration-300 border-2 hover:border-accent group"
                >
                  <div className="h-16 w-16 rounded-full bg-accent/10 flex items-center justify-center mb-4 group-hover:bg-accent/20 transition-colors">
                    <Icon className="h-8 w-8 text-accent" />
                  </div>
                  <h3 className="text-xl font-semibold text-primary mb-2">
                    {program.title}
                  </h3>
                  <p className="text-muted-foreground">
                    {program.description}
                  </p>
                </Card>
              );
            })}
          </div>
        </div>
      </section>

      {/* Co-Scholastic Programs */}
      <section className="py-16 bg-secondary">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-primary mb-4">
              Co-Scholastic Programs
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Developing well-rounded individuals through diverse activities
            </p>
          </div>
          
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 max-w-5xl mx-auto">
            {coScholastic.map((item, index) => {
              const Icon = item.icon;
              return (
                <Card 
                  key={index} 
                  className="p-6 text-center hover:shadow-md transition-all hover:scale-105"
                >
                  <div className="h-12 w-12 rounded-full bg-accent/10 flex items-center justify-center mx-auto mb-3">
                    <Icon className="h-6 w-6 text-accent" />
                  </div>
                  <h4 className="font-semibold text-primary">{item.title}</h4>
                </Card>
              );
            })}
          </div>
        </div>
      </section>

      {/* Join Us Today */}
      <section className="py-16 bg-gradient-navy text-primary-foreground">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-2 gap-8 items-center max-w-6xl mx-auto">
            <div className="space-y-6">
              <h2 className="text-3xl md:text-4xl font-bold">Join Us Today</h2>
              <p className="text-lg leading-relaxed text-primary-foreground/90">
                Be part of a community that values excellence, integrity, and compassion. 
                Discover how Sree Vijaya can help your child reach their full potential.
              </p>
              <Button 
                asChild 
                size="lg"
                className="bg-accent text-accent-foreground hover:bg-accent/90 shadow-gold font-semibold"
              >
                <Link to="/admissions">Start Your Journey</Link>
              </Button>
            </div>
            <div>
              <img 
                src={studentsImage} 
                alt="Students Learning" 
                className="rounded-lg shadow-xl"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-16 bg-background">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-primary mb-4">
              What Parents Say
            </h2>
          </div>
          
          <div className="max-w-4xl mx-auto">
            <Card className="p-8 border-2 border-accent/20">
              <div className="border-l-4 border-accent pl-6">
                <p className="text-lg text-muted-foreground italic mb-4 leading-relaxed">
                  "Sree Vijaya has been instrumental in shaping my child's academic and personal growth. 
                  The teachers are dedicated, and the environment is nurturing and safe. We couldn't 
                  ask for a better institution for our daughter's education."
                </p>
                <p className="font-semibold text-primary">— Parent of Grade 8 Student</p>
              </div>
            </Card>
          </div>
        </div>
      </section>

      {/* Continuous Professional Development */}
      <section className="py-16 bg-secondary">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center space-y-6">
            <h2 className="text-3xl md:text-4xl font-bold text-primary">
              Continuous Professional Development
            </h2>
            <p className="text-lg text-muted-foreground leading-relaxed">
              Our educators undergo regular training and skill development programs to stay 
              updated with the latest teaching methodologies and educational practices. We believe 
              that empowered teachers create empowered students.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Index;
