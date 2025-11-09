import { Card } from "@/components/ui/card";
import { MapPin, Phone, Mail, Globe, Calendar, Award } from "lucide-react";

const CollegeDetails = () => {
  const details = [
    {
      title: "Affiliation",
      content: "CBSE (Central Board of Secondary Education)",
      icon: Award,
    },
    {
      title: "Affiliation Number",
      content: "831492",
      icon: Award,
    },
    {
      title: "Established",
      content: "Committed to excellence in education",
      icon: Calendar,
    },
    {
      title: "Location",
      content: "Honnali Taluk, Davanagere District",
      icon: MapPin,
    },
  ];

  const contactInfo = [
    {
      title: "Phone",
      content: "+91-XXXXXXXXXX",
      icon: Phone,
    },
    {
      title: "Email",
      content: "info@sreevijaya.edu",
      icon: Mail,
    },
    {
      title: "Website",
      content: "www.sreevijaya.edu",
      icon: Globe,
    },
  ];

  return (
    <div className="min-h-screen">
      {/* Page Header */}
      <section className="py-16 bg-gradient-navy text-primary-foreground">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">College Details</h1>
          <p className="text-xl max-w-2xl mx-auto text-primary-foreground/90">
            Comprehensive information about our institution
          </p>
        </div>
      </section>

      {/* College Information */}
      <section className="py-16 bg-background">
        <div className="container mx-auto px-4">
          <div className="max-w-5xl mx-auto">
            <div className="grid md:grid-cols-2 gap-6 mb-8">
              {details.map((detail, index) => {
                const Icon = detail.icon;
                return (
                  <Card key={index} className="p-6">
                    <div className="flex items-start gap-4">
                      <div className="h-12 w-12 rounded-full bg-accent/10 flex items-center justify-center flex-shrink-0">
                        <Icon className="h-6 w-6 text-accent" />
                      </div>
                      <div>
                        <h3 className="text-xl font-bold text-primary mb-2">
                          {detail.title}
                        </h3>
                        <p className="text-muted-foreground">
                          {detail.content}
                        </p>
                      </div>
                    </div>
                  </Card>
                );
              })}
            </div>

            <Card className="p-8 mb-8">
              <h2 className="text-3xl font-bold text-primary mb-6">About the Institution</h2>
              <div className="space-y-4 text-muted-foreground leading-relaxed">
                <p>
                  Sree Vijaya PU College & Public School is a leading educational institution 
                  affiliated to CBSE (Central Board of Secondary Education), Government of India, 
                  New Delhi. Our affiliation number is 831492.
                </p>
                <p>
                  Located in Honnali Taluk, Davanagere District, our institution serves students 
                  from the region and beyond, providing quality education from early childhood 
                  to pre-university level.
                </p>
                <p>
                  We are committed to academic excellence, character development, and holistic 
                  growth, preparing students to excel in their chosen fields and contribute 
                  meaningfully to society.
                </p>
              </div>
            </Card>

            <div className="grid md:grid-cols-3 gap-6">
              {contactInfo.map((info, index) => {
                const Icon = info.icon;
                return (
                  <Card key={index} className="p-6 text-center">
                    <div className="h-12 w-12 rounded-full bg-accent/10 flex items-center justify-center mx-auto mb-4">
                      <Icon className="h-6 w-6 text-accent" />
                    </div>
                    <h3 className="text-lg font-semibold text-primary mb-2">
                      {info.title}
                    </h3>
                    <p className="text-muted-foreground">
                      {info.content}
                    </p>
                  </Card>
                );
              })}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default CollegeDetails;

