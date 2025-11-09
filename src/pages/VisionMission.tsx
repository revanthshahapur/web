import { Card } from "@/components/ui/card";
import { Target, Eye, Lightbulb } from "lucide-react";

const VisionMission = () => {
  return (
    <div className="min-h-screen">
      {/* Page Header */}
      <section className="py-16 bg-gradient-navy text-primary-foreground">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">Vision and Mission</h1>
          <p className="text-xl max-w-2xl mx-auto text-primary-foreground/90">
            Our guiding principles and aspirations
          </p>
        </div>
      </section>

      {/* Vision & Mission */}
      <section className="py-16 bg-background">
        <div className="container mx-auto px-4">
          <div className="max-w-5xl mx-auto">
            <div className="grid md:grid-cols-2 gap-8 mb-12">
              <Card className="p-8 border-2 border-accent/20">
                <div className="h-16 w-16 rounded-full bg-accent/10 flex items-center justify-center mb-6">
                  <Eye className="h-8 w-8 text-accent" />
                </div>
                <h2 className="text-3xl font-bold text-primary mb-4">Our Vision</h2>
                <p className="text-lg text-muted-foreground leading-relaxed">
                  To be a leading educational institution recognized for excellence in teaching, 
                  character development, and community service, preparing students to thrive in 
                  a diverse and dynamic world. We envision a future where every student realizes 
                  their full potential and contributes meaningfully to society.
                </p>
              </Card>
              
              <Card className="p-8 border-2 border-accent/20">
                <div className="h-16 w-16 rounded-full bg-accent/10 flex items-center justify-center mb-6">
                  <Target className="h-8 w-8 text-accent" />
                </div>
                <h2 className="text-3xl font-bold text-primary mb-4">Our Mission</h2>
                <p className="text-lg text-muted-foreground leading-relaxed">
                  To provide holistic education that nurtures academic excellence, moral values, 
                  and social responsibility, empowering students to become confident, compassionate, 
                  and capable leaders of tomorrow. We strive to create an inclusive learning 
                  environment that fosters innovation, creativity, and lifelong learning.
                </p>
              </Card>
            </div>

            <Card className="p-8 bg-secondary">
              <div className="flex items-start gap-4">
                <div className="h-12 w-12 rounded-full bg-accent/10 flex items-center justify-center flex-shrink-0">
                  <Lightbulb className="h-6 w-6 text-accent" />
                </div>
                <div>
                  <h3 className="text-2xl font-bold text-primary mb-4">Our Core Values</h3>
                  <ul className="space-y-3 text-muted-foreground">
                    <li className="flex items-start">
                      <span className="font-semibold text-primary mr-2">• Excellence:</span>
                      <span>Striving for the highest standards in all aspects of education</span>
                    </li>
                    <li className="flex items-start">
                      <span className="font-semibold text-primary mr-2">• Integrity:</span>
                      <span>Building character through honesty, respect, and ethical decision-making</span>
                    </li>
                    <li className="flex items-start">
                      <span className="font-semibold text-primary mr-2">• Compassion:</span>
                      <span>Fostering empathy, kindness, and social responsibility</span>
                    </li>
                    <li className="flex items-start">
                      <span className="font-semibold text-primary mr-2">• Innovation:</span>
                      <span>Embracing new ideas and technologies to enhance learning</span>
                    </li>
                    <li className="flex items-start">
                      <span className="font-semibold text-primary mr-2">• Community:</span>
                      <span>Building strong connections with families and the wider community</span>
                    </li>
                  </ul>
                </div>
              </div>
            </Card>
          </div>
        </div>
      </section>
    </div>
  );
};

export default VisionMission;

